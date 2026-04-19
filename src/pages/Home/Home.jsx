import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Lanyard from '../../components/lanyard/Lanyard'
import ProjectCard from '../../components/ProjectCard/ProjectCard'
import { getFeaturedProjects, getSiteSettings } from '../../lib/sanityClient'
import './Home.css'

const skills = ['Figma', 'UX Research', 'Design Thinking', 'Prototyping', 'Usability Testing', 'Wireframing', 'FigJam', 'Stakeholder Management']

const DEFAULT_ABOUT = {
  aboutTitle: 'A designer who thinks\nlike a researcher.',
  aboutParagraph1: "I'm Timotius Disa, a UI/UX Designer & Digital Experience Strategist with 3+ years of experience designing digital products at enterprise scale. I've worked across multiple business units, leading the full design process from early discovery and user research to prototyping, usability testing, and developer handoff.",
  aboutParagraph2: "Before a single pixel is placed, I make sure the design is grounded in real user research: interviews, usability tests, and actual data. I've also built a UI/UX audit framework that fellow designers have picked up to run consistent product evaluations across multiple projects.",
}

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [about, setAbout] = useState(DEFAULT_ABOUT)

  useEffect(() => {
    getFeaturedProjects()
      .then(setFeatured)
      .finally(() => setLoading(false))

    getSiteSettings().then(data => {
      if (data) setAbout(prev => ({ ...prev, ...data }))
    })
  }, [])

  // Render title with \n as <br />
  const aboutTitleLines = about.aboutTitle.split('\n')

  return (
    <div className="home">

      {/* ── HERO ─────────────────────────────── */}
      <section className="hero">
        <div className="hero__inner container">
          <div className="hero__content">
            <h1 className="hero__title">
              Designing interfaces<br />
              <span className="hero__title-accent">people understand.</span>
            </h1>
            <p className="hero__desc">
              UI/UX Designer who works on enterprise-scale digital products. I handle the full design process, from early user research and problem framing all the way through prototyping, usability testing, and developer handoff.
            </p>
            <div className="hero__actions">
              <Link to="/portfolio" className="btn btn-primary">View Portfolio</Link>
            </div>
          </div>
          <div className="hero__visual">
            <Lanyard />
          </div>
        </div>
        <div className="hero__scroll-line" />
      </section>

      {/* ── ABOUT ────────────────────────────── */}
      <section className="about">
        <div className="about__inner container">
          <div className="about__left">
            <span className="tag about__label">About</span>
            <h2 className="about__title">
              {aboutTitleLines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < aboutTitleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>
          </div>
          <div className="about__right">
            <p>{about.aboutParagraph1}</p>
            <p>{about.aboutParagraph2}</p>
            <div className="about__skills">
              {skills.map(skill => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
            <div className="about__actions">
              <a href="/cv-timotius-disa.pdf" className="btn btn-outline" download>Download CV</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SELECTED WORKS ───────────────────── */}
      <section className="works">
        <div className="works__inner container">
          <div className="works__header">
            <div>
              <span className="tag works__label">Selected Works</span>
              <h2 className="works__title">Selected work.</h2>
            </div>
            <Link to="/portfolio" className="btn btn-outline works__all">View all →</Link>
          </div>

          {loading ? (
            <div className="works__skeleton">
              {[1, 2, 3].map(i => <div key={i} className="works__skeleton-card" />)}
            </div>
          ) : featured.length === 0 ? (
            <div className="works__empty">
              <p>No projects yet. Add them via <a href="/studio" target="_blank">Sanity Studio</a>.</p>
            </div>
          ) : (
            <div className="works__grid">
              {featured.map(project => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────── */}
      <section className="contact">
        <div className="contact__inner container">
          <div className="contact__content">
            <span className="tag">Let's Connect</span>
            <h2 className="contact__title">Have an interesting project?<br />Let's talk.</h2>
            <p className="contact__desc">
              Open to new opportunities, collaborations, or just a conversation about design.
            </p>
          </div>
          <div className="contact__links">
            <a href="mailto:disa.timotius@gmail.com" className="contact__social">
              <span className="contact__social-label">Email</span>
              <span className="contact__social-arrow">↗</span>
            </a>
            <a href="https://linkedin.com/in/timotius-disa" target="_blank" rel="noopener noreferrer" className="contact__social">
              <span className="contact__social-label">LinkedIn</span>
              <span className="contact__social-arrow">↗</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
