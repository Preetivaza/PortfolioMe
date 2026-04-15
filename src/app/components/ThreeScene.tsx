"use client";
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";

function AnimatedSphere() {
  return (
    <Sphere args={[1, 100, 200]} scale={2.4}>
      <MeshDistortMaterial
        color="#3b82f6"
        attach="material"
        distort={0.4}
        speed={1.5}
        roughness={0}
      />
    </Sphere>
  );
}

export default function ThreeScene() {
  return (
    <div className="w-full h-full">
      <Suspense fallback={null}>
        <Canvas>
          <ambientLight intensity={1.5} />
          <directionalLight position={[2, 1, 1]} />
          <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
            <AnimatedSphere />
          </Float>
        </Canvas>
      </Suspense>
    </div>
  );
}
