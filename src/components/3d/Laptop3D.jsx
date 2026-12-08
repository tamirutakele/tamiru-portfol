import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
export default function Laptop3D(props) {
  const g = useRef()
  useFrame(({ pointer }) => { if (g.current) { g.current.rotation.y += (pointer.x * 0.5 - g.current.rotation.y) * 0.05; g.current.rotation.x += (-pointer.y * 0.15 - g.current.rotation.x) * 0.05 } })
  const alu = { color: '#2a2f45', metalness: 1, roughness: 0.25 }
  return (
    <group ref={g} {...props}>
      <RoundedBox args={[2.6, 0.12, 1.7]} radius={0.05} position={[0, 0, 0]}><meshStandardMaterial {...alu} /></RoundedBox>
      <mesh position={[0, 0.07, 0.25]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.2, 0.8]} /><meshStandardMaterial color="#10142a" metalness={0.6} roughness={0.5} /></mesh>
      <group position={[0, 0.06, -0.85]} rotation={[-0.28, 0, 0]}>
        <RoundedBox args={[2.6, 1.7, 0.08]} radius={0.05} position={[0, 0.85, 0]}><meshStandardMaterial {...alu} /></RoundedBox>
        <mesh position={[0, 0.85, 0.045]}><planeGeometry args={[2.4, 1.52]} /><meshStandardMaterial color="#071030" emissive="#2a5bff" emissiveIntensity={0.9} /></mesh>
        <Text position={[0, 0.85, 0.06]} fontSize={0.3} color="#9fe8ff" anchorX="center">{'</> code'}</Text>
      </group>
      <pointLight position={[0, 1.2, 0.6]} intensity={2} color="#4f7cff" distance={5} />
    </group>
  )
}
