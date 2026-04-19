import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllProjects } from '../../lib/sanityClient'
import './Portfolio.css'

const CATEGORIES = ['All', 'UX Research', 'UI Design', 'Mobile', 'Web']

export default function Portfolio() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState('All')

  useEffect(() => {
    getAllProjects()
      .then(setProjects)
      .finally(() => setLoading(false))
  }, [])

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <div className="portfolio-page">
      <div className="portfolio-page__inner container">

        {/* Header */}
        <div className="portfolio-page__header">
          <span className="tag tag-accent">Portfolio</span>
          <h1 className="portfolio-page__title">
            All the work<br />I've done.
          </h1>
          <p className="portfolio-page__desc">
            A collection of case studies spanning enterprise platforms, analytics dashboards, and UX research — each grounded in real data and meaningful business impact.
          </p>
        </div>

        {/* Filters */}
        <div className="portfolio-page__filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'filter-btn--active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="portfolio-skeleton">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="portfolio-skeleton__card" />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="portfolio-empty">
            <p>No projects yet. Add them via <a href="/studio" target="_blank">Sanity Studio</a>.</p>
          </div>
        ) : (
          <>
            {/* Count */}
            <p className="portfolio-page__count">
              {filtered.length} project {active !== 'All' && `dalam ${active}`}
            </p>

            {/* Grid */}
            <div className="portfolio-grid">
              {filtered.map(project => (
                <Link
                  key={project._id}
                  to={`/portfolio/${project.slug}`}
                  className="portfolio-card"
                >
                  <div className="portfolio-card__img">
                    <img src={project.thumbnail} alt={project.title} />
                    <div className="portfolio-card__overlay">
                      <span className="portfolio-card__view">Lihat Case Study →</span>
                    </div>
                  </div>
                  <div className="portfolio-card__body">
                    <div className="portfolio-card__meta">
                      <span className="tag">{project.category}</span>
                      <span className="portfolio-card__timeline">{project.timeline}</span>
                    </div>
                    <h3 className="portfolio-card__title">{project.title}</h3>
                    <p className="portfolio-card__desc">{project.shortDesc}</p>
                    <div className="portfolio-card__tools">
                      {project.tools?.map(tool => (
                        <span key={tool} className="portfolio-card__tool">{tool}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="portfolio-empty">
                <p>No projects in this category.</p>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  )
}
