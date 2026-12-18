'use client'
/* The home hero's phone: one framed iPhone, its screens rotating (apps and studio websites) every few seconds,
   with the site's dot/dash indicator to pick one. Pauses on hover and on a hidden tab; still under reduced motion. */
import { useEffect, useRef, useState } from 'react'

/** href: the app's ficha (internal) or the studio's own site (external, opens in a new tab). */
export type PhoneSlide = { src: string; name: string; kind: string; href: string; external?: boolean }

export function PhoneSlider({ slides, every = 4000 }: { slides: PhoneSlide[]; every?: number }) {
  const [i, setI] = useState(0)
  const paused = useRef(false)
  // A timeout per slide, not an interval: picking a screen by hand restarts the clock, so it stays its full time.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      if (paused.current || document.hidden) timer = setTimeout(tick, every)
      else setI(n => (n + 1) % slides.length)
    }
    timer = setTimeout(tick, every)
    return () => clearTimeout(timer)
  }, [i, slides.length, every])
  return (
    <div className="pslider" onMouseEnter={() => { paused.current = true }} onMouseLeave={() => { paused.current = false }}>
      <div className="pslider-stage">
        {slides.map((s, n) => (
          <a
            key={s.src}
            href={s.href}
            className={n === i ? 'on' : ''}
            aria-hidden={n !== i}
            tabIndex={n === i ? 0 : -1}
            aria-label={s.external ? `${s.name} — open ${s.href.replace('https://', '').replace(/\/$/, '')}` : `${s.name} — see the app`}
            {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" />
          </a>
        ))}
      </div>
      <p className="pslider-cap" aria-live="polite"><b>{slides[i].name}</b> · {slides[i].kind}</p>
      <div className="pips pslider-pips" role="tablist" aria-label="Choose a screen">
        {slides.map((s, n) => (
          <button key={s.src} type="button" role="tab" aria-selected={n === i} aria-label={`${s.name} ${s.kind}`} className={n === i ? 'on' : ''} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  )
}
