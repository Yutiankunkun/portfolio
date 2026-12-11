import Section from './Section'

const Education = () => {
  const base = import.meta.env.BASE_URL
  const schools = [
    {
      school: 'Institute of Science Tokyo',
      degree: 'M.Eng., Information and Communication Engineering',
      period: 'Apr 2026 – Present',
      focus: 'Federated learning security, medical imaging AI',
      logo: `${base}images/science-tokyo.jpg`,
    },
    {
      school: 'Hitotsubashi University',
      degree: 'M.A., Economics',
      period: 'Apr 2024 – Mar 2026',
      focus: 'Thesis: decoding motor behavior with deep learning and reservoir computing',
      logo: `${base}images/hitotsubashi.png`,
    },
    {
      school: 'Shanghai Maritime University',
      degree: 'B.Mgt., International Accounting, Minor in English',
      period: 'Sep 2018 – Jun 2022',
      focus: 'Financial risk analysis and control in state-owned enterprises',
      logo: `${base}images/shanghai-maritime.png`,
    },
  ]

  return (
    <Section id="education" label="Education" title="Where I studied">
      <ol className="timeline">
        {schools.map((s) => (
          <li key={s.school} className="timeline-item">
            <img src={s.logo} alt="" className="logo" />
            <div className="timeline-body">
              <div className="timeline-top">
                <h3>{s.school}</h3>
                <span className="meta">{s.period}</span>
              </div>
              <p className="degree">{s.degree}</p>
              <p className="focus">{s.focus}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Education
