// A soft contact shadow: the darkening where feet, hooves and wheels meet
// the ground. The cascaded shadow map gives the cast shadow; this gives
// the grounding, including in shade where there is no cast shadow at all.
import * as THREE from 'three/webgpu';

let texture = null;
function disc() {
  if (texture) return texture;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,.62)');
  g.addColorStop(.55, 'rgba(0,0,0,.34)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  texture = new THREE.CanvasTexture(c);
  return texture;
}

// radius in metres; length stretches the disc along the heading.
export function contactShadow(radius = .55, length = 1) {
  const material = new THREE.MeshBasicMaterial({
    map: disc(), transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2 * length), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = 2; mesh.userData.base = [1, 1];
  mesh.raycast = () => {};
  return mesh;
}

// height is how far the body is above the ground: the shadow spreads and
// fades as a horse or bicycle leaves it.
export function placeContact(mesh, x, y, z, dir = 0, height = 0) {
  mesh.position.set(x, y + .03, z);
  mesh.rotation.z = -dir;
  const spread = 1 + Math.min(1.2, Math.max(0, height)) * .55;
  const [bx, by] = mesh.userData.base || [1, 1]; mesh.scale.set(bx * spread, by * spread, 1);
  mesh.material.opacity = Math.max(.18, 1 - Math.max(0, height) * .55);
}
