import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const word = 'Grid & Garnish'

export default function LoadingScreen({ loaded, onDone }) {
  const reduced = useReducedMotion()

  useEffect(() => {
    // Short, never-blocking sequence. Reduced motion skips straight through.
    const t = setTimeout(onDone, reduced ? 150 : 2100)
    return () => clearTimeout(t)
  }, [onDone, reduced])

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading Grid & Garnish"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-aubergine text-lilac"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <motion.img src="/logo.png" alt="" width="96" height="96" className="mb-8 h-24 w-24 rounded-full" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} />
          <div className="display flex overflow-hidden px-2 pb-3 text-[clamp(2.4rem,9vw,6.5rem)] italic" aria-hidden="true">
            {word.split('').map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 + i * 0.045 }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </div>
          <div className="mt-8 h-px w-[min(60vw,18rem)] bg-lilac/20">
            <motion.div
              className="h-full origin-left bg-orchid"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.7, ease: [0.5, 0, 0.2, 1], delay: 0.2 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
