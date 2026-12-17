import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { images, industrial } from '../data/content.js'

export default function Industrial() {
  return (
    <>
      <PageHero
        eyebrow="Beyond aviation"
        title="Engineering and laboratory services for every industry"
        text="Machining, calibration, laboratory testing and electroplating that meet the same exacting standards we apply to aircraft."
        image={images.machining}
      />

      <nav className="subnav" aria-label="Capabilities on this page">
        <div className="container subnav-inner">
          {industrial.map((s) => (
            <Link key={s.id} to={`#${s.id}`}>
              {s.title}
            </Link>
          ))}
        </div>
      </nav>

      {industrial.map((s, i) => (
        <section key={s.id} id={s.id} className={`section detail ${i % 2 ? 'section-tint' : ''}`}>
          <div className="container">
            <div className={`split ${i % 2 ? 'split-reverse' : ''}`}>
              <div>
                <h2>{s.title}</h2>
                <p className="lead-dark">{s.intro}</p>
                {s.note && <p className="note">{s.note}</p>}
              </div>
              <div className="split-media">
                <img src={s.image} alt={s.title} loading="lazy" />
              </div>
            </div>
            <div className="group-grid">
              {s.groups.map((g) => (
                <div key={g.title} className="group-card">
                  <h3>{g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>
                        <Icon name="check" size={18} /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Need machining, calibration or testing?</h2>
            <p>Tell us what you need and our team will come back with a quote.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-light" to="/contact">
              Request a quote <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
