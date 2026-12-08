import { Float, Text } from '@react-three/drei'
const syms = [['{ }',[-3,1.6,-1],'#4f7cff'],['</>',[3.2,1.2,-1.5],'#22d3ee'],['=>',[-3.2,-1,-0.5],'#8b5cf6'],['PHP',[3,-1.2,-0.5],'#8b5cf6'],['[ ]',[0.2,2.6,-2],'#22d3ee']]
export default function FloatingObjects() {
  return (<>
    {syms.map(([t, p, c]) => (<Float key={t} speed={1.5} floatIntensity={1.2} position={p}><Text fontSize={0.5} color={c} outlineWidth={0.01} outlineColor={c}>{t}</Text></Float>))}
    <Float speed={2}><mesh position={[-2.2, 0.3, 1]}><octahedronGeometry args={[0.3]} /><meshStandardMaterial color="#4f7cff" metalness={1} roughness={0.2} /></mesh></Float>
    <Float speed={2.5}><mesh position={[2.3, -0.3, 1]}><torusKnotGeometry args={[0.2, 0.07, 80, 12]} /><meshStandardMaterial color="#8b5cf6" metalness={1} roughness={0.2} /></mesh></Float>
    <gridHelper args={[30, 40, '#4f7cff', '#1a2250']} position={[0, -1.4, 0]} />
  </>)
}
