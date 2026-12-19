import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { gallery, galleryCategories } from '../data/gallery'
import Picture from './Picture'
import SplitText from './SplitText'
import MaskImage from './MaskImage'

const ease = [0.7, 0, 0.2, 1]
const pad = (n) => String(n + 1).padStart(2, '0')

function Lightbox({ items, index, onClose, onStep }) {
  const closeRef = useRef(null)
  const dir = useRef(1)
  const item = items[index]

  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') { dir.current = 1; onStep(1) }
      if (e.key === 'ArrowLeft') { dir.current = -1; onStep(-1) }
      if (e.key === 'Tab') { // keep focus inside the dialog
        const f = document.querySelectorAll('#lightbox button')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose, onStep])

  const go = (d) => { dir.current = d; onStep(d) }

  return (
    <motion.div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[80] flex flex-col bg-ink/95 text-lilac"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <p className="label">{pad(index)} / {pad(items.length - 1)}</p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className="flex h-11 w-11 items-center justify-center border border-lilac/30 hover:bg-lilac hover:text-ink transition-colors">
          <X size={20} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="popLayout" custom={dir.current} initial={false}>
          <motion.figure
            key={item.id}
            custom={dir.current}
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 60 }),
              center: { opacity: 1, x: 0 },
              exit: (d) => ({ opacity: 0, x: d * -60 }),
            }}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            className="flex h-full max-h-[72svh] flex-col items-center"
          >
            <div className="min-h-0 flex-1 overflow-hidden" style={{ aspectRatio: item.ratio }}>
              <Picture item={item} />
            </div>
            <figcaption className="mt-4 text-center">
              <span className="display text-3xl italic">{item.title}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-lilac/30 bg-ink/60 hover:bg-lilac hover:text-ink transition-colors md:left-6"><ArrowLeft size={20} /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-lilac/30 bg-ink/60 hover:bg-lilac hover:text-ink transition-colors md:right-6"><ArrowRight size={20} /></button>
      </div>
      <div className="h-6" />
    </motion.div>
  )
}

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const items = gallery.filter((g) => cat === 'All' || g.category === cat)
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="gallery" className="section bg-ink text-lilac">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SplitText lines={['The', 'gallery']} className="display text-[clamp(3.4rem,11vw,10rem)] italic" />
          <div role="tablist" aria-label="Filter gallery" className="flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`relative px-4 py-2 text-sm font-medium transition-colors ${cat === c ? 'text-ink' : 'text-lilac/75 hover:text-lilac'}`}>
                {cat === c && <motion.span layoutId="gal-pill" className="absolute inset-0 bg-lilac" transition={{ duration: 0.5, ease }} />}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-lilac/60">Temporary illustrations. Replace with authentic café photographs in <code>src/data/gallery.js</code>.</p>

        <motion.ul className="mt-14 columns-1 gap-x-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.li layout key={g.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="mb-10 break-inside-avoid">
                <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" data-cursor="View" aria-label={`Open ${g.title}`}>
                  <MaskImage ratio={g.ratio} parallax={5} delay={(i % 3) * 0.1}>
                    <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-110"><Picture item={g} /></div>
                  </MaskImage>
                  <span className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="display text-2xl italic">{g.title}</span>
                    <span className="label text-orchid">{pad(i)}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  )
}
