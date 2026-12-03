import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { siteOwner } from '@/site.config'
import { withBase } from '@/utils/asset'
import styles from './OpeningFilm.module.css'

const seenKey = 'jialong-opening-film-seen'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const duration = 6000

function shouldPlay({ pathname, hash, search }: ReturnType<typeof useLocation>) {
  if (pathname !== '/' || hash || window.matchMedia(reducedMotion).matches) return false
  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return false
  if (new URLSearchParams(search).get('intro') === '1') return true
  try {
    return !localStorage.getItem(seenKey)
  } catch {
    return false
  }
}

export default function OpeningFilm() {
  const location = useLocation()
  const [entry] = useState(location)
  const [playing, setPlaying] = useState(() => shouldPlay(location))
  const dialog = useRef<HTMLDialogElement>(null)
  const locomotionClip = useRef<HTMLVideoElement>(null)

  useLayoutEffect(() => {
    if (!playing) return
    if (location !== entry) {
      setPlaying(false)
      return
    }
    const screen = dialog.current!
    screen.showModal()
    try {
      localStorage.setItem(seenKey, '1')
    } catch { /* Explicit replay also works when storage is unavailable. */ }

    const finish = () => setPlaying(false)
    const preference = window.matchMedia(reducedMotion)
    const onPreferenceChange = () => { if (preference.matches) finish() }
    preference.addEventListener('change', onPreferenceChange)
    const startClip = window.setTimeout(() => {
      // The poster carries the shot when autoplay is unavailable.
      locomotionClip.current?.play().catch(() => {})
    }, duration * 0.37)
    const endFilm = window.setTimeout(finish, duration)
    return () => {
      window.clearTimeout(startClip)
      window.clearTimeout(endFilm)
      preference.removeEventListener('change', onPreferenceChange)
      screen.close()
    }
  }, [playing, location, entry])

  if (!playing) return null
  return (
    <dialog ref={dialog} className={styles.film} aria-label="Jialong Liu’s robotics introduction"
      style={{ animationDuration: duration + 'ms' }} onCancel={() => setPlaying(false)}>
      <div className={styles.frame} aria-hidden="true">
        <figure className={styles.prediction}>
          <video src={withBase('videos/intro/lumo-prediction.mp4')} poster={withBase('videos/intro/lumo-prediction.webp')}
            width="320" height="180" autoPlay muted playsInline disablePictureInPicture />
          <figcaption>LUMO-3 <span>Model prediction</span></figcaption>
        </figure>
        <figure className={styles.locomotion}>
          <video ref={locomotionClip} src={withBase('videos/intro/go2.mp4')} poster={withBase('videos/intro/go2.webp')}
            width="1024" height="512" muted playsInline preload="auto" disablePictureInPicture />
          <figcaption>Go2 <span>Legged locomotion</span></figcaption>
        </figure>
      </div>
      <p className={styles.motto}>
        <span>Link<span className={styles.comma}>,</span></span>{' '}
        <span>Judge<span className={styles.comma}>,</span></span>{' '}
        <span>Learn</span>
      </p>
      <p className={styles.signature}>{siteOwner.name.display}</p>
      <button className={styles.skip} type="button" onClick={() => setPlaying(false)}>
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </dialog>
  )
}
