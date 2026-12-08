import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
export default function Scene({ children, camera = [0, 1, 6], sparkles = 60 }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: camera, fov: 45 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} /><directionalLight position={[3, 5, 3]} intensity={1.2} color="#8b5cf6" />
        <Environment resolution={64}><Lightformer form="rect" intensity={4} color="#4f7cff" position={[-4, 3, 3]} scale={[6, 3, 1]} /><Lightformer form="rect" intensity={3} color="#22d3ee" position={[4, 1, 2]} scale={[5, 2, 1]} /></Environment>
        <Sparkles count={sparkles} scale={[10, 5, 6]} size={2.5} speed={0.4} color="#9fe8ff" />
        {children}
      </Suspense>
    </Canvas>
  )
}
