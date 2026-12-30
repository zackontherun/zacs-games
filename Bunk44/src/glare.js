// All that is ever seen of Sergeant: his torch.
import { AdditiveBlending, Mesh } from 'three'
import { scene, cam, quad, flatMat } from './gfx'
import { clock } from './clock'
// ---- Sergeant's torch --------------------------------------------------------------
export const glare = { on: false, x: .1, y: 1.45, z: -.7, k: 0 }
let lens
export function stepGlare(dt) {
  if (!lens) { lens = new Mesh(quad(3.4, 3.4), flatMat('uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}', { k: { value: 0 } }, { transparent: true, depthWrite: false, depthTest: true, blending: AdditiveBlending })); lens.frustumCulled = false; lens.visible = false; lens.layers.enable(1); scene.add(lens) }
  glare.k += ((glare.on ? 1 : 0) - glare.k) * (1 - Math.exp(-dt * 9)); lens.visible = glare.k > .01; if (!lens.visible) return
  lens.position.set(glare.x, glare.y, glare.z); lens.quaternion.copy(cam.quaternion); lens.material.uniforms.k.value = glare.k * (.93 + .07 * Math.sin(clock.now * 23))
}
export const resetGlare = () => { glare.on = false; glare.k = 0; if (lens) lens.visible = false }
