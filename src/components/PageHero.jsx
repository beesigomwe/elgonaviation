export default function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero" style={{ '--hero-img': `url(${image})` }}>
      <div className="container page-hero-inner">
        {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  )
}
