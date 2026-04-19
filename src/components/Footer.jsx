import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">Timotius Disa</Link>
            <p className="footer__tagline">UI/UX Designer</p>
          </div>

          <div className="footer__links">
            <div className="footer__col">
              <span className="footer__col-label">Pages</span>
              <Link to="/">Home</Link>
              <Link to="/portfolio">Portfolio</Link>
            </div>
            <div className="footer__col">
              <span className="footer__col-label">Connect</span>
              <a href="mailto:disa.timotius@gmail.com" target="_blank" rel="noopener noreferrer">Email</a>
              <a href="https://linkedin.com/in/timotius-disa" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer">Behance</a>
            </div>
          </div>
        </div>

        <div className="divider" />

        <div className="footer__bottom">
          <span className="footer__copy">© {year} Timotius Disa. All rights reserved.</span>
          <span className="footer__made">Designed & built with intention.</span>
        </div>
      </div>
    </footer>
  )
}
