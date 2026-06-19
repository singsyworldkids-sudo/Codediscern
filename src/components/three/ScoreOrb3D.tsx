'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** A small rotating 3D wireframe sphere with a color that reflects a score (0-100) */
export function ScoreOrb3D({ score, className = '' }: { score: number; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const color =
      score >= 70 ? new THREE.Color('#C8FF00') : score >= 40 ? new THREE.Color('#febc2e') : new THREE.Color('#ff5f57')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100)
    camera.position.z = 3.2

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Outer wireframe shell
    const outerGeo = new THREE.IcosahedronGeometry(1.3, 1)
    const outerMat = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.4 })
    const outer = new THREE.Mesh(outerGeo, outerMat)
    scene.add(outer)

    // Inner glow sphere — scale reflects score
    const innerGeo = new THREE.IcosahedronGeometry(0.65 * (0.5 + score / 200), 2)
    const innerMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 })
    const inner = new THREE.Mesh(innerGeo, innerMat)
    scene.add(inner)

    let frameId: number
    const clock = new THREE.Clock()
    function animate() {
      const t = clock.getElapsedTime()
      outer.rotation.x = t * 0.3
      outer.rotation.y = t * 0.4
      inner.rotation.y = -t * 0.25
      const pulse = 1 + Math.sin(t * 1.5) * 0.04
      inner.scale.setScalar(pulse)
      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }
    animate()

    function onResize() {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      outerGeo.dispose()
      outerMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement)
    }
  }, [score])

  return <div ref={containerRef} className={className} />
}
