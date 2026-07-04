import { profile } from '../data/resume.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="footer__built">Built with React &amp; Vite · Deployed on GitHub Pages</span>
      </div>
    </footer>
  )
}
