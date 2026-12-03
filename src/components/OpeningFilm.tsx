import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { siteOwner } from '@/site.config'
import { withBase } from '@/utils/asset'
import styles from './OpeningFilm.module.css'

const seenKey = 'jialong-opening-film-seen'
const edition = 'Link, Judge, Learn'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const duration = 6000
const ReplayContext = createContext<((trigger: HTMLButtonElement) => void) | null>(null)

type Playback = { location: ReturnType<typeof useLocation>; trigger?: HTMLButtonElement }

function supportsDialog() {
  return typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function'
}

function shouldPlay({ pathname, hash, search }: ReturnType<typeof useLocation>) {
  if (pathname !== '/' || hash || window.matchMedia(reducedMotion).matches) return false
  if (!supportsDialog()) return false
  if (new URLSearchParams(search).get('intro') === '1') return true
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  if (navigation?.type === 'reload') return true
  if (navigation?.type === 'back_forward') return false
  try {
    return localStorage.getItem(seenKey) !== edition
  } catch {
    return false
  }
}

export function ReplayIntroButton() {
  const replay = useContext(ReplayContext)
  if (!replay || !supportsDialog()) return null
  return (
    <button type="button" className={styles.replay} onClick={event => replay(event.currentTarget)} aria-haspopup="dialog">
      <span aria-hidden="true">↺</span> Replay intro
    </button>
  )
}

export default function OpeningFilm({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [playback, setPlayback] = useState<Playback | null>(() => shouldPlay(location) ? { location } : null)
  const dialog = useRef<HTMLDialogElement>(null)
  const locomotionClip = useRef<HTMLVideoElement>(null)

  useLayoutEffect(() => {
    if (!playback) return
    if (location !== playback.location) {
      setPlayback(null)
      return
    }
    const screen = dialog.current!
    screen.showModal()
    try {
      localStorage.setItem(seenKey, edition)
    } catch { /* Explicit replay also works when storage is unavailable. */ }

    const finish = () => setPlayback(null)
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
      if (playback.trigger?.isConnected) playback.trigger.focus({ preventScroll: true })
    }
  }, [playback, location])

  return (
    <ReplayContext.Provider value={trigger => setPlayback({ location, trigger })}>
      {children}
      {playback && (
        <dialog ref={dialog} className={styles.film} aria-label="Jialong Liu’s robotics introduction"
          data-manual={playback.trigger ? true : undefined} style={{ animationDuration: duration + 'ms' }} onCancel={() => setPlayback(null)}>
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
          <button className={styles.skip} type="button" onClick={() => setPlayback(null)}>
            Skip intro <span aria-hidden="true">→</span>
          </button>
        </dialog>
      )}
    </ReplayContext.Provider>
  )
}
