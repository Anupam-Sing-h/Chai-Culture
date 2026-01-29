"use client"

import React from "react"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Sparkles, Environment } from "@react-three/drei"
import { useRef, useMemo } from "react"
import type * as THREE from "three"

function SteamParticle({ position, delay }: { position: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Mesh>(null)
  const initialY = position[1]
  
  useFrame(({ clock }) => {
    if (ref.current) {
      const time = clock.getElapsedTime() + delay
      ref.current.position.y = initialY + (Math.sin(time * 0.5) * 0.3 + time * 0.15) % 2
      ref.current.position.x = position[0] + Math.sin(time * 0.8 + delay) * 0.15
      ref.current.material.opacity = Math.max(0, 1 - (ref.current.position.y - initialY) / 2)
    }
  })

  return (
    <mesh ref={ref as React.RefObject<THREE.Mesh>} position={position}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshStandardMaterial color="#f5ebe0" transparent opacity={0.6} />
    </mesh>
  )
}

function Steam() {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 0.3,
        Math.random() * 0.5,
        (Math.random() - 0.5) * 0.2
      ] as [number, number, number],
      delay: Math.random() * 5
    }))
  }, [])

  return (
    <group position={[0, 0.5, 0]}>
      {particles.map((particle, i) => (
        <SteamParticle key={i} position={particle.position} delay={particle.delay} />
      ))}
    </group>
  )
}

function GoldenRing({ radius, speed, yOffset }: { radius: number; speed: number; yOffset: number }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.1
    }
  })

  return (
    <mesh ref={ref as React.RefObject<THREE.Mesh>} position={[0, yOffset, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.01, 8, 64]} />
      <meshStandardMaterial color="#c9a227" metalness={0.9} roughness={0.1} />
    </mesh>
  )
}

function FloatingSpice({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null)
  const speed = useMemo(() => Math.random() * 0.5 + 0.5, [])
  
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * speed
      ref.current.rotation.y = clock.getElapsedTime() * speed * 0.7
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={ref as React.RefObject<THREE.Mesh>} position={position}>
        <octahedronGeometry args={[0.08]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#f5ebe0" />
      <pointLight position={[-5, 3, -5]} intensity={0.5} color="#c9a227" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#d4af37"
      />
      
      {/* Golden rotating rings */}
      <GoldenRing radius={1.5} speed={0.3} yOffset={0} />
      <GoldenRing radius={2} speed={-0.2} yOffset={0.3} />
      <GoldenRing radius={2.5} speed={0.15} yOffset={-0.2} />
      
      {/* Steam effect */}
      <Steam />
      
      {/* Floating spices */}
      <FloatingSpice position={[-2, 1, -1]} color="#8b5a2b" />
      <FloatingSpice position={[2.2, -0.5, -0.5]} color="#c9a227" />
      <FloatingSpice position={[-1.8, -1, 0.5]} color="#d4af37" />
      <FloatingSpice position={[1.5, 1.5, -1.5]} color="#8b5a2b" />
      <FloatingSpice position={[-2.5, 0, -2]} color="#c9a227" />
      
      {/* Sparkles for magical effect */}
      <Sparkles
        count={100}
        scale={6}
        size={2}
        speed={0.3}
        color="#c9a227"
        opacity={0.5}
      />
      
      <Environment preset="sunset" />
    </>
  )
}

export default function ChaiScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
