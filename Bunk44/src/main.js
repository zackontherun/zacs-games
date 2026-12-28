// Bunk 44: starts everything, then keeps one steady loop running.
import { gl, scene, cam, load, resize, pace, perf, canvas, U, obj } from './gfx'
import { loadHand, moveHand, hand } from './hand'
import { fonts } from './paper'
import * as world from './world'
import { rig, step as stepBody, reset, ST } from './rig'
import { tick, clock, wait, until } from './clock'
import { updateUi, paused, pause } from './ui'
import { fetchAudio, start, listen, play, volume, A } from './audio'
import * as touch from './touch'
import { stepVisitor, V } from './visitor'
import { title, stepStory, setAudio, lightning } from './story'
import { G, saved, save } from './state'
const $ = q => document.querySelector(q)
function frame(dt) { tick(dt); stepStory(dt); stepVisitor(dt); touch.stepTouch(dt); world.W.expo = saved.bright; stepBody(dt); world.update(dt); moveHand(dt); updateUi(dt); listen(dt) }
let last = 0, skip = 0
function loop(now) {
  requestAnimationFrame(loop); if (window.HOLD) { last = now; return } let dt = (now - last) / 1000
  if (perf.half && dt < .0265) return   // a steady 30 reads better than a shaky 45
  last = now; if (paused.on) return; frame(Math.min(.05, dt)); gl.render(scene, cam); pace(dt)
}
function input() {
  canvas.addEventListener('pointerdown', e => { e.preventDefault(); try { canvas.setPointerCapture(e.pointerId) } catch {} start(); touch.down(e.pointerId, e.clientX, e.clientY) })
  canvas.addEventListener('pointermove', e => touch.move(e.pointerId, e.clientX, e.clientY)); canvas.addEventListener('pointerup', e => touch.up(e.pointerId)); canvas.addEventListener('pointercancel', touch.cancel)
  for (let k of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu', 'dblclick']) canvas.addEventListener(k, e => e.preventDefault(), { passive: false })
}
async function boot() {
  let bar = $('#load i'), done = 0; const progress = k => { done = Math.max(done, k); bar.style.transform = `scaleX(${done})` }
  try {
    if (!gl.getContext()) throw Error('webgl'); let sound = fetchAudio(); await Promise.all([load(k => progress(k * .95)), loadHand(), fonts()]); world.build(); addEventListener('resize', resize); resize(); setAudio(async () => { await sound; await start(); volume(saved.sound) })
    title(); frame(1 / 60); gl.compile(scene, cam); for (let k in obj) obj[k].userData.v = obj[k].visible, obj[k].visible = true; gl.render(scene, cam); for (let k in obj) obj[k].visible = obj[k].userData.v   // upload it all now, not at the first scare
    frame(1 / 60); gl.render(scene, cam); progress(1); input(); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload() }); $('#load').classList.add('gone'); requestAnimationFrame(t => { last = t; loop(t) })
  } catch (e) { console.error(e); $('#load').innerHTML = '<p>Bunk 44 could not open here. Check your connection, or try Safari or Chrome.</p>' }
}
if (/[?&]test/.test(location.search)) window.B = { G, W: world.W, U, V, rig, reset, ST, world, obj, hand, cam, perf, clock, touch, saved, save, play, A, fig: world.fig, lightning, frame, title, gl, scene, async run(s, dt = 1 / 30) { for (let t = 0; t < s; t += dt) { frame(dt); await 0; await 0; await 0; await 0 } }, draw: () => gl.render(scene, cam) }
boot()
