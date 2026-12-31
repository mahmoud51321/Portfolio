import { useEffect, useRef } from 'react'

/** A soft light that follows the pointer, wide screens only. */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return

    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth <= 900) return
      glow.style.left = `${event.clientX}px`
      glow.style.top = `${event.clientY}px`
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
