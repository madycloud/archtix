import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, ContactShadows, SoftShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, N8AO } from "@react-three/postprocessing";
import * as THREE from "three";
import Pavilion from "./Pavilion";
import InteriorRoom from "./InteriorRoom";
import AbstractComposition from "./AbstractComposition";

function CameraRig({ progressRef }) {
  const camRef = useRef();
  useFrame(() => {
    if (!camRef.current) return;
    const p = progressRef?.current ?? 0;
    const targetZ = 5.5 - p * 1.2;
    const targetY = 1.0 - p * 0.3;
    const targetX = 2.6 + p * 0.4;
    camRef.current.position.x += (targetX - camRef.current.position.x) * 0.08;
    camRef.current.position.y += (targetY - camRef.current.position.y) * 0.08;
    camRef.current.position.z += (targetZ - camRef.current.position.z) * 0.08;
    camRef.current.lookAt(0, 0, 0);
  });
  return (
    <PerspectiveCamera
      ref={camRef}
      makeDefault
      fov={30}
      position={[2.6, 1.0, 5.5]}
      near={0.1}
      far={100}
    />
  );
}

export default function SceneCanvas({ progressRef }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ background: "transparent" }}
      className="canvas-fade"
    >
      <color attach="background" args={["#F7F7F5"]} />
      <fog attach="fog" args={["#F0EEE8", 10, 26]} />

      <CameraRig progressRef={progressRef} />
      <SoftShadows size={22} samples={12} focus={0.9} />

      {/* Warm key light — architectural sun */}
      <directionalLight
        position={[6, 7, 4]}
        intensity={2.6}
        color="#FFEAC9"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-near={0.5}
        shadow-camera-far={22}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
      />
      {/* Cool bounce fill (sky) */}
      <directionalLight position={[-5, 4, -2]} intensity={0.55} color="#B8CFDD" />
      {/* Rim from behind */}
      <directionalLight position={[-1, 3, -6]} intensity={0.7} color="#FFFFFF" />
      {/* Base ambient */}
      <ambientLight intensity={0.25} color="#F0EDE5" />
      {/* Warm interior accent */}
      <pointLight position={[0.3, 0.2, 1.5]} intensity={0.6} color="#F4B860" distance={4} decay={2} />

      <Suspense fallback={null}>
        <Environment preset="apartment" background={false} environmentIntensity={0.55} />
      </Suspense>

      <Pavilion progressRef={progressRef} />
      <InteriorRoom progressRef={progressRef} />
      <AbstractComposition progressRef={progressRef} />

      <ContactShadows
        position={[0, -1.15, 0]}
        opacity={0.55}
        scale={14}
        blur={2.2}
        far={4}
        color="#1E1C19"
        resolution={1024}
      />

      <EffectComposer multisampling={4}>
        <N8AO aoRadius={0.4} intensity={2.2} distanceFalloff={0.6} quality="medium" />
        <Bloom intensity={0.35} luminanceThreshold={0.85} luminanceSmoothing={0.25} mipmapBlur />
        <Vignette eskil={false} offset={0.35} darkness={0.4} />
      </EffectComposer>
    </Canvas>
  );
}
