// The last page. It says what happened, and which choice did it.
import { G, saved, save, ENDINGS } from './state'
import { eyes, showMark, clearUi, hooks } from './ui'
const $ = q => document.querySelector(q)
let title = () => {}
export const setNight = f => { title = f }
const PAGE = {
  wrong: ['The wrong Ravi', 'On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.', 'You believed the one beside you, and pulled the wire out.'],
  nobody: ['Nobody went looking', 'He shouted for me two times at the drain. He called me two times on the phone. I heard him every time.', 'You put the phone down both times.'],
  present: ['All present', 'On Monday they opened the range and found him. That phone has only one wire. It can’t get a wrong number.', 'You let him answer the phone, both times.'],
  both: ['Both of us', 'He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.', 'You only got Sergeant the second time Ravi called.'],
  seven: ['Seven at roll call', 'Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.', 'You got Sergeant the first time Ravi called.']
}
export function finish(how) {
  if (G.ended) return; G.ended = true; const [h, p, why] = PAGE[how]; saved.nights++; if (ENDINGS.includes(how) && !saved.found.includes(how)) saved.found.push(how); saved.resume = { at: 'phone', tin: !!G.tin }; save(); showMark(false)
  const s = $('#outcome'); s.querySelector('h1').textContent = h; s.querySelector('p').textContent = p; s.querySelector('aside').textContent = why; $('#archive').textContent = ENDINGS.includes(how) ? 'ENDING ' + saved.found.length + ' OF ' + ENDINGS.length + ' FOUND' : 'BUNK 44'; s.hidden = false; s.scrollTop = 0; s.querySelector('#retry').focus({ preventScroll: true })
}
const leave = f => () => { $('#outcome').hidden = true; f() }
$('#retry').onclick = leave(() => { saved.resume = { at: 'phone', tin: true }; save(); title(); go() })
$('#bunkAgain').onclick = leave(() => { saved.resume = { at: 'bunk' }; save(); title(); go() })
$('#full').onclick = leave(() => { saved.resume = null; save(); title(); go() })
const go = () => hooks.begin?.()
