import * as THREE from 'three';

export function intersectsAny(modelMesh, others) {
  const boxA = new THREE.Box3().setFromObject(modelMesh);
  for (const other of others) {
    if (!other) continue;
    const boxB = new THREE.Box3().setFromObject(other);
    if (boxA.intersectsBox(boxB)) return true;
  }
  return false;
}