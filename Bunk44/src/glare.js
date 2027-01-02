// Sergeant's torch. Where it goes, he goes (sarge.js).
import { AdditiveBlending, Mesh, Vector3 } from 'three'
import { scene, cam, quad, flatMat } from './gfx'
import { clock } from './clock'
// ---- Sergeant's torch --------------------------------------------------------------
export const glare = { hand: null, on: false, x: .1, y: 1.45, z: -.7, k: 0 }
let lens
const toCam = new Vector3()
export function stepGlare(dt) {
  if (!lens) { lens = new Mesh(quad(3.4, 3.4), flatMat('uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.040,.014,d)*2.4+exp(-d*d*42.)*.8+exp(-d*d*7.)*.08*smoothstep(1.,.5,d))*k,1.);}', { k: { value: 0 } }, { transparent: true, depthWrite: false, depthTest: true, blending: AdditiveBlending })); lens.frustumCulled = false; lens.visible = false; lens.layers.enable(1); scene.add(lens) }
  glare.k += ((glare.on ? 1 : 0) - glare.k) * (1 - Math.exp(-dt * 9)); lens.visible = glare.k > .01; if (!lens.visible) return
  glare.hand ? lens.position.copy(glare.hand) : lens.position.set(glare.x, glare.y, glare.z); lens.quaternion.copy(cam.quaternion); lens.scale.setScalar(Math.min(1, lens.position.distanceTo(cam.position) / 1.7)); if (glare.hand) lens.position.addScaledVector(toCam.copy(cam.position).sub(lens.position).normalize(), .08); const near = glare.hand && glare.dir ? glare.dir.dot(toCam.copy(cam.position).sub(lens.position).normalize()) : 1; lens.material.uniforms.k.value = glare.k * (.22 + .78 * Math.max(0, near) ** 1.5) * (.93 + .07 * Math.sin(clock.now * 23))
}
export const resetGlare = () => { glare.on = false; glare.hand = null; glare.k = 0; if (lens) lens.visible = false }
