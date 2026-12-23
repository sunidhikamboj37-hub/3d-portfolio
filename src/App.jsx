import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  Float,
  Html,
  Stars,
  ContactShadows
} from '@react-three/drei'
import * as THREE from 'three'
import { PHOTO_SOURCES, PORTFOLIO_DATA } from './portfolioData'
import './App.css'

const PILL_STYLE = {
  padding: '0.45rem 0.9rem',
  borderRadius: 999,
  border: '1px solid rgba(255,255,255,0.3)',
  background: 'rgba(255,255,255,0.16)',
  color: '#fff',
  fontSize: 12.5,
  fontWeight: 600,
  cursor: 'pointer',
  backdropFilter: 'blur(8px)'
}

function ProfileAvatar({ size = 64, style = {} }) {
  const [srcIndex, setSrcIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  const handleError = () => {
    if (srcIndex + 1 < PHOTO_SOURCES.length) {
      setSrcIndex((prev) => prev + 1)
    } else {
      setFailed(true)
    }
  }

  if (failed) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #4c94db, #4ec496)',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 700,
          color: '#fff',
          fontSize: size * 0.36,
          flexShrink: 0,
          ...style
        }}
      >
        SK
      </div>
    )
  }

  return (
    <img
      src={PHOTO_SOURCES[srcIndex]}
      alt="Sunidhi Kamboj"
      onError={handleError}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover',
        objectPosition: 'center top',
        border: '2px solid #73d2ff',
        flexShrink: 0,
        ...style
      }}
    />
  )
}

function PineTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.7, 7]} />
        <meshStandardMaterial color="#6e4730" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.95, 0]} castShadow>
        <coneGeometry args={[0.52, 1.1, 7]} />
        <meshStandardMaterial color="#1f9d68" flatShading />
      </mesh>
      <mesh position={[0, 1.48, 0]} castShadow>
        <coneGeometry args={[0.36, 0.85, 7]} />
        <meshStandardMaterial color="#38d38a" flatShading />
      </mesh>
    </group>
  )
}

function RoundTree({ position, scale = 1, color = '#45c96e' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 0.65, 6]} />
        <meshStandardMaterial color="#7b5239" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color={color} flatShading />
      </mesh>
    </group>
  )
}

function Cloud({ position, scale = 1 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.x =
        position[0] + Math.sin(clock.elapsedTime * 0.25 + position[2]) * 0.6
    }
  })

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.6, 10, 10]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.55, -0.1, 0]}>
        <sphereGeometry args={[0.45, 10, 10]} />
        <meshStandardMaterial color="#f0f7ff" roughness={0.9} transparent opacity={0.9} />
      </mesh>
      <mesh position={[-0.52, -0.12, 0.08]}>
        <sphereGeometry args={[0.42, 10, 10]} />
        <meshStandardMaterial color="#f0f7ff" roughness={0.9} transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

function Waterfall({ nightMode }) {
  const streamRef = useRef()
  useFrame(({ clock }) => {
    if (streamRef.current) {
      streamRef.current.position.y = -0.85 + Math.sin(clock.elapsedTime * 3.5) * 0.06
    }
  })

  return (
    <group position={[0.4, 0, 3.65]}>
      <mesh position={[0, 0.36, -0.45]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.05, 1.4]} />
        <meshStandardMaterial
          color={nightMode ? '#2ca8ff' : '#4fd1ff'}
          emissive="#1e90ff"
          emissiveIntensity={nightMode ? 0.55 : 0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh ref={streamRef} position={[0, -0.85, 0.25]}>
        <boxGeometry args={[0.92, 2.35, 0.16]} />
        <meshStandardMaterial
          color={nightMode ? '#3bc4ff' : '#6ce0ff'}
          emissive="#2aa8ff"
          emissiveIntensity={nightMode ? 0.65 : 0.25}
          transparent
          opacity={0.82}
        />
      </mesh>
    </group>
  )
}

function Building({
  position,
  title,
  color,
  roofColor = '#b85c43',
  height = 1.2,
  labelOffset = 1.15,
  isSelected,
  nightMode,
  onSelect
}) {
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const targetScale = isSelected ? 1.14 : hovered ? 1.07 : 1
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(1, delta * 8)
    )
  })

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(title)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.15, height, 1.05]} />
        <meshStandardMaterial
          color={color}
          roughness={0.55}
          emissive={isSelected || hovered ? color : '#000000'}
          emissiveIntensity={isSelected ? 0.28 : hovered ? 0.16 : 0}
        />
      </mesh>
      <mesh position={[0, height + 0.36, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.98, 0.78, 4]} />
        <meshStandardMaterial color={roofColor} flatShading roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.38, 0.54]}>
        <boxGeometry args={[0.28, 0.58, 0.06]} />
        <meshStandardMaterial color="#3c2618" />
      </mesh>
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, height * 0.65, 0.54]}>
          <boxGeometry args={[0.24, 0.24, 0.05]} />
          <meshStandardMaterial
            color="#ffe599"
            emissive="#ffae2b"
            emissiveIntensity={nightMode ? 1.8 : isSelected || hovered ? 1.2 : 0.7}
          />
        </mesh>
      ))}
      <Html position={[0, height + labelOffset, 0]} center distanceFactor={11}>
        <button
          className={`island-label ${isSelected ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            onSelect(title)
          }}
        >
          {title}
        </button>
      </Html>
    </group>
  )
}

function CameraRig({ focusTarget, controlsRef }) {
  const { camera } = useThree()
  const desiredPos = useRef(new THREE.Vector3(9.8, 6.6, 12.2))
  const desiredLook = useRef(new THREE.Vector3(0, 0.6, 0))

  useEffect(() => {
    if (!focusTarget) {
      desiredPos.current.set(9.8, 6.6, 12.2)
      desiredLook.current.set(0, 0.6, 0)
      return
    }
    const [x, y, z] = focusTarget
    desiredLook.current.set(x, y + 0.85, z)
    desiredPos.current.set(x * 1.35 + 4.8, y + 4.2, z * 1.35 + 5.8)
  }, [focusTarget])

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 3.5)
    camera.position.lerp(desiredPos.current, t)
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredLook.current, t)
      controlsRef.current.update()
    }
  })

  return null
}

function Island({ active, nightMode, onSelect }) {
  const destinations = [
    {
      title: 'About Me',
      position: [0, 1.35, -0.15],
      color: '#d99a6c',
      roofColor: '#7d3e34',
      height: 1.35,
      labelOffset: 1.25
    },
    {
      title: 'My Skills',
      position: [-2.95, 0.35, -1.35],
      color: '#69b8f5',
      roofColor: '#365f91',
      height: 1.25,
      labelOffset: 1.15
    },
    {
      title: 'Projects',
      position: [3.05, 0.35, -0.9],
      color: '#f2c166',
      roofColor: '#a65a33',
      height: 1.4,
      labelOffset: 1.15
    },
    {
      title: 'Experience',
      position: [-2.6, 0.35, 2.05],
      color: '#7da2d9',
      roofColor: '#354f7a',
      height: 1.1,
      labelOffset: 1.1
    },
    {
      title: 'Education',
      position: [2.7, 0.35, 1.95],
      color: '#91d1b2',
      roofColor: '#3d705c',
      height: 1.15,
      labelOffset: 1.1
    }
  ]

  return (
    <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.35}>
      <group>
        <mesh position={[0, -2.05, 0]} rotation={[Math.PI, 0, 0]} castShadow receiveShadow>
          <coneGeometry args={[4.95, 4.2, 10]} />
          <meshStandardMaterial color="#7d7268" roughness={0.95} flatShading />
        </mesh>
        <mesh position={[0, -3.5, 0]} rotation={[Math.PI, 0.4, 0]} castShadow>
          <coneGeometry args={[2.3, 2.6, 8]} />
          <meshStandardMaterial color="#5c534c" roughness={0.95} flatShading />
        </mesh>

        <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[4.9, 5.15, 0.65, 20]} />
          <meshStandardMaterial color="#59c96f" roughness={0.85} flatShading />
        </mesh>

        <mesh position={[0, 0.85, -0.15]} castShadow receiveShadow>
          <cylinderGeometry args={[2.0, 2.35, 0.95, 12]} />
          <meshStandardMaterial color="#cfd6dc" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0, 1.33, -0.15]} receiveShadow>
          <cylinderGeometry args={[2.08, 2.02, 0.14, 12]} />
          <meshStandardMaterial color="#7ce374" roughness={0.8} flatShading />
        </mesh>

        <Waterfall nightMode={nightMode} />

        {destinations.map((item) => (
          <Building
            key={item.title}
            {...item}
            isSelected={active === item.title}
            nightMode={nightMode}
            onSelect={onSelect}
          />
        ))}

        <PineTree position={[-4.0, 0.35, -0.2]} scale={0.95} />
        <PineTree position={[4.1, 0.35, 0.4]} scale={1.0} />
        <PineTree position={[-1.4, 0.35, -3.2]} scale={0.9} />
        <RoundTree position={[1.45, 0.35, -3.0]} color="#4ad167" scale={1.05} />
        <RoundTree position={[3.8, 0.35, -2.0]} color="#f5a638" scale={0.95} />
        <RoundTree position={[-3.7, 0.35, 1.0]} color="#68d656" scale={0.85} />
        <RoundTree position={[1.45, 0.35, 3.05]} color="#42ba6a" scale={0.85} />
        <RoundTree position={[-1.15, 0.35, 3.1]} color="#5fd45b" scale={0.9} />

        <Cloud position={[-5.2, 4.4, -2.6]} scale={0.9} />
        <Cloud position={[4.8, 4.7, -1.8]} scale={0.8} />
        <Cloud position={[0.4, 5.2, -4.5]} scale={1.05} />
      </group>
    </Float>
  )
}

function App() {
  const [active, setActive] = useState('')
  const [focusTarget, setFocusTarget] = useState(null)
  const [skillTab, setSkillTab] = useState('Languages & Web')
  const [autoRotate, setAutoRotate] = useState(true)
  const [nightMode, setNightMode] = useState(false)
  const controlsRef = useRef()

  const positionsMap = {
    'About Me': [0, 1.35, -0.15],
    'My Skills': [-2.95, 0.35, -1.35],
    Projects: [3.05, 0.35, -0.9],
    Experience: [-2.6, 0.35, 2.05],
    Education: [2.7, 0.35, 1.95]
  }

  const handleSelect = (title) => {
    setActive(title)
    setFocusTarget(positionsMap[title] || null)
    setAutoRotate(false)
  }

  const handleResetView = () => {
    setActive('')
    setFocusTarget(null)
    setAutoRotate(true)
  }

  const data = active ? PORTFOLIO_DATA[active] : null

  return (
    <main
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: nightMode
          ? 'linear-gradient(180deg, #071326 0%, #102a49 100%)'
          : 'linear-gradient(180deg, #1b9cf0 0%, #7ad7ff 100%)',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 1.5rem'
        }}
      >
        <h2 style={{ margin: 0, color: '#fff', letterSpacing: '-0.5px' }}>
          SK<span style={{ color: '#ffe566' }}>.</span>
        </h2>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            style={PILL_STYLE}
          >
            {autoRotate ? 'Pause Loop' : 'Play Loop'}
          </button>
          <button
            type="button"
            onClick={() => setNightMode((prev) => !prev)}
            style={PILL_STYLE}
          >
            {nightMode ? 'Day Mode' : 'Night Mode'}
          </button>
          <button type="button" onClick={handleResetView} style={PILL_STYLE}>
            Reset View
          </button>
        </div>
      </nav>

      <section
        style={{
          position: 'fixed',
          left: '1.5rem',
          bottom: '1.5rem',
          zIndex: 20,
          maxWidth: 340,
          padding: '1.1rem 1.25rem',
          borderRadius: 18,
          background: nightMode ? 'rgba(9, 25, 44, 0.72)' : 'rgba(13, 62, 117, 0.55)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.28)',
          color: '#fff'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.65rem' }}>
          <ProfileAvatar size={62} />
          <div>
            <p style={{ margin: 0, fontSize: 11, letterSpacing: 1.5, opacity: 0.85 }}>
              3D PORTFOLIO ISLAND
            </p>
            <h1 style={{ margin: 0, fontSize: 22, lineHeight: 1.15 }}>
              Sunidhi Kamboj
            </h1>
          </div>
        </div>
        <p style={{ margin: '0 0 0.8rem', fontSize: 13.5, opacity: 0.92 }}>
          B.Tech CSE student building FastAPI backends, AI voice agents, and interactive web apps.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => handleSelect('About Me')}
            style={{
              ...PILL_STYLE,
              background: '#ffe866',
              color: '#10243d',
              border: 'none'
            }}
          >
            About Me
          </button>
          <button
            type="button"
            onClick={() => handleSelect('Projects')}
            style={PILL_STYLE}
          >
            Explore Projects
          </button>
        </div>
      </section>

      <Canvas shadows camera={{ position: [9.8, 6.6, 12.2], fov: 40 }}>
        <ambientLight intensity={nightMode ? 0.55 : 0.95} />
        <hemisphereLight
          args={nightMode ? ['#6fa8ff', '#162436', 0.6] : ['#e0f5ff', '#3a7a4f', 0.9]}
        />
        <directionalLight
          position={[8, 14, 7]}
          intensity={nightMode ? 1.3 : 2.3}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        {nightMode && <Stars radius={70} depth={40} count={1800} factor={3} fade />}
        <Island active={active} nightMode={nightMode} onSelect={handleSelect} />
        <ContactShadows
          position={[0, -5.2, 0]}
          opacity={nightMode ? 0.35 : 0.25}
          scale={18}
          blur={2.5}
        />
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={0.6}
          minDistance={6.5}
          maxDistance={22}
          maxPolarAngle={Math.PI * 0.62}
        />
        <CameraRig focusTarget={focusTarget} controlsRef={controlsRef} />
      </Canvas>

      {active && data && (
        <div
          style={{
            position: 'fixed',
            right: '1.5rem',
            top: '5rem',
            zIndex: 30,
            width: 340,
            maxHeight: '78vh',
            overflowY: 'auto',
            padding: '1.25rem',
            borderRadius: 18,
            background: 'rgba(10, 26, 46, 0.88)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(115, 210, 255, 0.45)',
            color: '#fff'
          }}
        >
          <button
            type="button"
            onClick={handleResetView}
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: 22,
              cursor: 'pointer'
            }}
          >
            ×
          </button>
          <h2 style={{ marginTop: 0, color: '#73d2ff' }}>{active}</h2>

          {active === 'About Me' && (
            <div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                <ProfileAvatar size={56} />
                <p style={{ margin: 0, fontSize: 13.5 }}>{data.summary}</p>
              </div>
              <ul style={{ paddingLeft: '1.1rem', fontSize: 13 }}>
                {data.highlights.map((item) => (
                  <li key={item} style={{ marginBottom: 4 }}>{item}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                {data.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#ffe866', fontWeight: 600, fontSize: 13 }}
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            </div>
          )}

          {active === 'My Skills' && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {Object.keys(data.categories).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSkillTab(tab)}
                    style={{
                      ...PILL_STYLE,
                      background: skillTab === tab ? '#73d2ff' : 'rgba(255,255,255,0.12)',
                      color: skillTab === tab ? '#0b1e33' : '#fff',
                      fontSize: 11.5
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6 }}>
                {data.categories[skillTab].join(' · ')}
              </p>
            </div>
          )}

          {active === 'Projects' && (
            <div>
              {data.items.map((proj) => (
                <div key={proj.name} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ margin: '0 0 0.25rem', fontSize: 15 }}>{proj.name}</h3>
                  <p style={{ margin: '0 0 0.35rem', fontSize: 12, color: '#9ce8ff' }}>
                    {proj.stack.join(' · ')}
                  </p>
                  <ul style={{ paddingLeft: '1.1rem', fontSize: 12.5, margin: '0 0 0.4rem' }}>
                    {proj.details.map((d) => (
                      <li key={d} style={{ marginBottom: 4 }}>{d}</li>
                    ))}
                  </ul>
                  <a
                    href={proj.repo}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#ffe866', fontWeight: 600, fontSize: 12.5 }}
                  >
                    View on GitHub →
                  </a>
                </div>
              ))}
            </div>
          )}

          {active === 'Experience' && (
            <div>
              {data.items.map((exp) => (
                <div key={exp.role} style={{ marginBottom: '0.9rem' }}>
                  <h3 style={{ margin: '0 0 0.25rem', fontSize: 15 }}>
                    {exp.role} — {exp.org}
                  </h3>
                  <ul style={{ paddingLeft: '1.1rem', fontSize: 13 }}>
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {active === 'Education' && (
            <div>
              {data.items.map((ed) => (
                <div key={ed.degree} style={{ marginBottom: '0.75rem' }}>
                  <h3 style={{ margin: '0 0 0.2rem', fontSize: 15 }}>{ed.degree}</h3>
                  <p style={{ margin: 0, fontSize: 13 }}>{ed.org} ({ed.meta})</p>
                </div>
              ))}
              <h4 style={{ margin: '0.8rem 0 0.3rem', color: '#9ce8ff' }}>Certifications</h4>
              <ul style={{ paddingLeft: '1.1rem', fontSize: 13 }}>
                {data.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </main>
  )
}

export default App
