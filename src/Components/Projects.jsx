import { ArrowUpRight } from 'lucide-react'
import Section from './Section'

const projects = [
  {
    title: 'AI Meeting Agent',
    year: '2026',
    description:
      'An LLM agent that helps tutoring-school teachers look up student records and turn meeting notes into reports, all in plain language.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'React', 'Docker', 'AWS EC2'],
    links: [{ label: 'Code', url: 'https://github.com/Yutiankunkun/smart-repo-agent' }],
  },
  {
    title: 'EEG Motor Decoding',
    year: '2026',
    description:
      'Classifies skateboard tricks from 72-channel EEG signals with ESNNet, which combines reservoir computing with a CNN, and compares it with five deep-learning baselines. Code for my M.A. thesis at Hitotsubashi University.',
    stack: ['Python', 'PyTorch', 'Reservoir Computing'],
    links: [
      { label: 'Code', url: 'https://github.com/Yutiankunkun/Motion-Decoding-Using-Biosignals' },
      { label: 'Thesis (arXiv)', url: 'https://arxiv.org/abs/2512.06725' },
    ],
  },
]

const Projects = () => (
  <Section id="projects" label="Projects" title="Selected work">
    <div className="project-list">
      {projects.map((p) => (
        <article key={p.title} className="card project">
          <div className="project-top">
            <h3>{p.title}</h3>
            <span className="meta">{p.year}</span>
          </div>
          <p>{p.description}</p>
          <ul className="chips">
            {p.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <div className="links">
            {p.links.map((l) => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
    <a className="more" href="https://github.com/Yutiankunkun" target="_blank" rel="noopener noreferrer">
      More on GitHub <ArrowUpRight size={15} />
    </a>
  </Section>
)

export default Projects
