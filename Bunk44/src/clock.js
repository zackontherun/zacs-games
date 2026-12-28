// Story time. Every wait in the script runs on this clock, so pausing the game pauses the ghost.
let jobs = []
export const clock = { now: 0 }
export const wait = s => new Promise(ok => jobs.push({ at: clock.now + s, ok }))
/** Resolves true when the condition holds, or false after `max` seconds. */
export const until = (test, max = Infinity) => new Promise(ok => jobs.push({ test, at: clock.now + max, ok }))
export function tick(dt) {
  clock.now += dt
  let list = jobs; jobs = []
  for (let j of list) { if (j.test?.()) j.ok(true); else if (clock.now >= j.at) j.ok(false); else jobs.push(j) }
}
/** Forget every running scene. Their promises never resolve, so nothing from the last night leaks into the next. */
export const clearScenes = () => { jobs = [] }
