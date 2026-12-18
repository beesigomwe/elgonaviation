import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { about, images, industrial, services, values } from '../data/content.js'

const highlights = [
  { value: '24/7', label: 'AOG support & parts hotline' },
  { value: 'C208 · PT6', label: 'Cessna Caravan & PT6 engine expertise' },
  { value: '8130-3 / Form 1', label: 'FAA 8130-3 / EASA Form 1 certified, traceable spare parts' },
  { value: 'ICAO', label: 'Aligned quality & safety documentation' },
]

export default function Home() {
  return (
    <>
      <section className="hero" style={{ '--hero-img': `url(${images.fleet})` }}>
        <div className="container hero-inner">
          <p className="eyebrow eyebrow-light">Entebbe, Uganda · Aviation MRO & support</p>
          <h1>
            Keeping your fleet flying <span>safely and seamlessly.</span>
          </h1>
          <p className="lead">
            Aircraft maintenance, tracking, consultancy, brokerage, spare parts and recovery from a
            single strategic partner for commercial, private and defense operators.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-light">
              Explore our services <Icon name="arrow" size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline-light">
              Talk to an engineer
            </Link>
          </div>
        </div>
      </section>

      <section className="highlights">
        <div className="container highlights-grid">
          {highlights.map((h) => (
            <div key={h.label} className="highlight">
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2>Precision aviation support engineered for the modern sky.</h2>
            <p>{about.intro}</p>
            <p>{about.body[0]}</p>
            <Link to="/about" className="link-arrow">
              More about us <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="split-media">
            <img src={images.hangar} alt="Cessna Caravan undergoing maintenance in a hangar" />
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Aviation services</p>
            <h2>Support across the entire aviation ecosystem</h2>
            <p>
              Precision support that covers not only the aircraft and its systems, but its overall
              operational efficiency.
            </p>
          </div>
          <div className="card-grid">
            {services.map((s) => (
              <Link key={s.id} to={`/services#${s.id}`} className="service-card">
                <span className="service-icon">
                  <Icon name={s.icon} size={28} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <span className="link-arrow">
                  Learn more <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our core values</p>
            <h2>What every job is built on</h2>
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

      <section className="section beyond-teaser" style={{ '--hero-img': `url(${images.machining})` }}>
        <div className="container split">
          <div>
            <p className="eyebrow eyebrow-light">Beyond aviation</p>
            <h2>Engineering, laboratory and surface treatment capability under one roof.</h2>
            <p>
              Our workshop, metrology and chemical laboratories and electroplating plant serve
              aerospace, automotive, energy, manufacturing and healthcare clients.
            </p>
            <Link to="/beyond-aviation" className="btn btn-light">
              See our capabilities <Icon name="arrow" size={18} />
            </Link>
          </div>
          <ul className="beyond-list">
            {industrial.map((i) => (
              <li key={i.id}>
                <Link to={`/beyond-aviation#${i.id}`}>
                  <Icon name="check" size={20} /> {i.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
