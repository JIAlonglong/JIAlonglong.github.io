import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { siteOwner } from '@/site.config'
import { withBase } from '@/utils/asset'
import styles from './OpeningFilm.module.css'

const seenKey = 'jialong-opening-film-seen'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const duration = 4900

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
  const clip = useRef<HTMLVideoElement>(null)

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
      clip.current?.play().catch(() => {})
    }, 1350)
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
      <div className={styles.hand} aria-hidden="true">
        <img src={withBase('images/botyard/gaoshan-s1-demo.webp')} alt="" />
        <span>Dexterous manipulation</span>
      </div>
      <div className={styles.robot} aria-hidden="true">
        <video ref={clip} src={withBase('videos/intro/go2.mp4')} poster={withBase('videos/intro/go2.webp')}
          muted playsInline preload="auto" disablePictureInPicture />
        <span>Legged locomotion</span>
      </div>
      <div className={styles.signature}>
        <p>{siteOwner.name.display}</p>
        <span>Robotics &amp; world models</span>
      </div>
      <button className={styles.skip} type="button" onClick={() => setPlaying(false)}>
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </dialog>
  )
}
