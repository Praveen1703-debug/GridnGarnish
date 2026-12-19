import { business, directionsUrl, whatsappUrl } from '../data/business'
import SplitText from './SplitText'
import Reveal from './Reveal'
import ExternalAction from './ExternalAction'

const TBA = <span className="text-ink/50">To be added</span>

function Row({ title, children }) {
  return (
    <div className="grid gap-2 border-t border-ink/20 py-6 md:grid-cols-[10rem_1fr]">
      <h3 className="label pt-1 text-grape">{title}</h3>
      <div className="text-xl">{children}</div>
    </div>
  )
}

export default function ContactSection() {
  const { address, phone, hours, instagram, swiggy, zomato } = business
  return (
    <section id="contact" className="section bg-lilac text-ink">
      <div className="wrap grid grid-cols-12 gap-y-14">
        <div className="col-span-12 md:col-span-5">
          <SplitText lines={['Come', 'say hello']} className="display text-[clamp(3rem,8vw,7rem)] italic" />
          <Reveal delay={0.2} className="mt-10 flex flex-col items-start gap-4">
            <ExternalAction href={whatsappUrl()} placeholder="Add WhatsApp number" className="btn btn-solid">Message on WhatsApp</ExternalAction>
            <ExternalAction href={directionsUrl()} placeholder="Add address" className="btn" >Get directions</ExternalAction>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Row title="Address">{address || TBA}</Row>
          <Row title="Hours">
            {hours ? hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>) : TBA}
          </Row>
          <Row title="Phone">{phone ? <a className="link-u" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a> : TBA}</Row>
          <Row title="Instagram">{instagram.url ? <a className="link-u" href={instagram.url} target="_blank" rel="noopener noreferrer">{instagram.handle || 'Instagram'}</a> : TBA}</Row>
          <Row title="Order online">
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {swiggy ? <a className="link-u" href={swiggy} target="_blank" rel="noopener noreferrer">Swiggy</a> : <span className="text-ink/50">Swiggy: to be added</span>}
              {zomato ? <a className="link-u" href={zomato} target="_blank" rel="noopener noreferrer">Zomato</a> : <span className="text-ink/50">Zomato: to be added</span>}
            </div>
          </Row>
        </div>
      </div>
    </section>
  )
}
