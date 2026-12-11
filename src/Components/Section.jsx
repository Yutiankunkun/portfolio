const Section = ({ id, label, title, children }) => (
  <section className="section" id={id}>
    <div className="section-head">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
    </div>
    <div className="section-body">{children}</div>
  </section>
)

export default Section
