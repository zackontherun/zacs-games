// The last page. It says what happened, and which choice did it.
import { G, saved, save, ENDINGS, CLUES } from './state'
import { note } from './log'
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
/** The same ending can be reached knowing, guessing, or without asking. */
const ROUTE = { match: ' By then you knew which one was Ravi, because of the match.', asked: ' You weren’t sure which one was Ravi. You shouted anyway.', none: ' You never asked them anything first.' }
/** One thing he still wonders about: something you have not tried, never which choice was right. And where to go back to for it. */
function wonder(how) {
  const did = id => saved.ways.includes(id), had = id => saved.found.includes(id), asked = G.asked?.size || G.caught
  const first = { wrong: asked ? null : ['I never asked either of them anything.', 'retry'], nobody: asked ? null : ['I never asked either of them anything.', 'retry'], present: ['I was awake both times. I could have climbed down.', 'retry'], both: [G.first === 'let' ? 'I was awake the first time it rang. I could have climbed down.' : 'I only believed him the second time he called.', 'retry'] }[how]
  return first || [
    [!did('match'), 'I still had my match. I never thought to ask about his.', 'retry'], [!did('tin'), 'I never looked inside Ravi’s locker.', 'bunkAgain'], [!did('third'), 'There was one door I never tried.', 'bunkAgain'],
    [!had('present'), 'He offered to answer the phone for me. I wonder what he would have said.', 'retry'], [!had('wrong') && !had('nobody'), 'I keep thinking about it. What if I’d believed the one next to me?', 'retry'], [!had('both'), 'If he had to call me twice, would we still have made it?', 'retry']
  ].filter(x => x[0]).map(x => x.slice(1))[0] || ['', 'retry']
}
// Fetch only on reaching an ending. The text and actions work offline
// even if the optional illustration fails to decode.
const frames = { seven:'0% 0%', both:'100% 0%', present:'0% 100%', nobody:'100% 100%', wrong:'50% 100%' }
const pictures = new Map()
function illustrate(s, how) {
  const prev = s.querySelector('.still')
  prev?.remove()
  if (!frames[how]) return
  const still = document.createElement('div')
  still.className = 'still'
  still.setAttribute('aria-hidden','true')
  still.style.backgroundPosition = frames[how]
  const name = how === 'wrong' ? 'sunday' : 'epilogues'
  if (name === 'sunday') still.style.backgroundSize = '100% auto'
  s.querySelector('article').prepend(still)
  if (!pictures.has(name)) pictures.set(name, fetch('assets/' + name + '.webp?v=' + RELEASE)
    .then(r => { if (!r.ok) throw Error(name); return r.blob() })
    .then(blob => URL.createObjectURL(blob)))
  pictures.get(name).then(url => { still.style.backgroundImage = 'url(' + url + ')' })
    .catch(() => { pictures.delete(name); still.remove() })
}
export function finish(how) {
  if (G.ended) return; G.ended = true; const [h, p, why] = PAGE[how]; saved.nights++; if (ENDINGS.includes(how) && !saved.found.includes(how)) saved.found.push(how); saved.resume = { at: 'phone', tin: !!G.tin }; save(); showMark(false)
  const s = $('#outcome'); illustrate(s,how); s.querySelector('h1').textContent = h; s.querySelector('p').textContent = p; s.querySelector('aside').textContent = (how === 'nobody' && G.first === 'let' ? 'You let him answer the first time, and put the phone down the second.' : why) + (how === 'seven' && ROUTE[G.how] || ''); const saw = Object.keys(CLUES).filter(k => G.noticed?.has(k)), [say, to] = wonder(how); $('#clues').hidden = !saw.length; $('#clues ul').innerHTML = saw.map(k => `<li>${CLUES[k]}</li>`).join(''); $('#wonder').textContent = say; for (const b of s.querySelectorAll('button')) b.classList.toggle('next', b.id === to); note('end', { how, route: G.how, late: !!G.late, saw, ways: [...saved.ways] }); $('#archive').textContent = ENDINGS.includes(how) ? 'ENDING ' + saved.found.length + ' OF ' + ENDINGS.length + ' FOUND' : 'BUNK 44'; s.hidden = false; s.scrollTop = 0; s.querySelector('#' + to).focus({ preventScroll: true })
}
const leave = f => () => { $('#outcome').hidden = true; f() }
$('#retry').onclick = leave(() => { saved.resume = { at: 'phone', tin: true }; save(); title(); go() })
$('#bunkAgain').onclick = leave(() => { saved.resume = { at: 'bunk' }; save(); title(); go() })
$('#full').onclick = leave(() => { saved.resume = null; save(); title(); go() })
const go = () => hooks.begin?.()
