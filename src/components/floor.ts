import * as THREE from "three";

// Floor

export const floorCreator = (
  geometyProps: ConstructorParameters<typeof THREE.PlaneGeometry>,
  meshStandardMaterialParamerters?: THREE.MeshStandardMaterialParameters
) => {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(...geometyProps),
    new THREE.MeshStandardMaterial(meshStandardMaterialParamerters)
  );

  return floor;
};
