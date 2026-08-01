"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import type { MotionBudget, QualityTier } from "./quality-tier";

type SceneProps = {
  budget: MotionBudget;
  tier: Exclude<QualityTier, "static">;
};

function createRoofShape(points: Array<[number, number]>) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], index) => {
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return shape;
}

function RoofAssembly({ tier }: { tier: SceneProps["tier"] }) {
  const group = useRef<THREE.Group>(null);
  const roofShapes = useMemo(
    () => [
      createRoofShape([[-3.1, 1.6], [1.25, 2.9], [3.65, 1.05], [-.72, -.3]]),
      createRoofShape([[-.72, -.3], [3.65, 1.05], [3.65, .18], [-.72, -1.18]]),
      createRoofShape([[-2.42, -.34], [-.72, -1.18], [2.25, -.28], [.96, -2.65], [-2.05, -3.1]]),
    ],
    [],
  );

  useFrame(({ clock }) => {
    if (!group.current || tier !== "full") return;
    const time = clock.getElapsedTime();
    group.current.rotation.z = Math.sin(time * .22) * .012;
    group.current.position.y = Math.sin(time * .38) * .045;
  });

  return (
    <group ref={group} rotation={[0, 0, -.03]} position={[.35, -.05, 0]}>
      {roofShapes.map((shape, index) => (
        <mesh key={index} position={[0, 0, index * .03]}>
          <shapeGeometry args={[shape]} />
          <meshBasicMaterial
            color={index === 0 ? "#303a3e" : index === 1 ? "#1e282d" : "#151d21"}
            transparent
            opacity={.88}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      <RoofTrace />
    </group>
  );
}

function RoofTrace() {
  const line = useMemo(() => {
    const points = [
      new THREE.Vector3(1.25, 2.9, .2),
      new THREE.Vector3(3.65, 1.05, .2),
      new THREE.Vector3(-.72, -.3, .2),
      new THREE.Vector3(-.72, -1.18, .2),
      new THREE.Vector3(2.25, -.28, .2),
      new THREE.Vector3(.96, -2.65, .2),
    ];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color: "#f0642d", linewidth: 2 });
    return new THREE.Line(geometry, material);
  }, []);

  return <primitive object={line} />;
}

function RainField({ count, tier }: { count: number; tier: SceneProps["tier"] }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const offset = index * 3;
      values[offset] = ((index * 73) % 1000) / 1000 * 12 - 6;
      values[offset + 1] = ((index * 191) % 1000) / 1000 * 9 - 4.5;
      values[offset + 2] = ((index * 37) % 100) / 100 - .5;
    }
    return values;
  }, [count]);

  useFrame((_, delta) => {
    const attribute = points.current?.geometry.getAttribute("position") as
      | THREE.BufferAttribute
      | undefined;
    if (!attribute) return;

    const speed = tier === "full" ? 1.35 : .78;
    for (let index = 1; index < attribute.array.length; index += 3) {
      attribute.array[index] -= delta * speed;
      attribute.array[index - 1] -= delta * speed * .38;
      if (attribute.array[index] < -4.7) {
        attribute.array[index] = 4.7;
        attribute.array[index - 1] += 3.2;
      }
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#7ea4b7"
        size={tier === "full" ? .025 : .035}
        transparent
        opacity={.62}
        sizeAttenuation
      />
    </points>
  );
}

export function WeatherlineScene({ budget, tier }: SceneProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState !== "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <Canvas
      className="weatherline-canvas"
      dpr={[1, budget.dpr]}
      frameloop={visible ? "always" : "never"}
      orthographic
      camera={{ position: [0, 0, 10], zoom: 75 }}
      gl={{ alpha: true, antialias: tier === "full", powerPreference: "high-performance" }}
    >
      <RoofAssembly tier={tier} />
      <RainField count={budget.rainMarks} tier={tier} />
    </Canvas>
  );
}
