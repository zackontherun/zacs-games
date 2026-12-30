// The call he should have made at half past ten, and who is already standing in front of Sergeant.
import { AdditiveBlending, Mesh } from 'three'
import { scene, cam, quad, flatMat } from './gfx'
import { W } from './world'
import { rig, ST, turnTo, clamp, go } from './rig'
import { play, line, level, dread, hush } from './audio'
import { clock, wait, until } from './clock'
import { G } from './state'
import { caption, tip, untip, memory } from './ui'
import { on, hangUp, putBack, buzz, pen, penRest, rollPage, drawRoll } from './touch'
import { V, leave } from './visitor'
import { tell, you, wire, crackle, speak, quiet, holdBreath, later } from './speech'
import { wake } from './men'
import { creep } from './door'
import { earlyReport, face, pageTurn } from './story'
import { allPresent, nobodyLooked, strengthSeven } from './endings'


/** how: 'dial' when he has rung them, 'ring' when it rings him. Either way he says it at last, and it is too late. */
export async function reveal(how) {
  if (G.reveal || G.opened || G.ended) return; G.reveal = true; G.ringing = false; G.call = G.recall = null; W.creep = 0; G.tapping = false; untip(); if (!G.siege) { G.siege = G.still = true; holdBreath(); G.breath = false; W.fan = 0; level('fan', 0, 1) }
  // it cannot be in two places. Whichever of them it was has gone
  if (G.real === 'range' && V.on) { hush(.4, .6); leave() }
  if (how === 'dial') { line('ring'); caption('(It rings.)', '', 2.4, 2); await until(() => !W.held, 3.2) } else { await wait(2.2); caption(G.real === 'range' ? '(Nothing outside. Not even boots.)' : '', '', 2.2, 2); await wait(1.4); G.ringing = true; later(5, () => { if (G.ringing && !W.held) tip('Lift the receiver', 8) }); await until(() => W.held, 17); G.ringing = false; untip() }
  if (W.held) line('open'); G.busy = true; await crackle(.6)
  if (!W.held) { play('pick', { at: [1.72, .9, .25], g: .9 }); caption('(The receiver lifts off by itself.)', '', 2.2, 2); await wait(1.6) }
  await wire('g_1', .4, { who: 'Guardroom' })
  if (G.told) await memory('“I called about Ravi. Lee, Bunk 44. Has anyone gone to look for him?”', 4)
  else {
    await you('y_missing', .35)
    await memory('I gave him my name. Lee. Duty recruit, Bunk 44.', 3.2)
  }
  level('rain', .2, .6); level('night', 0, .4); await wire('x_lee', 1.1, { who: 'Sergeant' }); await you('y_yes', 1.2); await wire('x_hell', .1, { who: 'Sergeant' })
  hush(.04, .12); buzz([20, 50, 20]); if (G.lifted) putBack(); await wait(1.0); await crackle(1.7, .45); await wire('present', .5, { who: 'On the line, in your voice' })
  if (W.held) hangUp()
  await standBy()
  await tell('t_answered', .3)
  await go('choice', 2.05)
  if (rig.at !== 'book') pageTurn(1)
  await memory('Sergeant was bringing the other Lee upstairs for a head count.', 4)
  await memory(G.read.has('faizal') ? 'Faizal’s last entry. He rubbed out the false tick. The knocking stopped.' :
    'I could keep that door shut. Or I could cross out Ravi’s tick and tell the truth.', 4.5)
  G.busy = false
  G.choiceReady = true
  boots()
}
/** The tubes come on by themselves. Everybody is up. */
async function standBy() {
  await wait(.5); const inside = !ST[rig.at].out; if (inside) go('turn', 1.7); await wait(1.5); W.T.lamp = .25; hush(0, .2)
  play('buzz', { at: [0, 3, 3.7], g: .8 }); wake(true); W.T.tube = W.L.tube = .95; for (let [v, s] of [[.5, .06], [0, .22], [.8, .05], [0, .34], [.35, .07], [1.05, .1]]) { W.tubeF = v; await wait(s) } W.tubeF = 1; dread(.9, .08); buzz([30, 30, 90]); rig.shake = .25
  await wait(1.2); if (!rig.grab) turnTo(-1.5, 1.35, 3.3, .8); await wait(1.5); if (!rig.grab) turnTo(.7, 1.45, 5.5, .8); await wait(1.3)
  if (inside) {
    if (!rig.grab) turnTo(2.05, 1.55, 2.55, 1.5)
    await wait(.8)
    await memory('The top bunk above Ravi’s was mine. Still empty.', 3.3)
  }
  for (let v of [.2, 1, .1]) { W.tubeF = v; await wait(.05) } W.tubeF = 0; W.T.tube = W.L.tube = 0; play('ping', { at: [0, 3, 3.7], g: .5 }); wake(false); dread(.1, .5); await wait(1.1); W.T.lamp = 1.5; hush(.6, 1); await wait(.6)
}
/** Two pairs, in step. They are bringing you to meet yourself. */
async function boots() {
  G.allowBolt = true; G.atDoor = true; W.corrF = .7; caption('(Boots on the stairs. Two pairs.)', '', 3.4, 2); let n = 44, x0 = -17
  later(5, () => { if (!G.corrected && !G.confessing && rig.at !== 'book') tip(rig.at==='door' ? 'Hold the wood to keep them out' : 'Tap the door to brace it or the book to correct the count', 6) })
  for (let i = 0; i < n && !G.corrected && !G.opened; i++) { let x = x0 + (0 - x0) * i / n; for (let k of [0, 1]) play('boot' + (i + k) % 3, { at: [x - k * .7, .1, -1.05], via: 'out', g: .75 + .5 * i / n, delay: k * .045 }); await until(() => G.corrected || G.opened, .6) }
  if (G.corrected || G.opened) return; G.arrived = true
  await atOurs(G.real === 'range' ? 'x_open' : 'x_here'); if (gone()) return; await pound(); creep(15); G.waiting = true; later(3, () => { if (!gone() && !G.confessing && rig.at !== 'book') tip('Hold it shut, or put it right', 7) })
  for (let round = 0; round < 7 && !gone(); round++) {
    await until(() => gone() || G.heldOut > 8, 6.5); if (gone()) return
    if (G.heldOut > 8) { G.waiting = false; if (G.real === 'range') { hideOut(); return } W.creep = 0; play('thump', { at: [0, 1.1, -.1], via: 'out', g: 1.4 }); comeUp(true); return }
    if (G.confessing) continue; if (round % 2) await atOurs('x_open'); else await pound(); if (gone()) return; if (!W.creep && !G.pressing) creep(11)
  }
  if (!gone()) comeUp(true)
}
const gone = () => G.corrected || G.opened || G.ended
const atOurs = async n => { while (!quiet()) await until(quiet); if (gone() && !G.corrected) return; let h = await speak(n, 'Sergeant', { at: [.1, 1.6, -.3], via: 'out', g: 2.8 }, .2); await until(() => G.opened, h.len + .3) }
async function pound() { for (let i = 0; i < 4; i++) { play('thump', { at: [.05, 1.4, -.1], via: 'out', g: .9 }); W.rattle = 1; buzz(rig.at === 'press' ? 40 : 20); await wait(.34) } }
/** The door is open and both of them are looking in. */
export const comeUp = async () => { if (G.opened || G.corrected || G.ended) return; allPresent(G.arrived ? 'door' : 'early') }
async function hideOut() {
  W.creep = 0; await atOurs('s_out'); for (let i = 0; i < 10; i++) { for (let k of [0, 1]) play('boot' + (i + k) % 3, { at: [-i * 1.1 - k * .6, .1, -1.05], via: 'out', g: 1 - i * .08, delay: k * .045 }); if (i === 2) caption('(The boots go away. Two pairs.)', '', 3, 2); await wait(.58) }
  if (G.corrected || G.opened) return; await wait(1.5); nobodyLooked()
}

// ---- putting it right ---------------------------------------------------------------
/** It comes out only while he is saying what he did. */
export async function confess() {
  if (G.confessing) return; G.confessing = true; let t = clock.now; until(() => { G.rubMax = clamp(.45 + (clock.now - t) / 9, 0, .96); return G.rubMax >= .96 }); await tell('scared', .25); await tell('present', .3); G.rubMax = 1
}
on.rubbed = async () => {
  if (G.early) return earlyReport()
  G.corrected = true; W.creep = 0; G.waiting = false; untip(); pen.rub = false; face('p_orders', 0); hush(0, .05); dread(0, .2); W.corrF = 1; caption('(Everything stops.)', '', 2.4, 2)
  await wait(.3); play('write', { at: [1.44, .78, .52], g: .9 }); pen.tu = 502 / 768; pen.tv = 890 / 1040; pen.tup = .001; await wait(.45); rollPage.seven = 1; drawRoll(); buzz(18); await wait(.6); penRest(); await wait(1.3)
  // one pair of boots, and he is running
  hush(1, 1.4); W.fan = 1; level('fan', 1, 1); G.still = false; G.breath = true
  if (!G.arrived) { caption('(Boots. One pair, running.)', '', 2.6, 2); for (let i = 0; i < 9; i++) { play('boot' + i % 3, { at: [-8 + i * .95, .1, -1.05], via: 'out', g: 1 + i * .06 }); await wait(.30) } }
  await atOurs(G.real === 'range' ? 'x_gone' : 'x_here'); G.allowBolt = true; later(2.5, () => { if (!G.letIn) tip('Open the door', 9) }); let n = 0; while (!await until(() => G.letIn, 9) && n++ < 2) { await pound(); await atOurs('x_open') }
  strengthSeven()
}

// ---- Sergeant's torch --------------------------------------------------------------
/** All that is ever seen of him. */
export const glare = { on: false, x: .1, y: 1.45, z: -.7, k: 0 }
let lens
export function stepGlare(dt) {
  if (!lens) { lens = new Mesh(quad(3.4, 3.4), flatMat('uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}', { k: { value: 0 } }, { transparent: true, depthWrite: false, depthTest: true, blending: AdditiveBlending })); lens.frustumCulled = false; lens.visible = false; scene.add(lens) }
  glare.k += ((glare.on ? 1 : 0) - glare.k) * (1 - Math.exp(-dt * 9)); lens.visible = glare.k > .01; if (!lens.visible) return
  lens.position.set(glare.x, glare.y, glare.z); lens.quaternion.copy(cam.quaternion); lens.material.uniforms.k.value = glare.k * (.93 + .07 * Math.sin(clock.now * 23))
}
export const resetReveal = () => { glare.on = false; glare.k = 0; if (lens) lens.visible = false }
