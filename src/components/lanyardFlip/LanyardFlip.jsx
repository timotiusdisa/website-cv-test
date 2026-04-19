import { useState } from 'react'
import { useSpring, animated, to } from '@react-spring/web'
import { useDrag } from '@use-gesture/react'
import lanyardImg from '../Image/lanyard image.png'
import './LanyardFlip.css'

const toSvgY = (cssY) => cssY * 0.875 - 60

const ANCHOR_X = 0
const ANCHOR_Y = -320
const HOLE_TOP  = 10
const REST_Y    = 60

function getRopePath(cx, cy) {
  const cp1x = ANCHOR_X + (cx - ANCHOR_X) * 0.1
  const cp1y = ANCHOR_Y + (cy - ANCHOR_Y) * 0.5
  const cp2x = cx - (cx - ANCHOR_X) * 0.1
  const cp2y = cy - (cy - ANCHOR_Y) * 0.25
  return `M ${ANCHOR_X} ${ANCHOR_Y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${cx} ${cy}`
}

export default function LanyardFlip() {
  const [flipped, setFlipped] = useState(false)

  const [{ x, y }, api] = useSpring(() => ({
    x: 0,
    y: REST_Y,
    config: { tension: 180, friction: 20 },
  }))

  const rot = x.to(v => v * 0.05)

  const bind = useDrag(
    ({ offset: [ox, oy], last, distance: [dx, dy] }) => {
      if (!last) {
        api.start({ x: ox, y: oy, config: { tension: 400, friction: 30 } })
      } else {
        api.start({ x: 0, y: REST_Y, config: { tension: 100, friction: 8 } })
        // only flip if it was a tap (tiny movement)
        if (dx < 5 && dy < 5) setFlipped(f => !f)
      }
    },
    {
      from: () => [x.get(), y.get()],
      bounds: { left: -220, right: 220, top: -40, bottom: 260 },
      rubberband: true,
    }
  )

  const ropePath = to([x, y], (cx, cy) =>
    getRopePath(cx, toSvgY(cy + HOLE_TOP))
  )

  return (
    <div className="lf">
      <svg
        className="lf__svg"
        viewBox="-250 -60 500 420"
        preserveAspectRatio="xMidYMid meet"
      >
        <animated.path
          d={ropePath}
          fill="none"
          stroke="#b0b0b0"
          strokeWidth="9"
          strokeLinecap="butt"
        />
      </svg>

      <animated.div
        {...bind()}
        className="lf__card"
        style={{ x, y, rotate: rot, touchAction: 'none' }}
      >
        <div className={`lf__inner ${flipped ? 'lf__inner--flipped' : ''}`}>
          {/* FRONT */}
          <div className="lf__front">
            <img src={lanyardImg} alt="Timotius Disa" draggable={false} />
          </div>

          {/* BACK */}
          <div className="lf__back">
            <p className="lf__back-role">UI/UX Designer</p>
            <h3 className="lf__back-name">Timotius Disa</h3>
            <div className="lf__back-divider" />
            <a href="mailto:disa.timotius@gmail.com" className="lf__back-link">
              disa.timotius@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/timotius-disa"
              target="_blank"
              rel="noopener noreferrer"
              className="lf__back-link"
            >
              linkedin.com/in/timotius-disa
            </a>
          </div>
        </div>
      </animated.div>
    </div>
  )
}
