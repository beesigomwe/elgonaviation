import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icon.jsx'
import { images, services } from '../data/content.js'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Aviation services"
        title="Everything your aircraft needs, from apron to boardroom"
        text="Maintenance, airworthiness tracking, quality and safety consultancy, brokerage, certified parts and recovery, delivered by certified engineers to international safety standards."
        image={images.caravanGround}
      />

      <nav className="subnav" aria-label="Services on this page">
        <div className="container subnav-inner">
          {services.map((s) => (
            <Link key={s.id} to={`#${s.id}`}>
              {s.title}
            </Link>
          ))}
        </div>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section detail ${i % 2 ? 'section-tint' : ''}`}>
          <div className={`container split ${i % 2 ? 'split-reverse' : ''}`}>
            <div>
              <span className="service-icon">
                <Icon name={s.icon} size={28} />
              </span>
              <h2>{s.title}</h2>
              <p className="lead-dark">{s.intro}</p>
              <ul className="point-list">
                {s.points.map((p) => (
                  <li key={p.title}>
                    <Icon name="check" size={20} />
                    <div>
                      <strong>{p.title}</strong>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="split-media">
              <img src={s.image} alt={s.title} loading="lazy" />
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  )
}
