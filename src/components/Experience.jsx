import { experience } from '../data/resume.js'

export default function Experience() {
  return (
    <section className="section reveal" id="experience">
      <div className="container">
        <h2 className="section__title">
          <span className="section__num">02</span> Experience
        </h2>
        <ol className="timeline">
          {experience.map((job, i) => (
            <li className="timeline__item" key={`${job.role}-${job.period}`}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card">
                <div className="timeline__head">
                  <h3 className="timeline__role">{job.role}</h3>
                  <span className="timeline__period">{job.period}</span>
                </div>
                <p className="timeline__company">{job.company}</p>
                <ul className="timeline__bullets">
                  {job.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
