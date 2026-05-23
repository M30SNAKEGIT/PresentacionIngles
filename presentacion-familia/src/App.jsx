import { Canvas, useFrame } from '@react-three/fiber'
// Cambia esto:
//import { OrbitControls, Float, Text3D, Environment, Stars } from '@react-three/drei'

// Por esto:
//import { OrbitControls, Float, Text3D, Environment, Stars, Html, useProgress } from '@react-three/drei'
// Agrega useGLTF a las importaciones de drei
import { OrbitControls, Float, Text3D, Environment, Stars, Html, useProgress, useGLTF } from '@react-three/drei'
//import { useRef, useState, Suspense } from 'react'
import { useRef, useState, useEffect, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import './App.css'


// --- Loader ---
function CanvasLoader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: '#a78bfa', // Tu color morado claro
        fontFamily: "'Space Grotesk', sans-serif"
      }}>
        <span style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚀</span>
        <p style={{ 
          fontSize: '0.85rem',
          fontWeight: 700, 
          letterSpacing: '0.15em',
          textTransform: 'uppercase'
        }}>
          Loading {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  )
}


// --- 3D Objects ---
function Laptop({ onClick, hovered, onHover }) {
  const group = useRef()
  
  // 1. Cargamos tu modelo 3D desde la carpeta public
  const { scene } = useGLTF('/laptop.glb') 

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.2
    }
  })

  // 2. Cambiamos el cursor cuando el mouse pasa por encima
  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
  }, [hovered])

  return (
    <group 
      ref={group} 
      onClick={onClick} 
      onPointerOver={() => onHover(true)} 
      onPointerOut={() => onHover(false)}
    >
      {/* 3. Renderizamos el modelo 3D real */}
      <primitive 
        object={scene} 
        scale={4} // Ajusta este número si tu modelo sale muy grande o muy chico
        position={[0, -0.5, 0]} // Ajusta para centrarlo
      />
    </group>
  )
}

// --- Componente Anime (reemplaza a la Pesa) ---
function AnimeModel({ onClick, hovered, onHover }) {
  const group = useRef()
  // Cargamos tu modelo anime.glb
  const { scene } = useGLTF('/anime.glb')

  useFrame((state) => {
    if (group.current) {
      // Le damos un pequeño movimiento de flotación suave
      group.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1
    }
  })

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
  }, [hovered])

  return (
    <group ref={group} onClick={onClick} onPointerOver={() => onHover(true)} onPointerOut={() => onHover(false)}>
      <primitive object={scene} scale={0.02} position={[0, -1, 0]} />
    </group>
  )
}

// --- Componente Casa (reemplaza a los Libros) ---
function HouseModel({ onClick, hovered, onHover }) {
  const group = useRef()
  // Cargamos el modelo de la casa
  const { scene } = useGLTF('/house.glb')

  useFrame((state) => {
    if (group.current) {
      // Hacemos que la casa rote lentamente
      group.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
  }, [hovered])

  return (
    <group ref={group} onClick={onClick} onPointerOver={() => onHover(true)} onPointerOut={() => onHover(false)}>
      <primitive object={scene} scale={0.7} position={[0, -1, 0]} />
    </group>
  )
}

function Dumbbell({ onClick, hovered, onHover }) {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.6) * 0.15
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1
    }
  })
  const plateColor = hovered ? "#f472b6" : "#db2777"
  const barColor = hovered ? "#fda4af" : "#9f1239"
  return (
    <group ref={group} onClick={onClick} onPointerOver={() => onHover(true)} onPointerOut={() => onHover(false)}>
      <mesh>
        <cylinderGeometry args={[0.08, 0.08, 2.2, 12]} />
        <meshStandardMaterial color={barColor} metalness={0.9} roughness={0.1} />
      </mesh>
      {[-0.85, -0.65, 0.65, 0.85].map((x, i) => (
        <mesh key={i} position={[0, x, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[i % 2 === 0 ? 0.38 : 0.42, i % 2 === 0 ? 0.38 : 0.42, 0.18, 16]} />
          <meshStandardMaterial color={plateColor} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function BookStack({ onClick, hovered, onHover }) {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })
  const colors = hovered
    ? ["#34d399", "#a3e635", "#38bdf8"]
    : ["#059669", "#65a30d", "#0284c7"]
  return (
    <group ref={group} onClick={onClick} onPointerOver={() => onHover(true)} onPointerOut={() => onHover(false)}>
      {colors.map((color, i) => (
        <mesh key={i} position={[0, i * 0.22 - 0.22, 0]} castShadow>
          <boxGeometry args={[1.4, 0.2, 1.0]} />
          <meshStandardMaterial color={color} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

// --- Scene ---
function Scene({ activeSection, setActiveSection }) {
  const [hov1, setHov1] = useState(false)
  const [hov2, setHov2] = useState(false)
  const [hov3, setHov3] = useState(false)

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      <pointLight position={[-5, 3, -5]} intensity={0.8} color="#a78bfa" />
      <pointLight position={[5, -2, 5]} intensity={0.5} color="#f472b6" />
      <Stars radius={80} depth={50} count={3000} factor={4} fade speed={1} />
      <Environment preset="night" />

      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
        <group position={[-3.5, 0, 0]}>
          <Laptop onClick={() => setActiveSection('about')} hovered={hov1} onHover={setHov1} />
        </group>
      </Float>

      {/* Aquí insertamos tu modelo de Anime al centro */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
        <group position={[0, 0, 0]}>
          <AnimeModel onClick={() => setActiveSection('hobbies')} hovered={hov2} onHover={setHov2} />
        </group>
      </Float>

      {/* Aquí insertamos la Casa a la derecha */}
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <group position={[3.5, 0, 0]}>
          <HouseModel onClick={() => setActiveSection('family')} hovered={hov3} onHover={setHov3} />
        </group>
      </Float>

      <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 3} autoRotate={!activeSection} autoRotateSpeed={0.4} />
    </>
  )
}

// --- Content Panels ---
const sections = {
  about: {
    title: "About Me",
    emoji: "💻",
    color: "#7c3aed",
    content: [
      { label: "Name", value: "Hi! My name is Guillermo." },
      { label: "Age", value: "I am 19 years old." },
      { label: "From", value: "I am from Ixhuatlancillo, Veracruz, Mexico." },
      { label: "Student", value: "I am a student. I study Engineering Sistems." },
      { label: "I like", value: "I like anime and technology very much." },
    ]
  },
  hobbies: {
    title: "My Hobbies",
    emoji: "🏋️",
    color: "#db2777",
    content: [
      { label: "Sport", value: "I like to go to the gym. I exercise 4 or 6 times a week." },
      { label: "Tech", value: "I enjoy programming. I spend time learning new things." },
      { label: "Music", value: "I listen to music every day. My favorite genre is rock lighter." },
      { label: "Games", value: "I play video games on weekends." },
      { label: "Food", value: "I love Mexican food. My favorite dish is mole." },
    ]
  },
  family: {
    title: "My Family",
    emoji: "📚",
    color: "#059669",
    content: [
      { label: "Parents", value: "I have a mother and a father. They are very kind." },
      { label: "Siblings", value: "I have 1 brother." },
      { label: "Home", value: "We live in Ixhuatlancillo, Veracruz." },
      { label: "Pets", value: "We have a dog a cat and a rabbit at home." },
      { label: "Weekends", value: "On weekends, we eat together as a family." },
    ]
  }
}

function InfoPanel({ section, onClose }) {
  const data = sections[section]
  if (!data) return null
  return (
    <AnimatePresence>
      <motion.div
        className="info-panel"
        style={{ '--panel-color': data.color }}
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        <button className="close-btn" onClick={onClose}>✕</button>
        <div className="panel-header">
          <span className="panel-emoji">{data.emoji}</span>
          <h2>{data.title}</h2>
        </div>
        <div className="panel-items">
          {data.content.map((item, i) => (
            <motion.div
              key={i}
              className="panel-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="item-label">{item.label}</span>
              <span className="item-value">{item.value}</span>
            </motion.div>
          ))}
        </div>
        <p className="panel-hint">✏️ Edit <code>App.jsx</code> to add your real info!</p>
      </motion.div>
    </AnimatePresence>
  )
}

// --- Main App ---
export default function App() {
  const [activeSection, setActiveSection] = useState(null)

  return (
    <div className="app">
      {/* Header */}
      <motion.header
        className="header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="header-badge">English A1</div>
        <h1 className="title">My <span className="title-accent">World</span></h1>
        <p className="subtitle">Click an object to learn about me</p>
      </motion.header>

      {/* Object Labels */}
      <div className="obj-labels">
        <motion.div className="obj-label label-left" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>
          <span>💻</span> About Me
        </motion.div>
        <motion.div className="obj-label label-center" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}}>
          <span>🏋️</span> Hobbies
        </motion.div>
        <motion.div className="obj-label label-right" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4}}>
          <span>📚</span> Family
        </motion.div>
      </div>

      {/* Canvas */}
      <div className="canvas-wrap">
        <Canvas
          shadows
          camera={{ position: [0, 1, 8], fov: 45 }}
          gl={{ antialias: true }}
        >
          {/* Antes estaba así: <Suspense fallback={null}> */}
          <Suspense fallback={<CanvasLoader />}>
            <Scene activeSection={activeSection} setActiveSection={setActiveSection} />
          </Suspense>
        </Canvas>
      </div>

      {/* Info Panel */}
      {activeSection && (
        <InfoPanel section={activeSection} onClose={() => setActiveSection(null)} />
      )}

      {/* Footer hint */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        🖱️ Drag to rotate • Click objects to explore
      </motion.footer>
    </div>
  )
}
