import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Clip-path image reveal with an inner scale settle and optional scroll parallax.
export default function MaskImage({ children, ratio, className = '', delay = 0, parallax = 8, from = 'bottom', play, ...rest }) {
  const { ref, inView } = useScrollReveal()
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])
  const show = reduced ? true : play === undefined ? inView : play
  const hidden = from === 'left' ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)'
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      initial={reduced ? false : { clipPath: hidden }}
      animate={show ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1], delay }}
      {...rest}
    >
      <motion.div
        className="absolute inset-[-10%]"
        style={reduced ? undefined : { y }}
        initial={reduced ? false : { scale: 1.3 }}
        animate={show ? { scale: 1 } : undefined}
        transition={{ duration: 1.6, ease: [0.2, 0.7, 0.2, 1], delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
