import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useRef } from 'react'

function SpinningBox(props) {
  const ref = useRef()
  // simple animation
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.rotation.x = t * 0.6
    ref.current.rotation.y = t * 0.8
  })
  return (
    
    <mesh ref={ref} {...props}>
        
      <boxGeometry args={[1,1,1]} />
      <meshStandardMaterial />
    </mesh>
  )
}

import { useFrame } from '@react-three/fiber'

export default function Lab3D() {
  return (
    
    <div style={{ height: '70vh', borderRadius: 12, overflow: 'hidden' }}>
      <Canvas camera={{ position: [2.5, 2.5, 2.5] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <SpinningBox position={[0, 0.5, 0]} />
        <OrbitControls enableDamping />
      </Canvas>
      <p style={{ marginTop: 12 }}>
        This is the 3D playground page. Replace the box with your dorm room model from Blender later.
      </p>
    </div>
  )
}