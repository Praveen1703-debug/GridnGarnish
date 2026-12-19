import { offers } from '../data/gallery'
import DessertArt from './DessertArt'
import MaskImage from './MaskImage'
import SplitText from './SplitText'
import Reveal from './Reveal'

export default function Offers() {
  const [a, b, c] = offers
  return (
    <section id="offers" className="section bg-lilac text-ink">
      <div className="wrap">
        <SplitText lines={['A LITTLE', 'SOMETHING EXTRA.']} className="display text-[clamp(2.8rem,9vw,8rem)]" />
        <p className="mt-4 max-w-md text-ink/70">Sample offers only. Add verified deals and photos here before launch.</p>

        <div className="mt-16 grid grid-cols-12 gap-6 md:mt-24">
          <div className="col-span-12 grid bg-ink text-lilac md:col-span-8 md:grid-cols-2">
            <MaskImage ratio="4 / 5" className="md:h-full md:!aspect-auto">
              <DessertArt {...a.art} label={`${a.title} (illustrative placeholder)`} className="h-full w-full" />
            </MaskImage>
            <div className="flex flex-col justify-between gap-10 p-8 md:p-10">
              <h3 className="display text-5xl italic md:text-6xl">{a.title}</h3>
              <div>
                <p className="text-lilac/80">{a.text}</p>
                <a href="#order" className="btn btn-solid mt-6">Order now</a>
              </div>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-6 md:col-span-4">
            {[b, c].map((o, i) => (
              <Reveal key={o.id} delay={i * 0.12} className="flex flex-1 flex-col justify-between border-2 border-ink p-7">
                <div className="h-24 w-24 overflow-hidden"><DessertArt {...o.art} className="h-full w-full" /></div>
                <div className="mt-8">
                  <h3 className="display text-4xl italic">{o.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
