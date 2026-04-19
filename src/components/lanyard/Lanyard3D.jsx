import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import lanyardImg from '../Image/lanyard image.png'
import {
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  BallCollider,
  CuboidCollider,
} from '@react-three/rapier'
import * as THREE from 'three'
import './Lanyard3D.css'

/* ─── helpers ─────────────────────────────────────── */
const _vec = new THREE.Vector3()
const _dir = new THREE.Vector3()

/* ─── rope + card physics ─────────────────────────── */
function Band() {
  const tubeRef = useRef()
  const fixed = useRef()
  const j1 = useRef()
  const j2 = useRef()
  const j3 = useRef()
  const card = useRef()

  const [dragged, setDragged] = useState(false)
  const [hovered, setHovered] = useState(false)

  // target rotation = front-facing (identity quaternion)
  const targetQuat = useRef(new THREE.Quaternion())
  const currentQuat = useRef(new THREE.Quaternion())

  const { camera, pointer, gl } = useThree()

  // physics joints
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1])
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.55, 0]])

  // catmull-rom curve for rope visual
  const [curve] = useState(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(), new THREE.Vector3(),
    new THREE.Vector3(), new THREE.Vector3(),
  ]))

  const cardTexture = useTexture(lanyardImg, (tex) => {
    tex.minFilter = THREE.LinearFilter
    tex.magFilter = THREE.LinearFilter
    tex.generateMipmaps = false
  })

  useEffect(() => {
    if (tubeRef.current) {
      tubeRef.current.geometry = new THREE.TubeGeometry(curve, 8, 0.12, 2, false)
    }
  }, [curve])

  useFrame((_, delta) => {
    // drag: move card kinematically with pointer
    if (dragged && card.current) {
      _vec.set(pointer.x, pointer.y, 0.5).unproject(camera)
      _dir.copy(_vec).sub(camera.position).normalize()
      _vec.add(_dir.multiplyScalar(camera.position.length()))
      card.current.setNextKinematicTranslation({ x: _vec.x, y: _vec.y - 1.45, z: _vec.z })
    }

    if (card.current) {
      if (!dragged) {
        // smoothly slerp rotation back to front-facing
        const rot = card.current.rotation()
        currentQuat.current.set(rot.x, rot.y, rot.z, rot.w)
        currentQuat.current.slerp(targetQuat.current, delta * 2.5)
        card.current.setRotation({
          x: currentQuat.current.x,
          y: currentQuat.current.y,
          z: currentQuat.current.z,
          w: currentQuat.current.w,
        }, true)
      }

      // damp angular velocity so card doesn't spin forever
      const av = card.current.angvel()
      card.current.setAngvel({ x: av.x * 0.85, y: av.y * 0.85, z: av.z * 0.85 })
    }

    // update rope geometry each frame
    if (fixed.current && j1.current && j2.current && j3.current) {
      curve.points[0].copy(j3.current.translation())
      curve.points[1].copy(j2.current.translation())
      curve.points[2].copy(j1.current.translation())
      curve.points[3].copy(fixed.current.translation())

      if (tubeRef.current) {
        const newGeo = new THREE.TubeGeometry(curve, 8, 0.12, 2, false)
        if (tubeRef.current.geometry) tubeRef.current.geometry.dispose()
        tubeRef.current.geometry = newGeo
      }
    }
  })

  return (
    <>
      {/* fixed anchor at top */}
      <RigidBody ref={fixed} type="fixed" position={[0, 4.5, 0]} />

      {/* rope joints */}
      <RigidBody ref={j1} angularDamping={2} linearDamping={2} position={[0.5, 3.5, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <RigidBody ref={j2} angularDamping={2} linearDamping={2} position={[1, 2.5, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <RigidBody ref={j3} angularDamping={2} linearDamping={2} position={[0.5, 1.5, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>

      {/* ID card */}
      <RigidBody
        ref={card}
        type={dragged ? 'kinematicPosition' : 'dynamic'}
        angularDamping={4}
        linearDamping={4}
        position={[0, 0, 0]}
        colliders={false}
      >
        <CuboidCollider args={[1.1, 1.55, 0.02]} />

        {/* oval metal clip */}
        <mesh position={[0, 1.57, 0.03]} scale={[0.5, 1.4, 1]}>
          <torusGeometry args={[0.13, 0.03, 8, 12]} />
          <meshStandardMaterial color="#7a7a7a" roughness={0.3} metalness={0.8} />
        </mesh>

        <mesh
          onPointerDown={(e) => {
            e.stopPropagation()
            // capture pointer so pointerUp always fires even if mouse leaves mesh
            e.target.setPointerCapture(e.pointerId)
            setDragged(true)
            gl.domElement.style.cursor = 'grabbing'
          }}
          onPointerUp={(e) => {
            e.target.releasePointerCapture(e.pointerId)
            setDragged(false)
            gl.domElement.style.cursor = 'grab'
            // wake up card so gravity + swing kicks in immediately
            card.current?.wakeUp()
          }}
          onPointerEnter={() => {
            setHovered(true)
            gl.domElement.style.cursor = 'grab'
          }}
          onPointerLeave={() => {
            setHovered(false)
            if (!dragged) gl.domElement.style.cursor = 'auto'
          }}
        >
          <boxGeometry args={[2.2, 3.1, 0.04]} />
          <meshStandardMaterial map={cardTexture} roughness={0.25} metalness={0.08} />
        </mesh>
      </RigidBody>

      {/* rope mesh — geometry managed imperatively in useEffect/useFrame */}
      <mesh ref={tubeRef}>
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.0} roughness={1.0} metalness={0.0} />
      </mesh>
    </>
  )
}

/* ─── exported component ──────────────────────────── */
export default function Lanyard3D() {
  return (
    <div className="lanyard3d">
      <Canvas
        camera={{ position: [0, 0, 13], fov: 25 }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x0a0a0a, 1)
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} />

        <Physics
          gravity={[0, -40, 0]}
          timeStep={1 / 30}
        >
          <Band />
        </Physics>
      </Canvas>
      <p className="lanyard3d__hint">drag me</p>
    </div>
  )
}
