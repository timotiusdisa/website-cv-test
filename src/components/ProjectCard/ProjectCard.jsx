import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './ProjectCard.css'

export default function ProjectCard({ project }) {
  const cardRef = useRef(null)
  const [style, setStyle] = useState({})

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const { left, top, width, height } = cardRef.current.getBoundingClientRect()
    const x = e.clientX - left
    const y = e.clientY - top
    const rotateX = ((y - height / 2) / (height / 2)) * -8
    const rotateY = ((x - width / 2) / (width / 2)) * 8
    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`,
      transition: 'transform 0.1s ease-out',
    })
  }

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-in-out',
    })
  }

  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="pc"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      {/* Background image */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="pc__bg"
        draggable={false}
      />

      {/* Gradient overlay */}
      <div className="pc__gradient" />

      {/* Content layer (pushed forward in Z) */}
      <div className="pc__content">

        {/* Glassmorphism header */}
        <div className="pc__header">
          <span className="pc__category">{project.category}</span>
          <span className="pc__year">
            {project.timeline?.split('–')[1]?.trim() ?? project.timeline}
          </span>
        </div>

        {/* Bottom info */}
        <div className="pc__footer">
          <h3 className="pc__title">{project.title}</h3>
          <p className="pc__desc">{project.shortDesc}</p>
          <span className="pc__cta">View Case Study →</span>
        </div>

      </div>
    </Link>
  )
}
