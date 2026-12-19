import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks } from '../data/business'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = ['story', 'menu', 'gallery', 'contact']
const ease = [0.7, 0, 0.2, 1]

export function Wordmark({ className = '' }) {
  return (
    <span className={`display italic ${className}`} style={{ letterSpacing: '-0.01em' }}>
      Grid <span className="not-italic text-orchid">&amp;</span> Garnish
    </span>
  )
}

export default function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection(ids)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled || open ? 'bg-ink/95 backdrop-blur-sm' : 'bg-transparent'}`}
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between text-lilac">
          <a href="#home" aria-label="Grid & Garnish, back to top" className="relative z-[60] flex items-center gap-3 overflow-hidden">
            <img src="/logo.png" alt="" width="40" height="40" className="h-10 w-10 rounded-full" />
            <motion.span className="inline-block" initial={{ y: '100%' }} animate={ready ? { y: 0 } : {}} transition={{ duration: 0.9, ease, delay: 0.25 }}>
              <Wordmark className="text-2xl md:text-[1.7rem]" />
            </motion.span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} data-active={active === l.href.slice(1)} className="link-u text-sm font-medium">
                {l.label}
              </a>
            ))}
            <a href="#order" className="btn btn-solid !py-3 !px-5">Order now</a>
          </nav>

          <button
            type="button"
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <motion.span className="block h-[2px] w-7 bg-lilac" animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} transition={{ duration: 0.4, ease }} />
            <motion.span className="block h-[2px] w-7 bg-lilac" animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} transition={{ duration: 0.4, ease }} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-aubergine px-6 pb-10 pt-28 text-lilac md:hidden"
            initial={{ clipPath: 'circle(0px at calc(100% - 2.5rem) 2.25rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2.25rem)' }}
            exit={{ clipPath: 'circle(0px at calc(100% - 2.5rem) 2.25rem)' }}
            transition={{ duration: 0.75, ease }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {navLinks.map((l, i) => (
                <div key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display block text-[clamp(3rem,15vw,5rem)] italic"
                    initial={{ y: '105%' }}
                    animate={{ y: 0, transition: { duration: 0.8, ease, delay: 0.25 + i * 0.07 } }}
                    exit={{ y: '105%', transition: { duration: 0.3 } }}
                  >
                    {l.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.a
              href="#order"
              onClick={() => setOpen(false)}
              className="btn btn-solid justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.6 } }}
              exit={{ opacity: 0 }}
            >
              Order now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
