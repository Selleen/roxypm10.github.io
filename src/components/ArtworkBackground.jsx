import { useEffect, useRef, useState } from 'react'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'

export default function ArtworkBackground() {
  const frame = useRef(null)
  const [sound, setSound] = useState(false)
  const [busy, setBusy] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = event => {
      setReducedMotion(event.matches)
      if (event.matches) setSound(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  async function toggleSound() {
    const artwork = frame.current?.contentWindow
    if (!artwork?.setArtworkAudio || busy) return

    setBusy(true)
    try {
      const enabled = await artwork.setArtworkAudio(!sound)
      setSound(enabled)
    } catch (error) {
      console.warn('Artwork audio:', error)
    } finally {
      setBusy(false)
    }
  }

  if (reducedMotion) return null

  return (
    <>
      <iframe
        ref={frame}
        className="artwork-background"
        src={`${import.meta.env.BASE_URL}artworks/brave-new-world/index.html`}
        title="Brave New World — generative artwork"
        aria-hidden="true"
        tabIndex={-1}
        allow="autoplay"
      />
      <button
        type="button"
        className="artwork-sound"
        onClick={toggleSound}
        disabled={busy}
        aria-label={sound ? 'Mute artwork music' : 'Play artwork music'}
        title={sound ? 'Mute artwork music' : 'Play artwork music'}
        aria-pressed={sound}
      >
        {sound ? <FiVolume2 /> : <FiVolumeX />}
      </button>
    </>
  )
}
