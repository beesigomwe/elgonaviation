import PageHero from '../components/PageHero.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { about, images, values } from '../data/content.js'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A single-source partner for safe, reliable flight operations"
        text={about.intro}
        image={images.caravanFlight}
      />

      <section className="section">
        <div className="container split">
          <div className="prose">
            {about.body.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="split-media">
            <img src={images.engineOpen} alt="Turboprop engine with cowling open for inspection" />
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container vm-grid">
          <div className="vm-card">
            <p className="eyebrow">Vision</p>
            <p className="vm-text">{about.vision}</p>
          </div>
          <div className="vm-card vm-card-dark">
            <p className="eyebrow eyebrow-light">Mission</p>
            <p className="vm-text">{about.mission}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our core values</p>
            <h2>The standards we hold ourselves to</h2>
          </div>
          <ol className="values-grid">
            {values.map((v, i) => (
              <li key={v.title} className="value">
                <span className="value-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
