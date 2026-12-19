import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { menu, moods } from '../data/menu'
import Picture from './Picture'
import SplitText from './SplitText'

const ease = [0.7, 0, 0.2, 1]

export default function CravingSelector({ onExplore }) {
  const [mood, setMood] = useState(null)
  const current = moods.find((m) => m.id === mood)
  const matches = mood ? menu.filter((m) => m.moods.includes(mood)).slice(0, 4) : []

  return (
    <section id="craving" className="section overflow-hidden bg-grape text-white">
      <div className="wrap grid grid-cols-12 gap-y-14">
        <div className="col-span-12 md:col-span-6">
          <SplitText lines={['What are you', 'craving today?']} className="display text-[clamp(2.8rem,7.5vw,6.5rem)]" />
          <div role="radiogroup" aria-label="Pick a craving" className="mt-12 flex flex-col items-start">
            {moods.map((m) => {
              const on = mood === m.id
              return (
                <button
                  key={m.id}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setMood(m.id)}
                  className="group relative flex items-baseline gap-4 py-2 text-left"
                >
                  <motion.span
                    className="display text-[clamp(1.9rem,4.4vw,3.4rem)] italic"
                    animate={{ x: on ? 28 : 0, opacity: mood && !on ? 0.55 : 1 }}
                    whileHover={{ x: on ? 28 : 12 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    {m.label}
                  </motion.span>
                  <motion.span aria-hidden="true" className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-white" initial={false} animate={{ width: on ? 20 : 0 }} transition={{ duration: 0.4, ease }} />
                </button>
              )
            })}
          </div>
        </div>

        <div className="col-span-12 min-h-[24rem] md:col-span-5 md:col-start-8" aria-live="polite">
          <AnimatePresence mode="wait">
            {!mood ? (
              <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-xs pt-4 text-lg">
                Pick a craving and we&rsquo;ll point you to the right things on the menu.
              </motion.p>
            ) : (
              <motion.div key={mood} initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(100% 0 0 0)' }} transition={{ duration: 0.7, ease }} className="bg-ink p-6 text-lilac md:p-8">
                <p className="display text-3xl italic">{current.blurb}</p>
                <ul className="mt-6 space-y-4">
                  {matches.map((m, i) => (
                    <motion.li key={m.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.08, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }} className="flex items-center gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden"><Picture item={m} /></div>
                      <div>
                        <p className="font-bold">{m.name}</p>
                        <p className="text-sm text-lilac/70">{m.category}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
                <button type="button" onClick={() => onExplore(current.category)} className="btn btn-solid mt-8">Explore {current.category.toLowerCase()} on the menu</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
