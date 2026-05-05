import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Html, Bounds, Environment } from '@react-three/drei'

const MODEL_URL = '/new_york_townhouse__1.glb'

useGLTF.preload(MODEL_URL)

const HOTSPOTS = [
  {
    id: 'front-door',
    position: [0, 0.4, 1.6],
    category: 'Entry door',
    title: 'Heritage Front Door',
    description:
      'Solid uPVC entry door with brushed hardware, multipoint locking and a weather-sealed threshold for year-round comfort.',
  },
  {
    id: 'parlor-window',
    position: [-1.1, 1.1, 1.6],
    category: 'Bay window',
    title: 'Parlour Bay Window',
    description:
      'Triple-glazed sash window with low-e coating and traditional muntin profile — designed to keep heat in and noise out.',
  },
  {
    id: 'upper-window',
    position: [1.1, 2.4, 1.6],
    category: 'Sash window',
    title: 'Bedroom Sash Window',
    description:
      'Double-hung tilt-wash window with argon-filled IGU and custom interior trim, balancing classic looks with modern thermal performance.',
  },
]

function House() {
  const { scene } = useGLTF(MODEL_URL)
  return <primitive object={scene} />
}

function Hotspot({ hotspot, isActive, onToggle }) {
  return (
    <Html position={hotspot.position} center zIndexRange={[100, 0]}>
      <button
        type="button"
        className={`hotspot ${isActive ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          onToggle(hotspot.id)
        }}
        aria-label={hotspot.title}
      />
      {isActive && (
        <div className="popup" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="close"
            onClick={() => onToggle(null)}
            aria-label="Close"
          >
            ×
          </button>
          <h3>{hotspot.category}</h3>
          <h4>{hotspot.title}</h4>
          <p>{hotspot.description}</p>
        </div>
      )}
    </Html>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState(null)

  const handleToggle = (id) => {
    setActiveId((current) => (current === id ? null : id))
  }

  return (
    <div className="app">
      <div className="header">
        <img src="/ambiance-logo.webp" alt="Ambiance uPVC Windows" />
        <div className="header-text">
          <h1>Ambiance Townhouse</h1>
          <p>Interactive product showcase</p>
        </div>
      </div>

      <Canvas
        camera={{ position: [6, 4, 8], fov: 45 }}
        onPointerMissed={() => setActiveId(null)}
      >
        <color attach="background" args={['#f1ece3']} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 10, 7]} intensity={1.2} castShadow />
        <directionalLight position={[-5, 4, -5]} intensity={0.5} />
        <hemisphereLight args={['#ffffff', '#d6cdb8', 0.4]} />

        <Suspense
          fallback={
            <Html center>
              <div className="loader">Loading model…</div>
            </Html>
          }
        >
          <Bounds fit clip observe margin={1.2}>
            <House />
          </Bounds>
          <Environment preset="city" />
        </Suspense>

        {HOTSPOTS.map((h) => (
          <Hotspot
            key={h.id}
            hotspot={h}
            isActive={activeId === h.id}
            onToggle={handleToggle}
          />
        ))}

        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          minDistance={3}
          maxDistance={20}
        />
      </Canvas>

      <div className="help">Drag to rotate · click a marker</div>
    </div>
  )
}
