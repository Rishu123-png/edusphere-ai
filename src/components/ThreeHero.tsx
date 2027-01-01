import { useEffect, useRef } from 'react'

/**
 * ThreeHero — a lightweight Three.js particle orb layered over the landing
 * hero video. Dynamically imports `three` so the chunk only loads on the
 * home page. Pauses off-screen / when the tab is hidden, caps pixel ratio
 * (lower on touch devices), and renders nothing for reduced-motion users.
 * Colors follow the 60-30-10 rule: the orb is the 10% violet/fuchsia accent
 * over the dark dominant base.
 */
export default function ThreeHero({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let disposed = false
    let cleanup: (() => void) | undefined

    import('three').then((THREE) => {
      if (disposed || !mountRef.current) return
      const host = mountRef.current
      const coarse = window.matchMedia('(pointer: coarse)').matches

      const renderer = new THREE.WebGLRenderer({
        antialias: !coarse,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75))
      renderer.setSize(host.clientWidth, host.clientHeight)
      renderer.domElement.style.display = 'block'
      host.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(55, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 100)
      camera.position.z = 7

      // Fibonacci-sphere particle orb + sparse outer starfield (10% accent)
      const COUNT = coarse ? 900 : 1700
      const positions = new Float32Array(COUNT * 3)
      const colors = new Float32Array(COUNT * 3)
      const palette = ['#818cf8', '#c084fc', '#e879f9', '#818cf8', '#ffffff'].map((c) => new THREE.Color(c))
      const golden = Math.PI * (3 - Math.sqrt(5))
      for (let i = 0; i < COUNT; i++) {
        const onShell = i < COUNT * 0.72
        const r = onShell ? 2.1 + (Math.random() - 0.5) * 0.28 : 3.1 + Math.random() * 3.6
        const y = 1 - (i / Math.max(1, COUNT - 1)) * 2
        const rad = Math.sqrt(Math.max(0, 1 - y * y))
        const theta = golden * i
        positions[i * 3] = Math.cos(theta) * rad * r
        positions[i * 3 + 1] = y * r
        positions[i * 3 + 2] = Math.sin(theta) * rad * r
        const c = palette[Math.floor(Math.random() * palette.length)]
        colors[i * 3] = c.r
        colors[i * 3 + 1] = c.g
        colors[i * 3 + 2] = c.b
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const mat = new THREE.PointsMaterial({
        size: coarse ? 0.045 : 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
      const points = new THREE.Points(geo, mat)
      scene.add(points)

      const wireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.4, 1))
      const wireMat = new THREE.LineBasicMaterial({ color: 0x8b7cf6, transparent: true, opacity: 0.16 })
      const wire = new THREE.LineSegments(wireGeo, wireMat)
      scene.add(wire)

      // Pointer parallax (lerped, passive)
      let tx = 0
      let ty = 0
      let mx = 0
      let my = 0
      const onPointer = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2
        ty = (e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener('pointermove', onPointer, { passive: true })

      let raf = 0
      let running = true
      let tAcc = 0
      let last = performance.now()
      const tick = () => {
        raf = requestAnimationFrame(tick)
        const now = performance.now()
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        if (!running || document.hidden) return
        tAcc += dt
        const t = tAcc
        mx += (tx - mx) * 0.045
        my += (ty - my) * 0.045
        points.rotation.y = t * 0.06 + mx * 0.35
        points.rotation.x = my * 0.22 + Math.sin(t * 0.2) * 0.04
        points.position.y = Math.sin(t * 0.4) * 0.08
        wire.rotation.y = -t * 0.045 + mx * 0.25
        wire.rotation.x = my * 0.18
        renderer.render(scene, camera)
      }
      tick()

      const io = new IntersectionObserver(
        ([entry]) => {
          running = entry.isIntersecting
          last = performance.now()
        },
        { threshold: 0.02 },
      )
      io.observe(host)

      const ro = new ResizeObserver(() => {
        const w = host.clientWidth
        const h = host.clientHeight
        if (!w || !h) return
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      })
      ro.observe(host)

      cleanup = () => {
        cancelAnimationFrame(raf)
        io.disconnect()
        ro.disconnect()
        window.removeEventListener('pointermove', onPointer)
        geo.dispose()
        mat.dispose()
        wireGeo.dispose()
        wireMat.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    })

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  return <div ref={mountRef} className={className} aria-hidden="true" />
}
