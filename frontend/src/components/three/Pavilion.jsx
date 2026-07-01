import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Palette (varied stone + warm wood + charcoal for architectural contrast)
const M = {
  plinth: { color: "#3A3733", roughness: 0.92, metalness: 0.02 },      // dark warm concrete base
  wall:   { color: "#EFEAE0", roughness: 0.95, metalness: 0.0  },      // warm ivory main mass
  slab:   { color: "#D7D2C6", roughness: 0.85, metalness: 0.0  },      // limestone cantilever
  wood:   { color: "#8A6A44", roughness: 0.55, metalness: 0.05 },      // teak accent
  black:  { color: "#111110", roughness: 0.35, metalness: 0.15 },      // steel columns
  glass:  { color: "#B8C5C0", roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.35 },
  roof:   { color: "#2A2825", roughness: 0.7,  metalness: 0.05 },      // dark roof slab
};

export default function Pavilion({ progressRef }) {
  const groupRef = useRef();
  const innerRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current || !innerRef.current) return;
    const p = progressRef?.current ?? 0;
    innerRef.current.rotation.y += delta * 0.08;

    const lift = THREE.MathUtils.clamp(p * 3.0, 0, 3);
    groupRef.current.position.y = -0.3 + lift * 0.9;
    groupRef.current.position.z = -lift * 2.2;
    groupRef.current.rotation.x = -p * 0.25;

    const s = THREE.MathUtils.clamp(1 - Math.max(0, p - 0.28) * 3.5, 0.0001, 1);
    groupRef.current.scale.setScalar(s * 0.75);
  });

  return (
    <group ref={groupRef} position={[1.6, -0.3, 0]} scale={0.75}>
      <group ref={innerRef}>
        {/* Plinth — dark warm concrete */}
        <mesh position={[0, -0.9, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.2, 0.15, 3.0]} />
          <meshStandardMaterial {...M.plinth} />
        </mesh>
        {/* Ground rectangle in front (extending) */}
        <mesh position={[0.4, -0.98, 1.6]} receiveShadow>
          <boxGeometry args={[3.4, 0.04, 0.6]} />
          <meshStandardMaterial color="#4A4741" roughness={0.98} />
        </mesh>

        {/* Main volume — warm ivory */}
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 1.2, 1.6]} />
          <meshStandardMaterial {...M.wall} />
        </mesh>

        {/* Inner recess (dark cutout) for depth */}
        <mesh position={[0.3, -0.2, 0.79]} receiveShadow>
          <boxGeometry args={[1.55, 1.05, 0.02]} />
          <meshStandardMaterial color="#1E1C19" roughness={0.9} />
        </mesh>
        {/* Glass */}
        <mesh position={[0.3, -0.2, 0.80]}>
          <planeGeometry args={[1.55, 1.05]} />
          <meshStandardMaterial {...M.glass} />
        </mesh>
        {/* Window mullions (teak) */}
        <mesh position={[0.3, -0.2, 0.815]}>
          <boxGeometry args={[0.03, 1.05, 0.01]} />
          <meshStandardMaterial {...M.wood} />
        </mesh>
        <mesh position={[-0.35, -0.2, 0.815]}>
          <boxGeometry args={[0.03, 1.05, 0.01]} />
          <meshStandardMaterial {...M.wood} />
        </mesh>
        <mesh position={[0.9, -0.2, 0.815]}>
          <boxGeometry args={[0.03, 1.05, 0.01]} />
          <meshStandardMaterial {...M.wood} />
        </mesh>
        <mesh position={[0.3, 0.28, 0.815]}>
          <boxGeometry args={[1.55, 0.03, 0.01]} />
          <meshStandardMaterial {...M.wood} />
        </mesh>

        {/* Cantilever slab — limestone */}
        <mesh position={[0.9, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.12, 1.9]} />
          <meshStandardMaterial {...M.slab} />
        </mesh>

        {/* Dark steel vertical accent */}
        <mesh position={[-0.9, 0.15, 0.5]} castShadow>
          <boxGeometry args={[0.12, 1.9, 0.12]} />
          <meshStandardMaterial {...M.black} />
        </mesh>

        {/* Warm wood cladding strip on side */}
        <mesh position={[-1.2, -0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.02, 1.2, 1.6]} />
          <meshStandardMaterial {...M.wood} />
        </mesh>

        {/* Roof — dark slab */}
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.08, 2.3]} />
          <meshStandardMaterial {...M.roof} />
        </mesh>

        {/* Back columns (steel) */}
        <mesh position={[-1.4, 0.15, -0.6]} castShadow>
          <boxGeometry args={[0.08, 1.8, 0.08]} />
          <meshStandardMaterial {...M.black} />
        </mesh>
        <mesh position={[1.4, 0.15, -0.6]} castShadow>
          <boxGeometry args={[0.08, 1.8, 0.08]} />
          <meshStandardMaterial {...M.black} />
        </mesh>

        {/* Front pool of water hint */}
        <mesh position={[0.4, -0.955, 1.6]}>
          <planeGeometry args={[3.2, 0.5]} />
          <meshStandardMaterial color="#2B322F" roughness={0.15} metalness={0.4} />
        </mesh>

        {/* Interior warm light hint (emissive) */}
        <mesh position={[-0.3, -0.35, 0.6]}>
          <boxGeometry args={[0.6, 0.02, 0.02]} />
          <meshStandardMaterial color="#F4B860" emissive="#F4B860" emissiveIntensity={2.5} />
        </mesh>
      </group>
    </group>
  );
}
