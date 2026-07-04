import { education, interests } from '../data/resume.js'

export default function Education() {
  return (
    <section className="section reveal" id="education">
      <div className="container edu-grid">
        <div>
          <h2 className="section__title">
            <span className="section__num">05</span> Education
          </h2>
          {education.map((e) => (
            <div className="edu-card" key={e.school}>
              <h3 className="edu-card__school">{e.school}</h3>
              <p className="edu-card__degree">{e.degree}</p>
              <p className="edu-card__detail">{e.detail}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="section__title">
            <span className="section__num">06</span> Interests
          </h2>
          <ul className="interests">
            {interests.map((it) => (
              <li className="chip chip--lg" key={it}>
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
