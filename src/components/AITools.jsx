import { aiTools } from '../data/resume.js'

export default function AITools() {
  return (
    <section className="section section--accent reveal" id="ai">
      <div className="container">
        <h2 className="section__title">
          <span className="section__num">04</span> AI Tools &amp; Adoption
        </h2>
        <p className="ai__lead">Bringing AI-assisted engineering into everyday backend work.</p>
        <ul className="ai__list">
          {aiTools.map((t, i) => (
            <li className="ai__item" key={i}>
              <span className="ai__icon" aria-hidden="true">✦</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
