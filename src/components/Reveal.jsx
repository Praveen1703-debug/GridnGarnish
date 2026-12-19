import { motion, useReducedMotion } from 'motion/react'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Small, quiet fade-and-rise for supporting copy only. Headlines use SplitText.
export default function Reveal({ children, delay = 0, as = 'div', className = '', play, y = 18 }) {
  const { ref, inView } = useScrollReveal()
  const reduced = useReducedMotion()
  const Tag = motion[as]
  const show = reduced ? true : play === undefined ? inView : play
  return (
    <Tag
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </Tag>
  )
}
