import { Link } from 'react-router-dom'
import logoWhite from '../assets/logo-white.png'
import Icon from './Icon.jsx'
import { company, services, industrial } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={logoWhite} alt={company.name} />
          <p>{company.tagline}</p>
        </div>
        <div>
          <h4>Aviation Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Beyond Aviation</h4>
          <ul>
            {industrial.map((s) => (
              <li key={s.id}>
                <Link to={`/beyond-aviation#${s.id}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={18} />
              <a href={company.phoneHref}>{company.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <Icon name="pin" size={18} />
              <span>
                {company.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
