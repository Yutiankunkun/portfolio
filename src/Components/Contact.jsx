import { ArrowUpRight } from 'lucide-react'

const Contact = () => (
  <section className="contact" id="contact">
    <p className="eyebrow">Contact</p>
    <h2>Let's talk.</h2>
    <p className="contact-lead">The quickest way to reach me is a message on LinkedIn.</p>
    <div className="contact-links">
      <a href="https://www.linkedin.com/in/lantian0329/" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-linkedin-in" /> linkedin.com/in/lantian0329 <ArrowUpRight size={15} />
      </a>
      <a href="https://github.com/Yutiankunkun" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-github" /> github.com/Yutiankunkun <ArrowUpRight size={15} />
      </a>
    </div>
  </section>
)

export default Contact
