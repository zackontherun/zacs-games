// Downloads that survive a bad signal: anything that stalls for 20 seconds is dropped and asked for again.
const HALT = 20000
/** Every file is asked for by its contents, so a new release never mixes with yesterday's copy. */
const V = typeof RELEASE === 'string' ? '?v=' + RELEASE : ''
export async function get(url, tries = 4) {
  for (let i = 1; ; i++) {
    let stop = new AbortController(), timer, alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), HALT) }
    try {
      alive(); let r = await fetch(url + V, { signal: stop.signal }); if (!r.ok) throw Error(url + ' ' + r.status)
      if (!r.body?.getReader) { let b = await r.blob(); clearTimeout(timer); return b }
      let parts = [], reader = r.body.getReader(); for (;;) { let { done, value } = await reader.read(); if (done) break; alive(); parts.push(value) }
      clearTimeout(timer); return new Blob(parts, { type: r.headers.get('content-type') || '' })
    } catch (e) { clearTimeout(timer); if (i >= tries) throw e; await new Promise(ok => setTimeout(ok, 500 * i)) }
  }
}
/** Said on the loading screen, where a tap tries again. */
export function cannotOpen(why, then = () => location.reload()) {
  let l = document.querySelector('#load'); l.classList.remove('gone'); l.innerHTML = `<p>${why}</p>`; l.style.pointerEvents = 'auto'; l.onclick = then
}
