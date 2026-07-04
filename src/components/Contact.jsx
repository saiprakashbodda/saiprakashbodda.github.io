import { profile } from '../data/resume.js'

export default function Contact() {
  return (
    <section className="section section--contact reveal" id="contact">
      <div className="container contact">
        <h2 className="section__title section__title--center">
          <span className="section__num">07</span> Get in touch
        </h2>
        <p className="contact__lead">
          I'm open to backend engineering opportunities and interesting problems. The fastest way to
          reach me is email — I'll get back to you.
        </p>
        <div className="contact__cta">
          <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="contact__socials">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            {profile.linkedinLabel}
          </a>
          <span aria-hidden="true">·</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            {profile.githubLabel}
          </a>
          <span aria-hidden="true">·</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  )
}
