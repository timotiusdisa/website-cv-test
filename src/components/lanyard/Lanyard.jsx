import { useSpring, animated, to } from '@react-spring/web'
import { useDrag } from '@use-gesture/react'
import lanyardImg from '../Image/lanyard image.png'
import './Lanyard.css'

// SVG viewBox is -250 -60 500 420 over 500x480px CSS → scale y = 420/480 = 0.875
const toSvgY = (cssY) => cssY * 0.875 - 60

// Anchor is way off-screen top so strap appears to enter from above
const ANCHOR_X = 0
const ANCHOR_Y = -320  // SVG units — off-screen top
const HOLE_TOP = 10    // px from card top edge to hole center
const REST_Y = 60      // initial card CSS y

function getRopePath(cx, cy) {
  // Nearly straight when at rest, natural curve when swung sideways
  const cp1x = ANCHOR_X + (cx - ANCHOR_X) * 0.1
  const cp1y = ANCHOR_Y + (cy - ANCHOR_Y) * 0.5
  const cp2x = cx - (cx - ANCHOR_X) * 0.1
  const cp2y = cy - (cy - ANCHOR_Y) * 0.25
  return `M ${ANCHOR_X} ${ANCHOR_Y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${cx} ${cy}`
}

export default function Lanyard() {
  const [{ x, y }, api] = useSpring(() => ({
    x: 0,
    y: REST_Y,
    config: { tension: 180, friction: 20 },
  }))

  const rot = x.to(v => v * 0.05)

  const bind = useDrag(
    ({ offset: [ox, oy], last }) => {
      if (!last) {
        api.start({ x: ox, y: oy, config: { tension: 400, friction: 30 } })
      } else {
        api.start({ x: 0, y: REST_Y, config: { tension: 100, friction: 8 } })
      }
    },
    {
      from: () => [x.get(), y.get()],
      bounds: { left: -220, right: 220, top: -40, bottom: 260 },
      rubberband: true,
    }
  )

  // Rope ends at the card hole
  const ropePath = to([x, y], (cx, cy) =>
    getRopePath(cx, toSvgY(cy + HOLE_TOP))
  )

  return (
    <div className="lanyard">
      <svg
        className="lanyard__rope-svg"
        viewBox="-250 -60 500 420"
        preserveAspectRatio="xMidYMid meet"
      >

        {/* ── Flat light-grey strap — single stroke, no layers ── */}
        <animated.path d={ropePath} fill="none" stroke="#b0b0b0" strokeWidth="9" strokeLinecap="butt" />

      </svg>

      {/* ID Card */}
      <animated.div
        {...bind()}
        className="lanyard__card"
        style={{ x, y, rotate: rot, touchAction: 'none' }}
      >
        <img
          src={lanyardImg}
          alt="Timotius Disa"
          className="lanyard__card-img"
          draggable={false}
        />
      </animated.div>

    </div>
  )
}
