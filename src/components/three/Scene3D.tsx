'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function Scene3D({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 7
    camera.position.y = 0.5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const limeColor = new THREE.Color('#C8FF00')
    const dimLime = new THREE.Color('#3a4a00')

    // ── Central wireframe icosahedron (the "shield core") ──
    const icoGeo = new THREE.IcosahedronGeometry(2.2, 1)
    const icoMat = new THREE.MeshBasicMaterial({
      color: limeColor,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const ico = new THREE.Mesh(icoGeo, icoMat)
    scene.add(ico)

    // Inner solid faint core
    const coreGeo = new THREE.IcosahedronGeometry(1.4, 0)
    const coreMat = new THREE.MeshBasicMaterial({
      color: limeColor,
      transparent: true,
      opacity: 0.04,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    scene.add(core)

    // Outer ring (torus)
    const ringGeo = new THREE.TorusGeometry(3.2, 0.012, 16, 100)
    const ringMat = new THREE.MeshBasicMaterial({ color: limeColor, transparent: true, opacity: 0.25 })
    const ring1 = new THREE.Mesh(ringGeo, ringMat)
    ring1.rotation.x = Math.PI / 2.3
    scene.add(ring1)

    const ring2 = new THREE.Mesh(ringGeo.clone(), ringMat.clone())
    ring2.rotation.x = Math.PI / 1.6
    ring2.rotation.y = Math.PI / 3
    ;(ring2.material as THREE.MeshBasicMaterial).opacity = 0.12
    scene.add(ring2)

    // ── Particle field ──
    const particleCount = 300
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const radius = 4 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: dimLime,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Lighting (for solid core)
    const ambient = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambient)

    // ── Mouse parallax ──
    let mouseX = 0
    let mouseY = 0
    function onMouseMove(e: MouseEvent) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Resize handling ──
    function onResize() {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    // ── Animation loop ──
    let frameId: number
    const clock = new THREE.Clock()
    function animate() {
      const t = clock.getElapsedTime()

      ico.rotation.x = t * 0.08
      ico.rotation.y = t * 0.12
      core.rotation.x = -t * 0.05
      core.rotation.y = t * 0.07

      ring1.rotation.z = t * 0.05
      ring2.rotation.z = -t * 0.04

      particles.rotation.y = t * 0.02

      // Subtle parallax
      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.02
      camera.position.y += (0.5 - mouseY * 0.4 - camera.position.y) * 0.02
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      icoGeo.dispose()
      icoMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className={className} />
}
