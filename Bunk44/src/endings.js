// The last page. It says what happened, and which choice did it.
import { G, saved, save, startOver, bank, ENDINGS, CLUES } from './state'
import { note } from './log'
import { eyes, showMark, clearUi, hooks } from './ui'
const $ = q => document.querySelector(q)
let title = () => {}
export const setNight = f => { title = f }
const PAGE = {
  wrong: ['The wrong Ravi', 'On Monday they opened the range and found Ravi. His mum said that was impossible. He’d just been home for dinner. In our bunk, his bed was empty. It was soaking wet.', 'You believed the one beside you, and pulled the wire out.'],
  nobody: ['Nobody went looking', 'He shouted for me twice, and he called me twice. I heard him every time.', 'You put the phone down both times.'],
  present: ['All present', 'On Monday they opened the range and found Ravi. In our bunk, his bed was empty and soaking wet. That phone had one wire. It could never have been a wrong number.', 'You let him answer the phone, both times.'],
  both: ['Both of us', 'Sergeant went back for his buddy after nine years. I went back for mine after nearly three hours. We were both too late.', 'You only got Sergeant the second time Ravi called.'],
  seven: ['Seven at roll call', 'Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.', 'You got Sergeant the first time Ravi called.']
}
/** The same ending can be reached knowing, guessing, or without asking. */
const ROUTE = { match: ' By then you knew which one was Ravi, because of the match.', asked: ' You’d asked them both, and only one of them sounded like Ravi.', none: ' You never asked them anything first.' }
/** One thing he still wonders about: something you have not tried, never which choice was right. And where to go back to for it. */
function wonder(how) {
  const did = id => saved.ways.includes(id), had = id => saved.found.includes(id), asked = G.askedBefore || G.asked?.size || G.caught
  const first = { wrong: asked ? null : ['You never asked either of them anything.', 'retry'], nobody: asked || G.first === 'let' ? null : ['You never asked either of them anything.', 'retry'], present: G.thrice ? ['Sergeant asked you three times. You could have told him the truth.', 'retry'] : ['You were awake both times. You could have climbed down.', 'retry'], both: [G.first === 'let' ? 'You were awake the first time it rang. You could have climbed down.' : G.forcedDown ? 'The first time, Rahim stopped you. You could have fought harder.' : 'You only believed Ravi the second time he called.', 'retry'] }[how]
  if (G.lost) return ['Ravi was right next to you. You could have fought harder.', 'rangeAgain']
  return first || [
    [!did('match'), 'You still had your match. You never asked about his.', 'retry'], [!did('tin'), 'You never opened the tin in Ravi’s locker.', 'bunkAgain'], [!did('third'), 'There was one door you never tried.', 'bunkAgain'],
    [!had('present'), 'He offered to answer the phone for you. What would he have said?', 'retry'], [!had('wrong') && !had('nobody'), 'What if you’d believed the one next to you?', 'retry'], [!had('both'), 'What if Ravi had to call you twice?', 'retry']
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
function lastCalls() {
  if (G.waited) return ['I held on until I couldn’t hear him breathing. I never called for anybody.', 'The second time, you stayed on the line and said nothing.']
  if (G.first === 'let') return ['He called twice. The first time, I let someone else answer. The second time, I heard him beg me to stay.', 'You let him take the first call and hung up on the second.']
  if (G.missedSecond) return ['I can still hear that phone ringing. I waited for it to stop.', G.forcedDown ? 'He ended the first call. You let the second one ring.' : 'You hung up once and let the second call ring.']
  if (G.forcedDown) return ['The first time, he cut the line. The second time, I put the phone down myself.', 'He ended the first call. You ended the second.']
  return PAGE.nobody.slice(1)
}
export function finish(how) {
  if (G.ended) return; G.ended = true; const [h] = PAGE[how], [p, why] = how === 'present' && G.thrice ? ['The medic went to the hut and found nobody. On Monday they found Ravi, hidden behind the sandbags. In our bunk, his bed was empty and soaking wet.', 'You told Sergeant three times that Ravi was here.'] : how === 'nobody' ? lastCalls() : how === 'both' && G.lost ? ['Sergeant went back for his buddy after nine years. I went back the same night, but I was still too slow. We were both too late.', 'You got Sergeant the first time Ravi called. In the dark, Rahim stopped you ' + (G.honest ? 'three times' : 'twice') + ', and Ravi ran out of time.'] : how === 'seven' && (G.slow || G.again) ? ['Ravi was in hospital for two months. He still limps. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.', PAGE.seven[2] + (G.drain ? ' At the range you followed the wrong voice, and he waited longer.' : G.slow ? (G.slowBy === 'grip' ? ' At the range you let go of his hand, and he waited longer.' : G.slowBy === 'run' ? ' At the range you stood still, and he waited longer.' : ' In the dark Rahim stopped you once, and Ravi waited longer.') : G.again === 'wait' ? ' But you took so long on the phone that he blacked out.' : ' But you told Sergeant he was here a second time, and he waited longer.')] : PAGE[how].slice(1); saved.nights++; if (ENDINGS.includes(how) && !saved.found.includes(how)) saved.found.push(how); saved.resume = { at: 'phone', tin: !!G.tin }; save(); const all = bank(how); showMark(false)
  const s = $('#outcome'); illustrate(s,how); s.querySelector('h1').textContent = h; s.querySelector('p').textContent = p; s.querySelector('aside').textContent = why + (how === 'seven' && ROUTE[G.how] || '') + (how === 'seven' && G.honest ? ' At the track you’d told Sergeant you couldn’t see Ravi, so he believed you faster.' : ''); const saw = Object.keys(CLUES).filter(k => G.noticed?.has(k)), [say, to] = wonder(how); $('#clues').hidden = !saw.length; $('#clues ul').innerHTML = saw.map(k => `<li>${CLUES[k]}</li>`).join(''); $('#wonder').textContent = say; $('#rangeAgain').hidden = !G.lost; for (const b of s.querySelectorAll('button')) b.classList.toggle('next', b.id === to); note('end', { how, route: G.how, late: !!G.late, saw, ways: [...saved.ways] }); $('#archive').textContent = ENDINGS.includes(how) ? 'ENDING ' + all + ' OF ' + ENDINGS.length + ' FOUND' : 'BUNK 44'; s.hidden = false; s.scrollTop = 0; s.querySelector('#' + to).focus({ preventScroll: true })
}
const leave = f => () => { $('#outcome').hidden = true; f() }
$('#rangeAgain').onclick = leave(() => { saved.resume = { at: 'range', late: false, first: G.first, knows: !!G.knows, tin: !!G.tin, how: G.how || 'none', forcedDown: !!G.forcedDown }; save(); title(); go() })
$('#retry').onclick = leave(() => { saved.resume = { at: 'phone', tin: true }; save(); title(); go() })
$('#bunkAgain').onclick = leave(() => { saved.resume = { at: 'bunk' }; save(); title(); go() })
$('#full').onclick = leave(() => { startOver(); title(); go() })
const go = () => hooks.begin?.()
