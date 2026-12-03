// ─────────────────────────────────────────────────────────────────────────────
//  Brave New World  ·  p5.js generative art
//  Human relationships as particles: couples drift together, swap partners,
//  and one lonely soul — the Solo — tries to connect, only to be hurt again.
// ─────────────────────────────────────────────────────────────────────────────

// ── Constants ────────────────────────────────────────────────────────────────
const NUM_PAIRS        = 40;   // regular coupled particles (×2)
const COUPLE_ORBIT_R   = 28;   // base orbit radius around shared center
const CENTER_DRIFT_SPD = 0.45; // how fast couple centers wander
const RESHUFFLE_MIN    = 7000; // ms between reshuffles (min)
const RESHUFFLE_MAX    = 13000;
const BOND_DURATION    = 8400; // ms solo stays bonded before breakup
const INJURY_PER_BREAK = 0.18; // how much injury each breakup adds
const SOLO_RETRY_DELAY = 2500; // pause between relationships
const SOLO_RESET_DELAY = 2500; // stay black before rebirth
const TREMOR_THRESHOLD = 0.45; // injury level at which trembling starts
const FLOCK_INTERVAL   = 9000; // ms between activations of the flock
const FLOCK_DURATION   = 21000; // ms that lasts the flock
// Regular particles stay within this hue band (cool blue-violet).
// The solo is red — visually opposite, instantly distinct.
const REG_HUE_MIN = 195;
const REG_HUE_MAX = 255;
// ── Globals ───────────────────────────────────────────────────────────────────
let regularParticles = [];
let solo;
let bgMusic;
let audioStarted = false;
let nextSoloSeek = 0;
let soloResetAt = null;
let wasBonded = false;

let flockMode = false; // it says whether we are in flock mode or not
let flockTimeout = null; // save the timer that turns off the flock
let flockCycleTimeout = null; // save the timer that restarts the next cycle
// ----- connect the audio to the flock
let amplitudeAnalyzer;
let fftAnalyzer;
// smoothed values to avoid abrupt changes
let musicLevel = 0;
let bassEnergy = 0;
let trebleEnergy = 0;

// Particle uid counter
let _uid = 0;
// ── p5.js preload ─────────────────────────────────────────────────────────────
function preload() {
  // loadSound is async — use error callback so a missing file is gracefully skipped
  bgMusic = loadSound(
    'assets/background.mp3',
    () => {},           // success: do nothing special, play on first gesture
    () => { bgMusic = null; }  // error: no file present — run without music
  );
}
// ── p5.js setup ───────────────────────────────────────────────────────────────
function setup() {
  pixelDensity(1);
  createCanvas(windowWidth, windowHeight);
  frameRate(60);
  colorMode(HSB, 360, 100, 100, 100);
  angleMode(RADIANS);

  amplitudeAnalyzer = new p5.Amplitude();
  fftAnalyzer = new p5.FFT(0.85, 1024);
  if (bgMusic) {
    amplitudeAnalyzer.setInput(bgMusic);
    fftAnalyzer.setInput(bgMusic);
  }

  spawnParticles();
  nextSoloSeek = millis() + SOLO_RETRY_DELAY;
  scheduleNextReshuffle();
  scheduleFlockMode();
}

// ── p5.js draw ────────────────────────────────────────────────────────────────
function draw() {
  // Fade existing pixels toward transparency, preserving motion trails.
  // The iframe can now inherit the appearance of either homepage theme.
  const ctx = drawingContext;
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  updateAudioReactiveValues();
  updateSoloCycle();

  // Update & draw regular particles + their bonds
  for (let p of regularParticles) p.update();
  drawRegularBonds();
  for (let p of regularParticles) p.display();

  // Solo particle (drawn on top)
  solo.update();
  drawSoloBond();
  solo.display();

  // No recovery: injury accumulates until the solo is reborn.
}

function updateSoloCycle() {
  const now = millis();

  if (solo.bonded) {
    wasBonded = true;
    return;
  }

  // Detect a completed breakup once.
  if (wasBonded) {
    wasBonded = false;
    nextSoloSeek = now + SOLO_RETRY_DELAY;
  }

  if (solo.injuryLevel >= 1) {
    if (soloResetAt === null) soloResetAt = now + SOLO_RESET_DELAY;
    if (now >= soloResetAt) {
      if (solo.bondTimer) clearTimeout(solo.bondTimer);
      solo = new SoloParticle(solo.pos.copy());
      soloResetAt = null;
      nextSoloSeek = now + SOLO_RETRY_DELAY;
    }
    return;
  }

  if (!solo.breaking && now >= nextSoloSeek) {
    triggerSoloSeek();
    wasBonded = solo.bonded;
    nextSoloSeek = now + SOLO_RETRY_DELAY;
  }
}

// ── Window resize ─────────────────────────────────────────────────────────────
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// Audio is started only by the homepage's explicit sound button.
// This iframe is same-origin with the React app.
window.setArtworkAudio = async function (enabled) {
  if (!enabled) {
    if (bgMusic && bgMusic.isPlaying()) bgMusic.pause();
    audioStarted = false;
    return false;
  }

  if (!bgMusic || !amplitudeAnalyzer) {
    throw new Error('The artwork audio is not ready or background.mp3 is missing.');
  }

  await userStartAudio();
  if (getAudioContext().state !== 'running') {
    throw new Error('The browser did not allow audio playback.');
  }
  bgMusic.setVolume(0.4);
  if (!bgMusic.isPlaying()) bgMusic.loop();
  audioStarted = true;
  return true;
};

// ─────────────────────────────────────────────────────────────────────────────
//  PARTICLE SPAWNING
// ─────────────────────────────────────────────────────────────────────────────
function spawnParticles() {
  regularParticles = [];

  for (let i = 0; i < NUM_PAIRS; i++) {
    let cx = random(min(80, width / 2), max(width - 80, width / 2));
    let cy = random(min(80, height / 2), max(height - 80, height / 2));
    let center = createVector(cx, cy);

    let angle = random(TWO_PI);
    let hue = random(REG_HUE_MIN, REG_HUE_MAX);
    let p1 = new RegularParticle(center, angle, hue);
    let p2 = new RegularParticle(center, angle + PI, hue);
    p1.partner = p2;
    p2.partner = p1;

    regularParticles.push(p1, p2);
  }

  solo = new SoloParticle(createVector(width / 2, height / 2));
}

// ─────────────────────────────────────────────────────────────────────────────
//  RESHUFFLE (couples swap partners periodically)
// ─────────────────────────────────────────────────────────────────────────────
function scheduleNextReshuffle() {
  setTimeout(reshuffleCouples, random(RESHUFFLE_MIN, RESHUFFLE_MAX));
}

function reshuffleCouples() {
  // First: try to re-pair any lonely regular particles (abandoned when solo
  // stole their partner). Pair them with each other or with a random single.
  let lonely = regularParticles.filter(p => !p.partner && p !== solo.partner);
  while (lonely.length >= 2) {
    // Pop two and pair them
    let a = lonely.pop();
    let b = lonely.pop();
    let hue = random(REG_HUE_MIN, REG_HUE_MAX);
    let newCenter = p5.Vector.lerp(a.pos, b.pos, 0.5);
    a.reassign(b, newCenter, hue);
    b.reassign(a, newCenter, hue);
  }

  // Then do the usual cross-couple swap for variety
  let coupled = regularParticles.filter(p => p.partner);
  if (coupled.length < 4) { scheduleNextReshuffle(); return; }

  // Collect pair representatives (one per pair, avoid duplicates)
  let seen = new Set();
  let pairs = [];
  for (let p of coupled) {
    if (!seen.has(p.id) && !seen.has(p.partner.id)) {
      seen.add(p.id);
      seen.add(p.partner.id);
      pairs.push([p, p.partner]);
    }
  }

  if (pairs.length < 2) { scheduleNextReshuffle(); return; }

  // Shuffle and take first 2
  for (let i = pairs.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  let [a1, a2] = pairs[0];
  let [b1, b2] = pairs[1];

  // Cross-pair: a1↔b1 and a2↔b2
  // New hues stay within the cool band so regular particles always look similar
  let hue1 = random(REG_HUE_MIN, REG_HUE_MAX);
  let hue2 = random(REG_HUE_MIN, REG_HUE_MAX);
  let newCenter1 = p5.Vector.lerp(a1.pos, b1.pos, 0.5);
  let newCenter2 = p5.Vector.lerp(a2.pos, b2.pos, 0.5);

  a1.reassign(b1, newCenter1, hue1);
  b1.reassign(a1, newCenter1, hue1);
  a2.reassign(b2, newCenter2, hue2);
  b2.reassign(a2, newCenter2, hue2);

  scheduleNextReshuffle();
}

// ─────────────────────────────────────────────────────────────────────────────
//  BOND DRAWING
// ─────────────────────────────────────────────────────────────────────────────
function drawRegularBonds() {
  for (let p of regularParticles) {
    // Draw each bond once (lower id draws it)
    if (!p.partner || p.id > p.partner.id) continue;
    let alpha = 28 + 18 * sin(frameCount * 0.015 + p.id);
    drawBond(p.pos, p.partner.pos, p.hue, alpha, 1.0);
  }
}

function drawSoloBond() {
  if (!solo.partner || !solo.bondAlpha) return;
  let alpha = solo.bondAlpha * (1 - solo.injuryLevel * 0.5);
  drawBond(solo.pos, solo.partner.pos, solo.bondHue, alpha, 1.8);

  // Tiny glowing nodes at each end to emphasise the connection
  let glowA = alpha * 0.6;
  noStroke();
  fill(solo.bondHue, 60, 100, glowA);
  ellipse(solo.pos.x, solo.pos.y, 6, 6);
  ellipse(solo.partner.pos.x, solo.partner.pos.y, 6, 6);
}

function drawBond(posA, posB, hue, alpha, sw) {
  let d = dist(posA.x, posA.y, posB.x, posB.y);
  if (d < 1) return; // guard against coincident points
  let mx = (posA.x + posB.x) / 2;
  let my = (posA.y + posB.y) / 2;
  // Control point perpendicular to the midpoint (scales with distance)
  let nx = -(posB.y - posA.y) * 0.18;
  let ny =  (posB.x - posA.x) * 0.18;

  stroke(hue, 55, 95, alpha);
  strokeWeight(sw);
  noFill();
  beginShape();
  vertex(posA.x, posA.y);
  quadraticVertex(mx + nx, my + ny, posB.x, posB.y);
  endShape();
}

// ─────────────────────────────────────────────────────────────────────────────
//  SOLO INTERACTION TRIGGER
// ─────────────────────────────────────────────────────────────────────────────
function triggerSoloSeek() {
  if (solo.bonded || solo.breaking || solo.injuryLevel >= 1) return;

  // Find nearest regular particle (regardless of their couple status)
  let nearest = null;
  let nearDist = Infinity;
  for (let p of regularParticles) {
    let d = dist(solo.pos.x, solo.pos.y, p.pos.x, p.pos.y);
    if (d < nearDist) {
      nearDist = d;
      nearest = p;
    }
  }
  if (!nearest) return;

  // Strict 2-particle bond: release nearest's current partner first so no
  // triangle forms. The abandoned particle wanders alone until reshuffled.
  if (nearest.partner) {
    nearest.partner.partner = null; // abandoned — now single
    nearest.partner = null;
  }

  solo.enterRelationship(nearest);
}

// Keep the original class callbacks compatible, but omit the story's
// sudden synthesized bond/break sounds from the background version.
function playBondSound() {}
function playBreakSound() {}

// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTIONS OF THE FLOCKING CYCLE
// ─────────────────────────────────────────────────────────────────────────────
function scheduleFlockMode() {
  // limpia timers previos por si reinicias el sketch
  if (flockTimeout) clearTimeout(flockTimeout);
  if (flockCycleTimeout) clearTimeout(flockCycleTimeout);

  flockMode = false;

  flockCycleTimeout = setTimeout(() => {
    startFlockMode();
  }, FLOCK_INTERVAL);
}

function startFlockMode() {
  flockMode = true;

  flockTimeout = setTimeout(() => {
    stopFlockMode();
  }, FLOCK_DURATION);
}

function stopFlockMode() {
  flockMode = false;

  flockCycleTimeout = setTimeout(() => {
    startFlockMode();
  }, FLOCK_INTERVAL);
}

// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTIONs FOR MUSIC
// ─────────────────────────────────────────────────────────────────────────────
function updateAudioReactiveValues() {
  // amplitud general
  let rawLevel = audioStarted && amplitudeAnalyzer ? amplitudeAnalyzer.getLevel() : 0;

  // espectro FFT
  if (audioStarted && fftAnalyzer) {
    fftAnalyzer.analyze();
  }

  let rawBass = audioStarted && fftAnalyzer ? fftAnalyzer.getEnergy("bass") / 255 : 0;
  let rawTreble = audioStarted && fftAnalyzer ? fftAnalyzer.getEnergy("treble") / 255 : 0;

  // suavizado para evitar jitter
  musicLevel = lerp(musicLevel, rawLevel, 0.12);
  bassEnergy = lerp(bassEnergy, rawBass, 0.12);
  trebleEnergy = lerp(trebleEnergy, rawTreble, 0.12);
}
