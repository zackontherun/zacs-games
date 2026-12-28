import { gl, scene, cam, load, resize, pace, perf, U, obj } from './gfx'
import { loadHand, moveHand, hand, reach, drop } from './hand'
import { fonts } from './paper'
import * as paper from './paper'
import * as world from './world'
import { rig, step, reset, ST } from './rig'
const { W } = world
async function boot() { await Promise.all([load(() => {}), loadHand(), fonts()]); world.build(); world.pages([paper.roll([1, 1, 1, 1, 1, 1, 1, 1]), paper.tonight('range'), paper.faizal(), paper.yeo()]); resize(); window.B = { fig: world.fig, W, U, rig, step, reset, world, obj, hand, reach, drop, cam, perf, ST }; W.T.lamp = 1.6; loop(performance.now()) }
let last = 0
function draw(dt) { step(dt); world.update(dt); moveHand(dt); gl.render(scene, cam) }
function loop(now) { if (window.HOLD) return; requestAnimationFrame(loop); draw(Math.min(.05, (now - last) / 1000)); last = now }
window.shot = (n = 30, dt = 1 / 30) => { for (let i = 0; i < n; i++) { step(dt); world.update(dt); moveHand(dt) } gl.render(scene, cam) }
onresize = resize; boot()
