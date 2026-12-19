import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SplitText from './SplitText'
import MaskImage from './MaskImage'
import DessertArt from './DessertArt'
import Reveal from './Reveal'

const ease = [0.2, 0.7, 0.2, 1]

export default function Hero({ ready }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const bigY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pb-14 pt-28 md:pb-20">
      {/* Layer 1: oversized outlined monogram, revealed with the background */}
      <motion.div
        aria-hidden="true"
        className="display pointer-events-none absolute -right-[4vw] top-[8vh] -z-10 select-none text-[48vw] italic leading-none text-transparent md:text-[34vw]"
        style={{ WebkitTextStroke: '1.5px rgba(199,155,214,.28)', y: reduced ? 0 : bigY }}
        initial={reduced ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.8, ease }}
      >
        G&amp;G
      </motion.div>

      <div className="wrap relative grid w-full grid-cols-12 items-end gap-y-10">
        {/* Image */}
        <div className="relative z-0 col-span-9 col-start-4 row-start-1 md:col-span-5 md:col-start-8">
          <MaskImage ratio="4 / 5" play={ready} delay={0.35} parallax={9} className="max-h-[68svh] w-full">
            <DessertArt variant="waffle" tone="caramel" label="Illustrative waffle with chocolate, cream and strawberries (placeholder for café photography)" className="h-full w-full" />
          </MaskImage>
          <Reveal play={ready} delay={1.5} className="mt-3 text-xs text-lilac/60">
            Illustration. Replace with café photography.
          </Reveal>
        </div>

        {/* Type */}
        <motion.div className="relative z-10 col-span-12 row-start-1 self-end md:col-span-9 md:col-start-1" style={{ y: reduced ? 0 : textY }}>
          <SplitText
            as="h1"
            play={ready}
            delay={0.5}
            stagger={0.12}
            duration={1.1}
            lines={['YOUR CRAVINGS.', 'OUR CREATIONS.']}
            className="display text-[clamp(3.1rem,12.4vw,11.5rem)] text-snow [text-shadow:0_2px_40px_rgba(33,23,19,.5)]"
          />
          <Reveal play={ready} delay={1.5} className="mt-6 max-w-md text-lg leading-relaxed text-lilac/85 md:text-xl">
            <p>Where every little craving becomes something extraordinary.</p>
          </Reveal>
          <Reveal play={ready} delay={1.75} className="mt-8 flex flex-wrap gap-4">
            <a href="#menu" className="btn btn-solid">Explore the menu</a>
            <a href="#story" className="btn text-lilac">Discover our world</a>
          </Reveal>
        </motion.div>
      </div>

      <motion.a
        href="#story"
        aria-label="Scroll to the story"
        className="absolute bottom-6 right-[clamp(1.25rem,4vw,3.5rem)] hidden items-center gap-3 text-lilac/70 md:flex"
        initial={reduced ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <span className="label">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-lilac/20">
          <span className="scroll-cue absolute inset-0 block bg-lilac" />
        </span>
      </motion.a>
    </section>
  )
}
