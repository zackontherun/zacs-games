// For testing only, and only with ?test in the address: what was tapped, what it was meant for, which hints came and how the night ended. It never leaves the tab.
export const LOG = /[?&]test/.test(location.search) ? [] : null
const once = new Set()
export function note(what, more = {}) { if (LOG && LOG.length < 4000) LOG.push({ s: Math.round(performance.now()) / 1000, what, ...more }) }
export function first(what) { if (LOG && !once.has(what)) { once.add(what); note('first ' + what) } }
