'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './interactive-backdrop.module.css'

function quantizePosition(value: number, limit: number): number {
  if (limit <= 0) return 50
  return Math.max(0, Math.min(100, Math.round((value / limit) * 20) * 5))
}

export function InteractiveBackdrop() {
  const glowRef = useRef<HTMLSpanElement>(null)
  const [interactive, setInteractive] = useState(false)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return

    let frame = 0
    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let listening = false
    let pointerQuery: MediaQueryList | undefined
    let motionQuery: MediaQueryList | undefined

    const updateGlow = () => {
      glow.dataset.x = String(quantizePosition(pointerX, window.innerWidth))
      glow.dataset.y = String(quantizePosition(pointerY, window.innerHeight))
      frame = 0
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY
      if (!frame) frame = window.requestAnimationFrame(updateGlow)
    }

    const syncMotion = () => {
      const shouldListen = Boolean(
        pointerQuery?.matches && !motionQuery?.matches,
      )
      if (shouldListen === listening) return

      if (shouldListen) {
        listening = true
        pointerX = window.innerWidth / 2
        pointerY = window.innerHeight / 2
        updateGlow()
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        setInteractive(true)
        return
      }

      listening = false
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      setInteractive(false)
    }

    try {
      pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
      motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      pointerQuery.addEventListener('change', syncMotion)
      motionQuery.addEventListener('change', syncMotion)
      syncMotion()
    } catch {
      pointerQuery?.removeEventListener('change', syncMotion)
      motionQuery?.removeEventListener('change', syncMotion)
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) window.cancelAnimationFrame(frame)
      setInteractive(false)
    }

    return () => {
      pointerQuery?.removeEventListener('change', syncMotion)
      motionQuery?.removeEventListener('change', syncMotion)
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={styles.backdrop}
      data-interactive={interactive ? 'true' : 'false'}
    >
      <span className={styles.glow} data-x="50" data-y="50" ref={glowRef} />
    </div>
  )
}
