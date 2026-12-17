import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { company, images, industrial, services } from '../data/content.js'

// Until a form backend is chosen, the form opens the visitor's email app
// with the enquiry pre-filled and addressed to the company inbox.
export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const subject = `Website enquiry${form.service ? `: ${form.service}` : ''}`
    const body = [
      `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      form.service && `Service: ${form.service}`,
      '',
      form.message,
    ]
      .filter((l) => l !== false && l !== '')
      .join('\n')
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's keep your aircraft in the sky"
        text="Questions, quotes or an aircraft on ground: reach our team by phone, email or the form below."
        image={images.caravanFlight}
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <span className="service-icon">
                <Icon name="phone" size={24} />
              </span>
              <div>
                <h3>Call us</h3>
                <a href={company.phoneHref}>{company.phone}</a>
                <p className="muted">24/7 for AOG emergencies</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="service-icon">
                <Icon name="mail" size={24} />
              </span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="service-icon">
                <Icon name="pin" size={24} />
              </span>
              <div>
                <h3>Visit</h3>
                {company.addressLines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </div>
            <div className="map">
              <iframe
                title="Map of Old Airport, Entebbe"
                src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="contact-form" onSubmit={submit}>
            <h2>Send an enquiry</h2>
            <div className="form-row">
              <label>
                Full name *
                <input name="name" required value={form.name} onChange={update} autoComplete="name" />
              </label>
              <label>
                Company
                <input name="company" value={form.company} onChange={update} autoComplete="organization" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email *
                <input type="email" name="email" required value={form.email} onChange={update} autoComplete="email" />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" value={form.phone} onChange={update} autoComplete="tel" />
              </label>
            </div>
            <label>
              Service of interest
              <select name="service" value={form.service} onChange={update}>
                <option value="">Select a service</option>
                <optgroup label="Aviation services">
                  {services.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                </optgroup>
                <optgroup label="Beyond aviation">
                  {industrial.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                </optgroup>
                <option>Other</option>
              </select>
            </label>
            <label>
              Message *
              <textarea name="message" rows="6" required value={form.message} onChange={update} />
            </label>
            <button className="btn btn-primary" type="submit">
              Send enquiry <Icon name="arrow" size={18} />
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
