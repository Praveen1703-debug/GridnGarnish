import { useRef } from 'react'
import { useInView } from 'motion/react'

// Returns a ref and a one-time `inView` flag, triggered slightly before the element is fully visible.
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px', ...options })
  return { ref, inView }
}
