import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
export default function TechnologySphere(props) {
  const a = useRef(), b = useRef()
  useFrame((_, d) => { a.current.rotation.y += d * 0.3; a.current.rotation.x += d * 0.1; b.current.rotation.z += d * 0.5 })
  return (
    <group {...props}>
      <mesh ref={a}><icosahedronGeometry args={[0.8, 2]} /><meshStandardMaterial color="#22d3ee" wireframe emissive="#22d3ee" emissiveIntensity={0.8} transparent opacity={0.7} /></mesh>
      <mesh><sphereGeometry args={[0.5, 32, 32]} /><meshPhysicalMaterial color="#8b5cf6" transmission={0.9} thickness={0.6} roughness={0.05} ior={1.4} /></mesh>
      <mesh ref={b} rotation={[1.2, 0, 0]}><torusGeometry args={[1.1, 0.012, 8, 100]} /><meshBasicMaterial color="#4f7cff" /></mesh>
    </group>
  )
}
