import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { menu } from '../data/menu'
import Picture from './Picture'
import SplitText from './SplitText'
import MaskImage from './MaskImage'

const ease = [0.7, 0, 0.2, 1]
const featured = menu.filter((m) => m.featured)
const cats = ['All', ...Array.from(new Set(featured.map((m) => m.category)))]

function TiltImage({ item, ratio }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18 })
  const sy = useSpring(my, { stiffness: 120, damping: 18 })
  const tx = useTransform(sx, [-0.5, 0.5], [-14, 14])
  const ty = useTransform(sy, [-0.5, 0.5], [-14, 14])
  const onMove = (e) => {
    if (reduced || e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }
  return (
    <MaskImage ratio={ratio} parallax={0}>
      <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className="group h-full w-full overflow-hidden">
        <motion.div style={{ x: tx, y: ty }} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110">
          <Picture item={item} />
        </motion.div>
      </div>
    </MaskImage>
  )
}

export default function SignatureCreations() {
  const [cat, setCat] = useState('All')
  const list = featured.filter((m) => cat === 'All' || m.category === cat)

  return (
    <section id="signature" className="section bg-aubergine text-lilac">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SplitText lines={['Signature', 'creations']} className="display text-[clamp(3rem,9vw,8rem)] italic" />
          <div role="tablist" aria-label="Filter signature creations" className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${cat === c ? 'text-ink' : 'text-lilac/75 hover:text-lilac'}`}
              >
                {cat === c && <motion.span layoutId="sig-pill" className="absolute inset-0 -z-0 bg-lilac" transition={{ duration: 0.5, ease }} />}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-lilac/60">Sample creations. The final selection comes from the café&rsquo;s real menu.</p>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-36">
          <AnimatePresence mode="popLayout">
            {list.map((m, i) => {
              const flip = i % 2 === 1
              return (
                <motion.article
                  layout
                  key={m.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="grid grid-cols-12 items-center gap-y-8"
                >
                  <div className={`col-span-12 md:col-span-6 ${flip ? 'md:col-start-7 md:row-start-1' : ''}`} data-cursor="Look">
                    <TiltImage item={m} ratio={i % 3 === 0 ? '4 / 5' : i % 3 === 1 ? '1 / 1' : '5 / 6'} />
                  </div>
                  <div className={`col-span-12 md:col-span-5 ${flip ? 'md:col-start-1 md:row-start-1 md:pr-10' : 'md:col-start-8'}`}>
                    <p className="label flex items-center gap-3 text-orchid">
                      {m.category}
                      {m.bestseller && <span className="bg-grape px-2 py-1 text-[0.62rem] text-white">Bestseller</span>}
                    </p>
                    <h3 className="display mt-4 text-[clamp(2.4rem,5.5vw,4.6rem)] italic">{m.name}</h3>
                    <p className="mt-5 max-w-sm text-lg leading-relaxed text-lilac/80">{m.description}</p>
                    {m.price && <p className="mt-5 text-xl font-medium">{m.price}</p>}
                    <a href="#menu" className="link-u mt-8 inline-block text-sm font-bold">See it on the menu</a>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
