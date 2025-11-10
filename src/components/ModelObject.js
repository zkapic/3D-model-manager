import React, { useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { saveModelData } from "../utils/firestoreUtils";

export default function ModelObject({
  modelPath,
  modelId,
  position,
  setPosition,
  rotation,
  setRotation,
}) {
  const meshRef = useRef();
  const { scene: loadedScene } = useGLTF(modelPath);
  const [isDragging, setIsDragging] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, z: 0 });

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.set(position.x, position.y, position.z);
      meshRef.current.rotation.set(rotation.x, rotation.y, rotation.z);
    }
  });

  const onPointerDown = (e) => {
    e.stopPropagation();
    setIsDragging(true);
    setPointerOffset({
      x: e.point.x - position.x,
      z: e.point.z - position.z,
    });
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.point.x - pointerOffset.x,
      y: position.y,
      z: e.point.z - pointerOffset.z,
    });
  };

  const onPointerUp = async () => {
    if (!isDragging) return;
    setIsDragging(false);
    await saveModelData(modelId, {
      position,
      rotation,
    });
  };

  return (
    <primitive
      ref={meshRef}
      object={loadedScene.clone()}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    />
  );
}
