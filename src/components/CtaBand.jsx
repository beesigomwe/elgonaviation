import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { company } from '../data/content.js'

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow eyebrow-light">Aircraft on ground?</p>
          <h2>Our AOG team is ready around the clock.</h2>
          <p>Call us any time for unscheduled maintenance, urgent parts or aircraft recovery.</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-light" href={company.phoneHref}>
            <Icon name="phone" size={18} /> {company.phone}
          </a>
          <Link className="btn btn-outline-light" to="/contact">
            Send an enquiry <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
