import { skills } from '../data/resume.js'

export default function Skills() {
  return (
    <section className="section reveal" id="skills">
      <div className="container">
        <h2 className="section__title">
          <span className="section__num">03</span> Skills
        </h2>
        <div className="skills">
          {skills.map((group) => (
            <div className="skills__group" key={group.category}>
              <h3 className="skills__category">{group.category}</h3>
              <ul className="skills__chips">
                {group.items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
