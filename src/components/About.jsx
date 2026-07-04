import { profile } from '../data/resume.js'

const facts = [
  { label: 'Role', value: 'Software Engineer @ Visa' },
  { label: 'Location', value: profile.location },
  { label: 'Focus', value: 'Backend · APIs · Reliability' },
  { label: 'Core stack', value: 'Java · Spring Boot · Python' },
]

export default function About() {
  return (
    <section className="section reveal" id="about">
      <div className="container">
        <h2 className="section__title">
          <span className="section__num">01</span> About
        </h2>
        <div className="about">
          <p className="about__text">{profile.summary}</p>
          <ul className="about__facts">
            {facts.map((f) => (
              <li key={f.label}>
                <span className="about__fact-label">{f.label}</span>
                <span className="about__fact-value">{f.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
