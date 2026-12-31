import { useEffect, useState } from 'react'

/**
 * Types one role, deletes it, then moves to the next: the same rhythm as the
 * original page, driven by state instead of DOM writes.
 */
export function useTypedRole(roles: string[], typeSpeed = 95, deleteSpeed = 55, hold = 1500) {
  const [text, setText] = useState('')

  useEffect(() => {
    let roleIndex = 0
    let charIndex = 0
    let deleting = false
    let timer = 0

    const tick = () => {
      const current = roles[roleIndex]

      if (!deleting) {
        charIndex += 1
        setText(current.slice(0, charIndex))

        if (charIndex === current.length) {
          deleting = true
          timer = window.setTimeout(tick, hold)
          return
        }
      } else {
        charIndex -= 1
        setText(current.slice(0, charIndex))

        if (charIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % roles.length
        }
      }

      timer = window.setTimeout(tick, deleting ? deleteSpeed : typeSpeed)
    }

    timer = window.setTimeout(tick, typeSpeed)
    return () => window.clearTimeout(timer)
  }, [roles, typeSpeed, deleteSpeed, hold])

  return text
}
