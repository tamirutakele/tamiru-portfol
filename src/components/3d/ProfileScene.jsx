import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Scene from './Scene.jsx'
function Rings() {
  const a = useRef(), b = useRef()
  useFrame((_, d) => { a.current.rotation.x += d * 0.4; a.current.rotation.y += d * 0.3; b.current.rotation.y -= d * 0.5; b.current.rotation.z += d * 0.2 })
  return (<>
    <mesh ref={a}><torusGeometry args={[2.1, 0.02, 16, 120]} /><meshStandardMaterial color="#4f7cff" emissive="#4f7cff" emissiveIntensity={2} /></mesh>
    <mesh ref={b}><torusGeometry args={[2.4, 0.015, 16, 120]} /><meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={2} /></mesh>
  </>)
}
// Transparent canvas sits behind/around the photo: 3D frame + particles, face stays unobstructed.
export default function ProfileScene() { return <Scene camera={[0, 0, 6]} sparkles={40}><Rings /></Scene> }
