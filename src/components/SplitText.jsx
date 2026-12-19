import { motion, useReducedMotion } from 'motion/react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const ease = [0.7, 0, 0.2, 1]

// Word-by-word masked reveal. `lines` is an array so line breaks stay under design control.
export default function SplitText({ lines, as = 'h2', className = '', play, delay = 0, stagger = 0.06, duration = 0.9 }) {
  const { ref, inView } = useScrollReveal()
  const reduced = useReducedMotion()
  const show = reduced ? true : play === undefined ? inView : play
  const Tag = motion[as]
  let n = 0
  return (
    <Tag ref={ref} className={className} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(' ').map((w, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.12em] -mr-[0.12em]">
              <motion.span
                className="inline-block"
                initial={reduced ? false : { y: '112%' }}
                animate={show ? { y: '0%' } : undefined}
                transition={{ duration, ease, delay: delay + n++ * stagger }}
              >
                {w}
              </motion.span>{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
