import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Pavilion({ progressRef }) {
  const groupRef = useRef();
  const innerRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current || !innerRef.current) return;
    const p = progressRef?.current ?? 0;
    innerRef.current.rotation.y += delta * 0.08;

    const lift = THREE.MathUtils.clamp(p * 3.0, 0, 3);
    groupRef.current.position.y = lift * 0.9;
    groupRef.current.position.z = -lift * 2.2;
    groupRef.current.rotation.x = -p * 0.25;

    const s = THREE.MathUtils.clamp(1 - Math.max(0, p - 0.28) * 3.5, 0.0001, 1);
    groupRef.current.scale.setScalar(s * 0.75);
  });

  return (
    <group ref={groupRef} position={[1.6, -0.3, 0]} scale={0.75}>
      <group ref={innerRef}>
        <mesh position={[0, -0.9, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.2, 0.15, 3.0]} />
          <meshStandardMaterial color="#EFEFEA" roughness={1} metalness={0} />
        </mesh>
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 1.2, 1.6]} />
          <meshStandardMaterial color="#EFEFEA" roughness={1} metalness={0} />
        </mesh>
        <mesh position={[0.9, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.12, 1.9]} />
          <meshStandardMaterial color="#EFEFEA" roughness={1} metalness={0} />
        </mesh>
        <mesh position={[-0.9, 0.15, 0.5]} castShadow>
          <boxGeometry args={[0.14, 1.9, 0.14]} />
          <meshStandardMaterial color="#1A1A18" roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0.3, -0.2, 0.81]}>
          <planeGeometry args={[1.6, 1.1]} />
          <meshStandardMaterial color="#DDE1DE" roughness={0.15} metalness={0.05} transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[3.6, 0.05, 2.3]} />
          <meshStandardMaterial color="#EFEFEA" roughness={1} metalness={0} />
        </mesh>
        <mesh position={[-1.4, 0.15, -0.6]} castShadow>
          <boxGeometry args={[0.1, 1.8, 0.1]} />
          <meshStandardMaterial color="#1A1A18" roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[1.4, 0.15, -0.6]} castShadow>
          <boxGeometry args={[0.1, 1.8, 0.1]} />
          <meshStandardMaterial color="#1A1A18" roughness={0.9} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}
