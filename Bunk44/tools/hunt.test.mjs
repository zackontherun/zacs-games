// node tools/hunt.test.mjs
import assert from 'node:assert/strict'
import {startHunt,advance,sound} from '../src/hunt.js'

const routes = {
  wait: ['gone'],
  follow: ['turn','rush','listen','safe','gone'],
  noise: ['turn','turn','rush','caught'],
  push: ['turn','rush','caught'],
  flee: ['turn','turn','rush','shelter']
}
for (const hz of [20,30,60,120]) for(const [route,expected] of Object.entries(routes)){
  let h=startHunt(), x=.3, events=[]
  for(let frame=0;frame<28*hz;frame++){
    const t=frame/hz, last=x
    if(t>2 && route!=='wait' && t<=5) x=.3-8.05*(t-2)/3
    if(route==='push' && t>=5) x=-7.75-6.1*Math.min(1,(t-5)/3)
    if(route==='flee' && t>=6) x=-7.75+6.4*Math.min(1,(t-6)/3)
    if(route==='flee' && t>=9) { events.push('shelter'); break } // walk('open') ends the encounter on crossing 44
    if(['noise','flee'].includes(route) && frame===Math.round(5.25*hz)) sound(h,x,true)
    advance(h,1/hz,x,Math.abs(x-last)>.001)
    if(h.event){events.push(h.event);h.event=null}
  }
  assert.deepEqual(events,expected,route+' at '+hz+'Hz')
}
console.log('20 corridor scenarios passed')
