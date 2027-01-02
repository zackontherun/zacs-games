// The dark under a boot. Without it everybody hovers a finger's breadth above the floor.
import { CustomBlending, DstColorFactor, ZeroFactor, AddEquation, Mesh, Vector3 } from 'three'
import { scene, quad, flatMat } from './gfx'
import { folk } from './folk'
const pool = [], v = new Vector3(), w = new Vector3()
function blot(i) {
  if (!pool[i]) {
    const m = new Mesh(quad(1, 1), flatMat('uniform float k;void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.-k*smoothstep(1.,.12,d)),1.);}', { k: { value: 0 } }, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, blending: CustomBlending, blendEquation: AddEquation, blendSrc: DstColorFactor, blendDst: ZeroFactor }))
    m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.frustumCulled = false; m.renderOrder = 1; scene.add(m); pool[i] = m
  }
  return pool[i]
}
const put = (i, x, z, yaw, a, b, k, mask) => { const m = blot(i); m.visible = k > .02; m.position.set(x, .007, z); m.rotation.y = yaw; m.scale.set(a, b, 1); m.material.uniforms.k.value = k; m.layers.mask = mask }
export function stepShade() {
  let i = 0
  for (const p of [folk.ravi, folk.boy, folk.sgt, ...folk.men]) {
    if (!p?.root.visible || !p.meshes.body.visible) continue; p.root.updateMatrixWorld(); const M = p.root.matrixWorld, mask = p.meshes.body.layers.mask, yaw = p.root.rotation.y; let low = 0
    for (const s of ['footL', 'footR']) { v.copy(p.b.P[p.b.I[s]]).applyMatrix4(M); w.set(0, 0, 1).transformDirection(M); const near = Math.max(0, 1 - Math.max(0, v.y - .10) / .14) * (v.y > -.05 ? 1 : 0); low = Math.max(low, near); put(i++, v.x + w.x * .055, v.z + w.z * .055, yaw, .28, .46, .88 * near, mask) }
    v.copy(p.b.P[p.b.I.hips]).applyMatrix4(M); put(i++, v.x, v.z, yaw, 1.0, .85, v.y > .6 ? .50 * low : 0, mask)
  }
  for (; i < pool.length; i++) pool[i].visible = false
}
