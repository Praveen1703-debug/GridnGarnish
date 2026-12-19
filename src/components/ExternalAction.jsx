import { ArrowUpRight } from 'lucide-react'

// Renders a real external link, or a clearly labelled disabled placeholder when the URL is not yet verified.
export default function ExternalAction({ href, children, className = 'btn', placeholder = 'Link to be added', external = true }) {
  if (!href) {
    return (
      <span className={`${className} opacity-60 !cursor-not-allowed`} aria-disabled="true" title={placeholder}>
        {children}
        <span className="normal-case tracking-normal font-medium text-[0.7rem] opacity-80">({placeholder})</span>
      </span>
    )
  }
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
      <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
