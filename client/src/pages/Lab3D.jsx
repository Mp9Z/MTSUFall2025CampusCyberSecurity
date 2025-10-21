// client/src/pages/Lab3D.jsx
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Bounds, useGLTF, Html, Environment, Loader, Center } from '@react-three/drei'

/** Simple wrapper to load a GLB by URL */
function DormModel({ url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  // If you used DRACO compression when exporting from Blender,
  // also host the decoder files and uncomment the next line:
  // useGLTF.setDecoderPath('/draco/')  // put draco/ folder in public
  const { scene } = useGLTF(url)
  return (
    <group scale={scale} position={position} rotation={rotation}>
      {/* Center will recenter the model around origin for easier framing */}
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  )
}
// Optional: Preload so it’s cached before navigating to the page
useGLTF.preload('/models/dorm3.glb')

export default function Lab3D() {
  return (
    <div style={{ height: '70vh', borderRadius: 12, overflow: 'hidden' }}>
      <Canvas camera={{ position: [3, 2, 4], fov: 50 }}>
        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* Keep camera framing sane as the model loads/changes */}
        <Bounds fit clip observe margin={1.2}>
          <Suspense fallback={<Html center>Loading 3D model…</Html>}>
            <DormModel url="/models/dorm3.glb" scale={2} />
          </Suspense>
        </Bounds>

        <OrbitControls enableDamping makeDefault />
        {/* Soft IBL lighting; remove if you prefer manual lights only */}
        <Environment preset="city" />
      </Canvas>

      <p style={{ marginTop: 12 }}>
        3D playground — now loading <code>dorm.glb</code>. Replace the file in <code>client/public/models</code> to iterate.
      </p>

      {/* Nice full-screen loader bar while assets stream */}
      <Loader />
    </div>
  )
}
