// Bunk 44: starts everything, then keeps one steady loop running.
import { gl, scene, cam, load, resize, pace, repace, perf, canvas, U, obj } from './gfx'
import { cannotOpen } from './net'
import { LOG, first } from './log'
import { loadHand, moveHand, hand, reach, drop } from './hand'
import { fonts, photos } from './paper'
import * as world from './world'
import { rig, step as stepBody, reset, ST, go, turnTo } from './rig'
import { tick, clock, wait, until } from './clock'
import { hurry, updateUi, paused, pause, hooks, soundLost } from './ui'
import { fetchAudio, start, listen, play, volume, pauseAudio, A } from './audio'
import * as touch from './touch'
import { him, put, headAt, seen, stepHim, loadHim } from './him'
import { P, buildProps, stepProps } from './props'
import { title, stepStory, setAudio, lightning, jump } from './story'
import { folk, loadFolk, standing, sitting, cast, stepFolk, GAIN } from './folk'
import { recruit, stepHut, loadHutNow, H, show, pose, chest } from './hut'
import { buildMatches, stepFist, fist, lay, slide, carry, headOf } from './match'
import { E, evening } from './range'
import { R } from './rescue'
import { stepGlare, glare } from './glare'
import { sgt, stepSarge, bring, dismiss, walkTo } from './sarge'
import { medic, stepCrew, setLitter } from './crew'
import { stepShade } from './shade'
import { boy, stepBoy, poseBoy, armParts } from './boy'
import { finish } from './endings'
import { G, saved, save, storable, replay } from './state'
const $ = q => document.querySelector(q)
function frame(dt) { tick(dt); stepStory(dt); stepHim(dt); touch.stepTouch(dt); world.W.expo = saved.bright; stepBody(dt); world.update(dt); stepBoy(dt); stepHut(dt); stepProps(dt, cam); stepFolk(dt, world.fig, obj, him, boy); stepSarge(dt); stepCrew(dt); stepShade(); stepFist(dt); stepGlare(dt); moveHand(dt); updateUi(dt); listen(dt) }
let last = 0, gone = false
function loop(now) {
  if (gone) return; requestAnimationFrame(loop); if (window.HOLD) { last = now; return } let dt = (now - last) / 1000
  if (perf.half && dt < .0265) return   // a steady 30 reads better than a shaky 45
  last = now; if (paused.on) return
  // A slow phone still tells the story at the speed of its sound: small steps, as many as the time that passed. After a real stall the rest is let go, so nothing is ever skipped.
  let left = Math.min(.4, dt) * (hurry.on ? 7 : 1); do { const s = Math.min(.05, left); frame(s); left -= s } while (left > .002)
  gl.render(scene, cam); pace(dt)
}
function input() {
  canvas.addEventListener('pointerdown', e => { first('input'); e.preventDefault(); try { canvas.setPointerCapture(e.pointerId) } catch {} start(); touch.down(e.pointerId, e.clientX, e.clientY, e.isPrimary) })
  canvas.addEventListener('pointermove', e => touch.move(e.pointerId, e.clientX, e.clientY)); canvas.addEventListener('pointerup', e => touch.up(e.pointerId)); canvas.addEventListener('pointercancel', e => touch.cancel(e.pointerId))
  for (let k of ['touchend', 'click']) addEventListener(k, () => A.ctx && start(), { passive: true })   // iPhones only unlock sound when a finger lifts
  document.addEventListener('visibilitychange', () => document.hidden || repace())
  for (let k of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu', 'dblclick']) canvas.addEventListener(k, e => e.preventDefault(), { passive: false })
}
/** The phone took the picture away, usually because another app needed the memory. Everything stops, and says where he will be. One tap opens the game again; nothing reloads by itself. */
function lostPicture(e) {
  e.preventDefault(); if (gone) return; gone = true; touch.cancel(); pauseAudio(true); const kept = storable() && !replay, at = { roll: 'roll', night: 'roll', call: 'bunk', rescue: 'road' }[G.phase]
  cannotOpen(kept ? 'The picture stopped.<br>Your place is saved.<br>Tap to go back.' : 'The picture stopped.<br>Tap to start this chapter again.', () => {
    if (!kept && at) try { const u = new URL(location.href); for (const k of ['range', 'roll', 'bunk', 'road', 'ride', 'sunday']) u.searchParams.delete(k); u.searchParams.set(at, ''); location.replace(u); return } catch {}
    location.reload()
  })
}
async function boot() {
  let bar = $('#load i'), done = 0; const progress = k => { done = Math.max(done, k); bar.style.transform = `scaleX(${done})` }
  try {
    if (!gl.getContext()) throw Error('webgl'); fetchAudio(); await Promise.all([load(k => progress(k * .95)), loadHand(), fonts(), photos()]); world.build(); buildMatches(); buildProps(); let across = innerWidth
    addEventListener('resize', () => { if (innerWidth !== across) { across = innerWidth; touch.cancel() } resize(); touch.reframe(); if (paused.on) { stepBody(0); gl.render(scene, cam) } }); resize(); hooks.release = () => touch.cancel(); A.lost = soundLost; setAudio(async () => { await start(); volume(saved.sound) })
    title(); frame(1 / 60); gl.compile(scene, cam); for (let k in obj) obj[k].userData.v = obj[k].visible, obj[k].visible = true; gl.render(scene, cam); for (let k in obj) obj[k].visible = obj[k].userData.v   // upload it all now, not at the first scare
    frame(1 / 60); gl.render(scene, cam); progress(1); input(); canvas.addEventListener('webglcontextlost', lostPicture); $('#load').classList.add('gone'); first('cover'); requestAnimationFrame(t => { last = t; loop(t) }); loadHim()
  } catch (e) { console.error(e); cannotOpen('Bunk 44 could not finish loading. Check your signal, then tap to try again.') }
}
if (/[?&]test/.test(location.search)) window.B = { medic, setLitter, sgt, bring, dismiss, walkTo, LOG, folk, loadFolk, standing, sitting, cast, GAIN, drawRaw: () => gl.render(scene, cam), R, boy, poseBoy, armParts, H, E, fist, him, put, headAt, seen, loadHim, finish, P, headOf, jump, go, turnTo,  match: { lay, slide, carry }, hut: { show, pose, chest, evening, recruit }, glare, reach, drop, G, W: world.W, U, rig, reset, ST, world, obj, hand, cam, perf, clock, touch, saved, save, play, A, fig: world.fig, lightning, frame, title, gl, scene, async run(s, dt = 1 / 30) { for (let t = 0; t < s; t += dt) { frame(dt * (hurry.on ? 7 : 1)); await 0; await 0; await 0; await 0 } }, draw: () => gl.render(scene, cam) }
boot()
