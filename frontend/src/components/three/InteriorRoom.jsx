import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const HOTSPOTS = [
  { id: "sofa", position: [-0.35, -0.15, 0.6], label: "01", title: "Modular Sofa",
    material: "Bouclé, Alabaster", note: "Custom low-profile seating in hand-tufted wool bouclé, oak frame." },
  { id: "lamp", position: [0.9, 0.4, 0.4], label: "02", title: "Floor Lamp",
    material: "Brushed Brass · Linen", note: "Diffused 2700K uplight — anchors the reading corner." },
  { id: "art", position: [-0.6, 0.6, -1.25], label: "03", title: "Wall Study",
    material: "Framed Gesso on Linen", note: "Commissioned monochrome study, 900×1200mm, unglazed." },
];

// Palette
const M = {
  floor:   { color: "#8A6A44", roughness: 0.7, metalness: 0.05 }, // warm teak floor
  wallBg:  { color: "#E8E1D3", roughness: 1.0 },                   // warm plaster
  wallSd:  { color: "#B8AE9C", roughness: 1.0 },                   // limewash side wall
  sofa:    { color: "#C8BEA9", roughness: 1.0 },                   // bouclé cream
  cushion: { color: "#8F856F", roughness: 1.0 },                   // olive
  table:   { color: "#1A1917", roughness: 0.5, metalness: 0.1 },   // black stone
  brass:   { color: "#B08C4B", roughness: 0.28, metalness: 0.85 },
  shade:   { color: "#F5EFDF", roughness: 0.9 },
  art:     { color: "#0E0E0D", roughness: 0.9 },                    // dark artwork
  rug:     { color: "#4A3E2E", roughness: 1.0 },                   // dark rug for contrast
};

export default function InteriorRoom({ progressRef }) {
  const groupRef = useRef();
  const [activeId, setActiveId] = useState(null);
  const [visible, setVisible] = useState(false);
  const bulbRef = useRef();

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
      {/* Floor (warm wood) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial {...M.floor} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 0.4, -1.4]} receiveShadow>
        <planeGeometry args={[5, 2.6]} />
        <meshStandardMaterial {...M.wallBg} />
      </mesh>
      {/* Side wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-2.0, 0.4, 0]} receiveShadow>
        <planeGeometry args={[3, 2.6]} />
        <meshStandardMaterial {...M.wallSd} />
      </mesh>
      {/* Sofa */}
      <group position={[-0.4, -0.35, 0.6]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.35, 0.7]} />
          <meshStandardMaterial {...M.sofa} />
        </mesh>
        <mesh position={[0, 0.3, -0.25]} castShadow>
          <boxGeometry args={[1.6, 0.5, 0.22]} />
          <meshStandardMaterial {...M.sofa} />
        </mesh>
        <mesh position={[-0.5, 0.24, -0.05]} castShadow>
          <boxGeometry args={[0.55, 0.22, 0.4]} />
          <meshStandardMaterial {...M.cushion} />
        </mesh>
        <mesh position={[0.2, 0.24, -0.05]} castShadow>
          <boxGeometry args={[0.55, 0.22, 0.4]} />
          <meshStandardMaterial {...M.cushion} />
        </mesh>
      </group>
      {/* Coffee table */}
      <mesh position={[-0.4, -0.5, 1.1]} castShadow>
        <boxGeometry args={[0.9, 0.06, 0.5]} />
        <meshStandardMaterial {...M.table} />
      </mesh>
      {/* Table legs */}
      <mesh position={[-0.75, -0.6, 1.0]}>
        <boxGeometry args={[0.03, 0.14, 0.03]} />
        <meshStandardMaterial {...M.brass} />
      </mesh>
      <mesh position={[-0.05, -0.6, 1.0]}>
        <boxGeometry args={[0.03, 0.14, 0.03]} />
        <meshStandardMaterial {...M.brass} />
      </mesh>
      {/* Vase on table */}
      <mesh position={[-0.5, -0.4, 1.1]} castShadow>
        <cylinderGeometry args={[0.06, 0.09, 0.18, 16]} />
        <meshStandardMaterial color="#D6C9AE" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Floor lamp */}
      <group position={[0.9, -0.35, 0.4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.04, 16]} />
          <meshStandardMaterial {...M.brass} />
        </mesh>
        <mesh position={[0, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 1.4, 16]} />
          <meshStandardMaterial {...M.brass} />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <coneGeometry args={[0.22, 0.28, 24]} />
          <meshStandardMaterial {...M.shade} />
        </mesh>
        {/* Bulb glow */}
        <mesh ref={bulbRef} position={[0, 1.42, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#FFCC7A" emissive="#FFCC7A" emissiveIntensity={3.5} />
        </mesh>
        <pointLight position={[0, 1.4, 0]} intensity={2.2} distance={2.5} decay={2} color="#FFB769" />
      </group>

      {/* Wall art */}
      <mesh position={[-0.6, 0.55, -1.36]}>
        <planeGeometry args={[0.9, 1.2]} />
        <meshStandardMaterial {...M.art} />
      </mesh>
      <mesh position={[-0.6, 0.55, -1.35]}>
        <planeGeometry args={[0.94, 1.24]} />
        <meshStandardMaterial color="#3A3733" roughness={0.6} />
      </mesh>
      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.2, -0.69, 0.9]} receiveShadow>
        <planeGeometry args={[2.4, 1.6]} />
        <meshStandardMaterial {...M.rug} />
      </mesh>

      {visible && HOTSPOTS.map((h) => (
        <Html key={h.id} position={h.position} center distanceFactor={6} zIndexRange={[20, 0]}>
          <div style={{ pointerEvents: "auto" }}>
            <button
              className="hotspot-btn"
              data-testid={`hotspot-${h.id}`}
              onClick={(e) => { e.stopPropagation(); setActiveId(activeId === h.id ? null : h.id); }}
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
