import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const HOTSPOTS = [
  {
    id: "sofa",
    position: [-0.35, -0.15, 0.6],
    label: "01",
    title: "Modular Sofa",
    material: "Bouclé, Alabaster",
    note: "Custom low-profile seating in hand-tufted wool bouclé, oak frame.",
  },
  {
    id: "lamp",
    position: [0.9, 0.4, 0.4],
    label: "02",
    title: "Floor Lamp",
    material: "Brushed Brass · Linen",
    note: "Diffused 2700K uplight — anchors the reading corner.",
  },
  {
    id: "art",
    position: [-0.6, 0.6, -1.25],
    label: "03",
    title: "Wall Study",
    material: "Framed Gesso on Linen",
    note: "Commissioned monochrome study, 900×1200mm, unglazed.",
  },
];

export default function InteriorRoom({ progressRef }) {
  const groupRef = useRef();
  const [activeId, setActiveId] = useState(null);
  const [visible, setVisible] = useState(false);

  useFrame(() => {
    if (!groupRef.current) return;
    const p = progressRef?.current ?? 0;
    const localP = THREE.MathUtils.clamp((p - 0.30) / 0.35, 0, 1);
    groupRef.current.position.y = -1.8 + localP * 1.8;

    const exit = THREE.MathUtils.clamp((p - 0.62) / 0.15, 0, 1);
    groupRef.current.position.x = 0 + exit * -2.8;
    groupRef.current.rotation.y = exit * -0.35;

    const isVisible = localP > 0.02 && exit < 0.98;
    groupRef.current.scale.setScalar(isVisible ? 1 : 0.0001);
    if (isVisible !== visible) setVisible(isVisible);
  });

  return (
    <group ref={groupRef} position={[0, -1.8, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial color="#E7E4DE" roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[0, 0.4, -1.4]} receiveShadow>
        <planeGeometry args={[5, 2.6]} />
        <meshStandardMaterial color="#F0EDE7" roughness={1} metalness={0} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-2.0, 0.4, 0]} receiveShadow>
        <planeGeometry args={[3, 2.6]} />
        <meshStandardMaterial color="#EAE6DF" roughness={1} metalness={0} />
      </mesh>
      <group position={[-0.4, -0.35, 0.6]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.35, 0.7]} />
          <meshStandardMaterial color="#DDD6C8" roughness={1} metalness={0} />
        </mesh>
        <mesh position={[-0.5, 0.22, -0.15]} castShadow>
          <boxGeometry args={[0.55, 0.18, 0.4]} />
          <meshStandardMaterial color="#CFC7B7" roughness={1} metalness={0} />
        </mesh>
        <mesh position={[0.2, 0.22, -0.15]} castShadow>
          <boxGeometry args={[0.55, 0.18, 0.4]} />
          <meshStandardMaterial color="#CFC7B7" roughness={1} metalness={0} />
        </mesh>
      </group>
      <mesh position={[-0.4, -0.5, 1.1]} castShadow>
        <boxGeometry args={[0.9, 0.06, 0.5]} />
        <meshStandardMaterial color="#2A2A28" roughness={0.6} metalness={0.1} />
      </mesh>
      <group position={[0.9, -0.35, 0.4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.02, 0.02, 1.4, 16]} />
          <meshStandardMaterial color="#B08C4B" roughness={0.4} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.7, 0]} castShadow>
          <coneGeometry args={[0.18, 0.22, 24]} />
          <meshStandardMaterial color="#F4EFE4" roughness={0.9} metalness={0} />
        </mesh>
      </group>
      <mesh position={[-0.6, 0.55, -1.36]}>
        <planeGeometry args={[0.9, 1.2]} />
        <meshStandardMaterial color="#111111" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.2, -0.69, 0.9]} receiveShadow>
        <planeGeometry args={[2.4, 1.6]} />
        <meshStandardMaterial color="#D4CFC3" roughness={1} />
      </mesh>

      {visible && HOTSPOTS.map((h) => (
        <Html key={h.id} position={h.position} center distanceFactor={6} zIndexRange={[20, 0]}>
          <div style={{ pointerEvents: "auto" }}>
            <button
              className="hotspot-btn"
              data-testid={`hotspot-${h.id}`}
              onClick={(e) => {
                e.stopPropagation();
                setActiveId(activeId === h.id ? null : h.id);
              }}
              aria-label={h.title}
            >
              {activeId === h.id ? "×" : "+"}
            </button>
            {activeId === h.id && (
              <div className="hotspot-card mt-2" data-testid={`hotspot-card-${h.id}`}>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  {h.label} · Detail
                </div>
                <div className="font-editorial text-[18px] leading-tight mt-1 text-neutral-900">
                  {h.title}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] mt-2 text-neutral-700">
                  {h.material}
                </div>
                <div className="text-[12px] mt-2 text-neutral-600 leading-snug">
                  {h.note}
                </div>
              </div>
            )}
          </div>
        </Html>
      ))}
    </group>
  );
}
