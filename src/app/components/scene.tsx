'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei'
import { Component, type ReactNode, useRef } from 'react'
import * as THREE from 'three'

class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <div className="scene-fallback" role="status">3D rendering is unavailable in this browser.</div>
    }

    return this.props.children
  }
}

type ShapeKind = 'torus' | 'orbit' | 'crystal'

function Sculpture({ shape }: { shape: ShapeKind }) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.08
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.34}>
      <group ref={group}>
        {shape === 'torus' && (
          <>
            <mesh>
              <torusKnotGeometry args={[1.05, 0.34, 220, 32, 2, 3]} />
              <meshPhysicalMaterial color="#e9684d" roughness={0.22} metalness={0.16} clearcoat={0.8} clearcoatRoughness={0.16} />
            </mesh>
            <mesh scale={0.56} rotation={[0.4, 0.6, 0]}>
              <torusGeometry args={[1.2, 0.055, 16, 120]} />
              <meshStandardMaterial color="#243b3a" metalness={0.7} roughness={0.25} />
            </mesh>
          </>
        )}
        {shape === 'orbit' && (
          <>
            <mesh rotation={[0.45, 0.25, 0.5]}>
              <torusGeometry args={[1.04, 0.14, 24, 120]} />
              <meshPhysicalMaterial color="#80c9bd" roughness={0.2} metalness={0.4} clearcoat={0.9} />
            </mesh>
            <mesh rotation={[1.25, 0.2, -0.55]}>
              <torusGeometry args={[1.32, 0.045, 12, 120]} />
              <meshStandardMaterial color="#e9684d" metalness={0.55} roughness={0.25} />
            </mesh>
            <mesh position={[1.35, 0.55, 0]}>
              <sphereGeometry args={[0.13, 32, 32]} />
              <meshStandardMaterial color="#243b3a" metalness={0.3} roughness={0.2} />
            </mesh>
          </>
        )}
        {shape === 'crystal' && (
          <>
            <mesh rotation={[0.2, 0.5, 0.15]}>
              <icosahedronGeometry args={[1.22, 1]} />
              <meshPhysicalMaterial color="#80c9bd" roughness={0.18} metalness={0.22} transmission={0.18} thickness={0.8} flatShading />
            </mesh>
            <mesh rotation={[-0.2, 0.4, 0]} scale={1.34}>
              <icosahedronGeometry args={[1, 0]} />
              <meshBasicMaterial color="#243b3a" wireframe transparent opacity={0.27} />
            </mesh>
          </>
        )}
      </group>
    </Float>
  )
}

export function Scene({ shape }: { shape: ShapeKind }) {
  return (
    <CanvasBoundary>
      <Canvas camera={{ position: [0, 0, 4.8], fov: 38 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} fallback={<div className="scene-fallback" role="status">3D rendering is unavailable in this browser.</div>}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 4]} intensity={2.2} />
        <pointLight position={[-3, -2, 2]} intensity={22} color="#e9684d" />
        <Environment preset="studio" />
        <Sculpture shape={shape} />
        <ContactShadows position={[0, -1.65, 0]} opacity={0.22} scale={5} blur={2.8} far={3} />
        <OrbitControls enablePan={false} minDistance={3.4} maxDistance={6.5} enableDamping dampingFactor={0.06} />
      </Canvas>
    </CanvasBoundary>
  )
}
