import * as THREE from 'three';

export type ProductModel = 'headphones' | 'phone' | 'watch';

export const PRODUCT_MODEL_LABELS: Record<ProductModel, string> = {
  headphones: 'Aural Studio wireless headphones',
  phone: 'Arc Phone smartphone',
  watch: 'Tempo Watch smartwatch',
};

export function getProductModelLabel(model: ProductModel): string {
  return PRODUCT_MODEL_LABELS[model];
}

const metal = (color: number) => new THREE.MeshStandardMaterial({
  color,
  metalness: 0.78,
  roughness: 0.26,
});
const dark = (color: number) => new THREE.MeshStandardMaterial({
  color,
  metalness: 0.28,
  roughness: 0.34,
});

function addBox(group: THREE.Group, size: [number, number, number], material: THREE.Material, position: [number, number, number]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function buildHeadphones(): THREE.Group {
  const group = new THREE.Group();
  const graphite = metal(0x77766f);
  const cushion = dark(0x242522);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.82, -0.02, 0),
    new THREE.Vector3(-0.82, 0.52, 0),
    new THREE.Vector3(-0.58, 0.94, 0),
    new THREE.Vector3(0, 1.08, 0),
    new THREE.Vector3(0.58, 0.94, 0),
    new THREE.Vector3(0.82, 0.52, 0),
    new THREE.Vector3(0.82, -0.02, 0),
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.085, 12, false), graphite));
  for (const side of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 48), graphite);
    cup.rotation.x = Math.PI / 2;
    cup.position.set(side * 0.82, -0.1, 0);
    cup.castShadow = true;
    group.add(cup);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.08, 48), cushion);
    pad.rotation.x = Math.PI / 2;
    pad.position.set(side * 0.82, -0.1, 0.13);
    group.add(pad);
  }
  return group;
}

function buildPhone(): THREE.Group {
  const group = new THREE.Group();
  const frame = metal(0xaaa69b);
  const glass = new THREE.MeshStandardMaterial({ color: 0x242b31, metalness: 0.38, roughness: 0.16 });
  addBox(group, [0.96, 1.82, 0.13], frame, [0, 0, 0]);
  addBox(group, [0.88, 1.72, 0.018], glass, [0, 0, 0.076]);
  const lensMaterial = dark(0x151719);
  for (const [x, y] of [[-0.31, 0.69], [-0.08, 0.69], [-0.31, 0.46]] as const) {
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.025, 32), lensMaterial);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x, y, -0.079);
    group.add(lens);
  }
  return group;
}

function buildWatch(): THREE.Group {
  const group = new THREE.Group();
  const strap = dark(0x4a4944);
  const caseMaterial = metal(0xaaa69b);
  const screen = new THREE.MeshStandardMaterial({ color: 0x182126, metalness: 0.3, roughness: 0.14 });
  addBox(group, [0.62, 0.72, 0.16], strap, [0, 0.82, -0.02]);
  addBox(group, [0.62, 0.72, 0.16], strap, [0, -0.82, -0.02]);
  addBox(group, [0.9, 0.94, 0.22], caseMaterial, [0, 0, 0]);
  addBox(group, [0.79, 0.83, 0.025], screen, [0, 0, 0.125]);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 24), caseMaterial);
  crown.rotation.z = Math.PI / 2;
  crown.position.set(0.5, 0.18, 0);
  group.add(crown);
  return group;
}

export function createProductModel(model: ProductModel): THREE.Group {
  switch (model) {
    case 'headphones': return buildHeadphones();
    case 'phone': return buildPhone();
    case 'watch': return buildWatch();
  }
}
