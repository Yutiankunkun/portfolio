import Section from './Section'

const Research = () => (
  <Section id="research" label="Research" title="What I study">
    <div className="research-grid">
      <article className="card research-card">
        <p className="meta">Now · Institute of Science Tokyo · 2026–</p>
        <h3>Security of federated learning for medical imaging</h3>
        <p>
          Hospitals can train one AI model together without sharing patient data. But if one
          participant sends poisoned updates, the shared model gets worse for everyone. I study how
          much damage such attacks do and compare how well existing defenses hold up.
        </p>
      </article>
    </div>
  </Section>
)

export default Research
