'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './interactive-backdrop.module.css'

type Position = 'start' | 'center' | 'end'

function getPosition(value: number, limit: number): Position {
  if (value < limit / 3) return 'start'
  if (value > (limit * 2) / 3) return 'end'
  return 'center'
}

export function InteractiveBackdrop() {
  const glowRef = useRef<HTMLSpanElement>(null)
  const [interactive, setInteractive] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (prefersReducedMotion || hasCoarsePointer) return

    const glow = glowRef.current
    if (!glow) return

    let frame = 0
    let latestX = window.innerWidth / 2
    let latestY = window.innerHeight / 2
    const updatePosition = () => {
      glow.dataset.position = `${getPosition(latestY, window.innerHeight)}-${getPosition(latestX, window.innerWidth)}`
      frame = 0
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      latestX = event.clientX
      latestY = event.clientY
      if (!frame) frame = window.requestAnimationFrame(updatePosition)
    }

    setInteractive(true)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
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
      <span
        className={styles.glow}
        data-position="center-center"
        ref={glowRef}
      />
    </div>
  )
}
