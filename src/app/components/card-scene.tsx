"use client";

import { useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Text } from "@react-three/drei";
import { MathUtils, type Group, type Mesh, type MeshBasicMaterial } from "three";

export type CardSceneProps = {
  color?: string; // hexadécimal à 6 chiffres, ex. "#103c31"
  name?: string;
  role?: string;
  company?: string;
  saveLabel?: string; // libellé du bouton du téléphone ; absent = pas de bouton
  step?: 0 | 1 | 2 | 3;
  interactive?: boolean;
  quality?: "low" | "high";
};

type Pose = { x: number; y: number; s: number; ry: number };
const HIDE: Pose = { x: 0, y: 0, s: 0.001, ry: 0 };
// Une pose par scène, pour [carte 1, téléphone, carte 2, carte 3, carte 4]
const POSES: Pose[][] = [
  [{ x: 0, y: 0, s: 1, ry: 0 }, { ...HIDE, x: 4 }, HIDE, HIDE, HIDE],
  [{ x: -0.8, y: 0, s: 0.8, ry: -0.35 }, { x: 1.6, y: 0, s: 1, ry: -0.15 }, HIDE, HIDE, HIDE],
  [{ x: 0, y: 0, s: 1.15, ry: 0.3 }, { ...HIDE, x: 4 }, HIDE, HIDE, HIDE],
  // Scène 4 : quatre cartes en grille 2 x 2
  [
    { x: -1.1, y: 0.75, s: 0.6, ry: 0 }, HIDE,
    { x: 1.1, y: 0.75, s: 0.6, ry: 0 }, { x: -1.1, y: -0.75, s: 0.6, ry: 0 }, { x: 1.1, y: -0.75, s: 0.6, ry: 0 },
  ],
];
const NEEDED_WIDTH = [4, 6.5, 4, 4.8]; // largeur de scène nécessaire par step
const FONT = "/fonts/Geist_Regular.json";
const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getMotionSnapshot = () => !window.matchMedia(motionQuery).matches;
const textOn = (hex: string) => hex.toLowerCase() === "#103c31" ? "#fffdf8" : "#103c31";

function Card({ color, name, role, company, smooth }: { color: string; name?: string; role?: string; company?: string; smooth: number }) {
  const ink = textOn(color);
  return (
    <>
      <RoundedBox args={[3.4, 2.1, 0.06]} radius={0.12} smoothness={smooth}>
        <meshStandardMaterial color={color} roughness={0.45} metalness={0.1} />
      </RoundedBox>
      <Text position={[-1.45, 0.55, 0.04]} font={FONT} fontSize={0.2} anchorX="left" color={ink}>{name}</Text>
      <Text position={[-1.45, 0.25, 0.04]} font={FONT} fontSize={0.12} anchorX="left" color={ink} fillOpacity={0.85}>{role}</Text>
      <Text position={[-1.45, -0.8, 0.04]} font={FONT} fontSize={0.12} anchorX="left" color={ink} fillOpacity={0.85}>{company}</Text>
    </>
  );
}

function Phone({ name, role, saveLabel, smooth }: { name?: string; role?: string; saveLabel?: string; smooth: number }) {
  return (
    <>
      <RoundedBox args={[1.6, 3.1, 0.12]} radius={0.16} smoothness={smooth}>
        <meshStandardMaterial color="#103c31" roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0, 0.07]}><planeGeometry args={[1.4, 2.9]} /><meshBasicMaterial color="#fffdf8" /></mesh>
      <mesh position={[0, 0.7, 0.08]}><circleGeometry args={[0.28, 32]} /><meshBasicMaterial color="#c89a3b" /></mesh>
      <Text position={[0, 0.2, 0.08]} font={FONT} fontSize={0.14} color="#103c31">{name}</Text>
      <Text position={[0, 0, 0.08]} font={FONT} fontSize={0.09} color="#76867f">{role}</Text>
      {saveLabel && (
        <>
          <mesh position={[0, -0.7, 0.08]}><planeGeometry args={[1.1, 0.28]} /><meshBasicMaterial color="#103c31" /></mesh>
          <Text position={[0, -0.7, 0.09]} font={FONT} fontSize={0.08} color="#fffdf8">{saveLabel}</Text>
        </>
      )}
    </>
  );
}

function Rig(p: Required<Pick<CardSceneProps, "color" | "step">> & CardSceneProps & { idle: boolean; smooth: number }) {
  const root = useRef<Group>(null);
  const cardOne = useRef<Group>(null);
  const phone = useRef<Group>(null);
  const cardTwo = useRef<Group>(null);
  const cardThree = useRef<Group>(null);
  const cardFour = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const { viewport } = useThree();
  const items = [cardOne, phone, cardTwo, cardThree, cardFour];

  useFrame((state, dt) => {
    const fit = Math.min(1, viewport.width / NEEDED_WIDTH[p.step]);
    if (root.current) root.current.scale.setScalar(MathUtils.damp(root.current.scale.x, fit, 4, dt));
    POSES[p.step].forEach((pose, i) => {
      const g = items[i].current;
      if (!g) return;
      g.position.x = MathUtils.damp(g.position.x, pose.x, 4, dt);
      g.position.y = MathUtils.damp(g.position.y, pose.y, 4, dt);
      g.scale.setScalar(MathUtils.damp(g.scale.x, pose.s, 4, dt));
      const sway = p.idle && i === 0 ? Math.sin(state.clock.elapsedTime * 0.6) * 0.25 : 0;
      g.rotation.y = MathUtils.damp(g.rotation.y, pose.ry + sway, 4, dt);
    });
    if (ring.current) {
      const m = ring.current.material as MeshBasicMaterial;
      if (p.step === 1 && p.idle) {
        const t = (state.clock.elapsedTime % 1.8) / 1.8;
        ring.current.scale.setScalar(0.3 + t * 1.6);
        m.opacity = (1 - t) * 0.9;
      } else m.opacity = 0;
    }
  });

  return (
    <group ref={root}>
      <group ref={cardOne}><Card color={p.color} name={p.name} role={p.role} company={p.company} smooth={p.smooth} /></group>
      <group ref={phone}><Phone name={p.name} role={p.role} saveLabel={p.saveLabel} smooth={p.smooth} /></group>
      <group ref={cardTwo}><Card color="#103c31" name={p.name} role={p.role} company={p.company} smooth={p.smooth} /></group>
      <group ref={cardThree}><Card color="#c89a3b" name={p.name} role={p.role} company={p.company} smooth={p.smooth} /></group>
      <group ref={cardFour}><Card color="#f2f0e7" name={p.name} role={p.role} company={p.company} smooth={p.smooth} /></group>
      <mesh ref={ring} position={[0.7, 0, 0.5]}>
        <ringGeometry args={[0.9, 1, 48]} />
        <meshBasicMaterial color="#FFC83D" transparent opacity={0} />
      </mesh>
    </group>
  );
}

export default function CardScene({ color = "#103c31", step = 0, interactive = false, quality = "high", ...rest }: CardSceneProps) {
  const high = quality === "high";
  const idle = useSyncExternalStore(subscribeMotion, getMotionSnapshot, () => true);
  return (
    <Canvas
      dpr={high ? [1, 2] : [1, 1.25]}
      gl={{ antialias: high, alpha: true }}
      camera={{ position: [0, 0, 8], fov: 35 }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <Rig {...rest} color={color} step={step} idle={idle} smooth={high ? 6 : 3} />
      {interactive && <OrbitControls enableZoom={false} enablePan={false} />}
    </Canvas>
  );
}
