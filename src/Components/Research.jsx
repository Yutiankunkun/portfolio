import { ArrowUpRight } from 'lucide-react'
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
      <article className="card research-card">
        <p className="meta">Paper · M.A. thesis · Hitotsubashi University</p>
        <h3>Decoding Motor Behavior Using Deep Learning and Reservoir Computing</h3>
        <p>
          A model that reads EEG signals and tells which skateboard trick a person is doing,
          combining reservoir computing with a CNN.
        </p>
        <div className="links">
          <a href="https://arxiv.org/abs/2512.06725" target="_blank" rel="noopener noreferrer">
            arXiv:2512.06725 <ArrowUpRight size={15} />
          </a>
          <a href="https://github.com/Yutiankunkun/Motion-Decoding-Using-Biosignals" target="_blank" rel="noopener noreferrer">
            Code <ArrowUpRight size={15} />
          </a>
        </div>
      </article>
    </div>
  </Section>
)

export default Research
