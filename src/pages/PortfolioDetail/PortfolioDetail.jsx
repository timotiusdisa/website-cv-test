import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getAllProjects, getProjectBySlug } from '../../lib/sanityClient'
import './PortfolioDetail.css'

export default function PortfolioDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [prevProject, setPrevProject] = useState(null)
  const [nextProject, setNextProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    setLoading(true)

    Promise.all([
      getProjectBySlug(slug),
      getAllProjects(),
    ]).then(([proj, all]) => {
      setProject(proj)
      if (proj && all) {
        const idx = all.findIndex(p => p.slug === slug)
        setPrevProject(all[idx - 1] ?? null)
        setNextProject(all[idx + 1] ?? null)
      }
    }).finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="detail-loading container">
        <div className="detail-loading__hero" />
        <div className="detail-loading__body">
          <div className="detail-loading__line detail-loading__line--short" />
          <div className="detail-loading__line" />
          <div className="detail-loading__line detail-loading__line--mid" />
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="detail-notfound container">
        <h2>Project tidak ditemukan.</h2>
        <Link to="/portfolio" className="btn btn-outline">Kembali ke Portfolio</Link>
      </div>
    )
  }

  return (
    <div className="detail">

      {/* ── HERO ─────────────────────────────── */}
      <div className="detail__hero">
        <img src={project.thumbnail} alt={project.title} className="detail__hero-img" />
        <div className="detail__hero-overlay" />
        <div className="detail__hero-content container">
          <span className="tag tag-accent">{project.category}</span>
          <h1 className="detail__title">{project.title}</h1>
          <p className="detail__subtitle">{project.shortDesc}</p>
        </div>
      </div>

      <div className="detail__body container">

        {/* ── META ─────────────────────────────── */}
        <div className="detail__meta">
          <div className="detail__meta-item">
            <span className="detail__meta-label">Role</span>
            <span className="detail__meta-value">{project.role}</span>
          </div>
          <div className="detail__meta-divider" />
          <div className="detail__meta-item">
            <span className="detail__meta-label">Timeline</span>
            <span className="detail__meta-value">{project.timeline}</span>
          </div>
          <div className="detail__meta-divider" />
          <div className="detail__meta-item">
            <span className="detail__meta-label">Tools</span>
            <div className="detail__tools">
              {project.tools.map(tool => (
                <span key={tool} className="tag">{tool}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── OVERVIEW ─────────────────────────── */}
        <section className="detail__section">
          <h2 className="detail__section-title">Problem Statement</h2>
          <p className="detail__text">{project.problem}</p>
        </section>

        {/* ── PROCESS ──────────────────────────── */}
        <section className="detail__section">
          <h2 className="detail__section-title">Design Process</h2>
          <div className="detail__process">
            {project.process.map((step, i) => (
              <div key={i} className="process-step">
                <div className="process-step__header">
                  <span className="process-step__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="process-step__title">{step.step}</h3>
                </div>
                <div className="process-step__content">
                  <p className="process-step__text">{step.content}</p>
                  <div className="process-step__img">
                    <img src={step.image} alt={step.step} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── RESULTS ──────────────────────────── */}
        <section className="detail__section detail__section--highlight">
          <span className="tag tag-accent">Results</span>
          <p className="detail__results">{project.results}</p>
        </section>

        {/* ── NAVIGATION ───────────────────────── */}
        <div className="detail__nav">
          <div className="detail__nav-prev">
            {prevProject ? (
              <Link to={`/portfolio/${prevProject.slug}`} className="detail__nav-link">
                <span className="detail__nav-dir">← Previous</span>
                <span className="detail__nav-name">{prevProject.title}</span>
              </Link>
            ) : <div />}
          </div>

          <Link to="/portfolio" className="btn btn-outline detail__nav-back">
            Semua Project
          </Link>

          <div className="detail__nav-next">
            {nextProject ? (
              <Link to={`/portfolio/${nextProject.slug}`} className="detail__nav-link detail__nav-link--right">
                <span className="detail__nav-dir">Next →</span>
                <span className="detail__nav-name">{nextProject.title}</span>
              </Link>
            ) : <div />}
          </div>
        </div>

      </div>
    </div>
  )
}
