import { MapPin, FileText } from 'lucide-react'

const Hero = () => (
  <section className="hero" id="top">
    <img className="hero-avatar" src="https://github.com/Yutiankunkun.png" alt="Tian Lan" />
    <p className="hero-name">Tian Lan</p>
    <h1 className="hero-headline">
      Software engineer and graduate researcher, building with <em>data</em> and <em>AI</em>.
    </h1>
    <p className="hero-lead">
      I'm a Master of Engineering student at Institute of Science Tokyo, where I study attacks and
      defenses in federated learning for medical imaging AI. I build full-stack applications and
      analyze data, from an LLM agent for teachers to deep-learning models for EEG signals.
    </p>
    <div className="hero-actions">
      <a className="btn btn-primary" href="https://github.com/Yutiankunkun" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-github" /> GitHub
      </a>
      <a className="btn" href="https://www.linkedin.com/in/lantian0329/" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-linkedin-in" /> LinkedIn
      </a>
      <a className="btn" href="https://arxiv.org/abs/2512.06725" target="_blank" rel="noopener noreferrer">
        <FileText size={16} /> Paper
      </a>
      <span className="hero-place"><MapPin size={15} /> Tokyo, Japan</span>
    </div>
  </section>
)

export default Hero
