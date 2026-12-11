const projects = [
  {
    title: 'AI Meeting Agent',
    techStack: 'Python / FastAPI / SQLAlchemy / SQLite / Docker / AWS EC2',
    date: 'March 2026',
    description: 'Full-stack monorepo for student management and AI-assisted meeting support. Homeroom teachers manage students, teachers, and meeting records via natural language with an LLM agent. Includes FastAPI backend and React frontend as submodules.',
    repoUrl: 'https://github.com/Yutiankunkun/smart-repo-agent',
  },
  {
    title: 'EEG Motor Decoding',
    techStack: 'Python / PyTorch / Reservoir Computing',
    date: 'March 2026',
    description: 'Classifies skateboard tricks from 72-channel EEG signals with ESNNet, a model that combines reservoir computing with a CNN, and compares it with five deep-learning baselines. Code for my M.A. thesis, published on arXiv.',
    repoUrl: 'https://github.com/Yutiankunkun/Motion-Decoding-Using-Biosignals',
  },
]

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <h1>Projects</h1>
        <a href="https://github.com/Yutiankunkun" target="_blank" rel="noopener noreferrer" className="btn projects-btn">
          View All Projects
        </a>
      </div>
      <div className="projects-contents">
        {projects.map((project, index) => (
          <div
            key={index}
            className="projects-post"
            onClick={() => window.open(project.repoUrl, '_blank')}
          >
            <div className="post-date">
              <span>{project.techStack}</span>
              <span>{project.date}</span>
            </div>
            <div className="post-desc">
              <h1>{project.title}</h1>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
