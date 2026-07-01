import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function AbstractComposition({ progressRef }) {
  const groupRef = useRef();
  const arch1 = useRef();
  const arch2 = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const p = progressRef?.current ?? 0;
    const localP = THREE.MathUtils.clamp((p - 0.62) / 0.20, 0, 1);
    groupRef.current.position.y = -3 + localP * 3;
    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.scale.setScalar(localP < 0.02 ? 0.0001 : 1);

    if (arch1.current) arch1.current.rotation.z += delta * 0.08;
    if (arch2.current) arch2.current.rotation.z -= delta * 0.05;
  });

  const stairs = [];
  for (let i = 0; i < 6; i++) {
    const c = i % 2 === 0 ? "#EFEAE0" : "#3A3733";
    stairs.push(
      <mesh key={i} position={[i * 0.28 - 0.7, i * 0.18 - 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.4, 0.18, 0.9]} />
        <meshStandardMaterial color={c} roughness={0.9} metalness={0.02} />
      </mesh>
    );
  }

  return (
    <group ref={groupRef} position={[0.4, -3, 0]}>
      {/* Ivory arch */}
      <mesh ref={arch1} position={[-1.2, 0.6, -0.3]} castShadow>
        <torusGeometry args={[0.6, 0.08, 24, 64, Math.PI]} />
        <meshStandardMaterial color="#EFEAE0" roughness={0.85} metalness={0.02} />
      </mesh>
      {/* Bronze arch */}
      <mesh ref={arch2} position={[1.1, 0.9, 0.2]} rotation={[0, 0, Math.PI * 0.15]} castShadow>
        <torusGeometry args={[0.45, 0.055, 20, 48, Math.PI * 1.3]} />
        <meshStandardMaterial color="#8A6A44" roughness={0.35} metalness={0.75} />
      </mesh>
      {/* Charcoal floating plane */}
      <mesh position={[0.2, 1.5, -0.7]} rotation={[0.2, 0.5, 0.1]}>
        <planeGeometry args={[1.4, 0.9]} />
        <meshStandardMaterial color="#26241F" roughness={0.6} metalness={0.15} side={THREE.DoubleSide} />
      </mesh>
      {/* Warm stone sphere */}
      <mesh position={[-0.6, -0.2, 0.7]} castShadow>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial color="#D7CDB8" roughness={0.7} metalness={0.05} />
      </mesh>
      {/* Dark column */}
      <mesh position={[0.9, -0.4, -0.4]} castShadow>
        <boxGeometry args={[0.32, 1.6, 0.32]} />
        <meshStandardMaterial color="#1E1C19" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Stairs — alternating tones */}
      <group position={[-0.2, -0.8, 0]}>{stairs}</group>
      {/* Emissive edge accent */}
      <mesh position={[0.9, -1.2, -0.4]}>
        <boxGeometry args={[0.34, 0.02, 0.34]} />
        <meshStandardMaterial color="#F4B860" emissive="#F4B860" emissiveIntensity={2.2} />
      </mesh>
    </group>
  );
}
