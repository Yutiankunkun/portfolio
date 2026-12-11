import Section from './Section'

const groups = [
  { name: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  { name: 'Frameworks & ML', items: ['Spring Boot', 'FastAPI', 'React', 'Vue', 'PyTorch'] },
  { name: 'Infrastructure', items: ['Docker', 'Linux', 'AWS', 'Git'] },
]

const Skills = () => (
  <Section id="skills" label="Skills" title="Tools I use">
    <div className="skills">
      {groups.map((g) => (
        <div key={g.name} className="skill-group">
          <p className="meta">{g.name}</p>
          <ul className="chips">
            {g.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export default Skills
