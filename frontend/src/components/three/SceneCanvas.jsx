import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import Pavilion from "./Pavilion";
import InteriorRoom from "./InteriorRoom";
import AbstractComposition from "./AbstractComposition";

function CameraRig({ progressRef }) {
  const camRef = useRef();
  useFrame(() => {
    if (!camRef.current) return;
    const p = progressRef?.current ?? 0;
    const targetZ = 6 - p * 1.5;
    const targetY = 1.2 - p * 0.4;
    const targetX = 2.4 + p * 0.6;
    camRef.current.position.x += (targetX - camRef.current.position.x) * 0.08;
    camRef.current.position.y += (targetY - camRef.current.position.y) * 0.08;
    camRef.current.position.z += (targetZ - camRef.current.position.z) * 0.08;
    camRef.current.lookAt(0, 0, 0);
  });
  return (
    <PerspectiveCamera
      ref={camRef}
      makeDefault
      fov={32}
      position={[2.4, 1.2, 6]}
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
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      className="canvas-fade"
    >
      <color attach="background" args={["#F7F7F5"]} />
      <fog attach="fog" args={["#F7F7F5", 8, 22]} />

      <CameraRig progressRef={progressRef} />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.25} />

      <Suspense fallback={null}>
        <Environment preset="studio" background={false} />
      </Suspense>

      <Pavilion progressRef={progressRef} />
      <InteriorRoom progressRef={progressRef} />
      <AbstractComposition progressRef={progressRef} />

      <ContactShadows
        position={[0, -1.6, 0]}
        opacity={0.28}
        scale={12}
        blur={2.6}
        far={4}
        color="#111111"
      />

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.12} luminanceThreshold={0.95} luminanceSmoothing={0.2} mipmapBlur />
        <Vignette eskil={false} offset={0.4} darkness={0.28} />
      </EffectComposer>
    </Canvas>
  );
}
