// The thing at the drain hears footsteps and knocks. Never read the camera or a microphone.
export function startHunt() {
  return {x:-9.8, target:-13.7, speed:.74, state:'lure', age:0, calls:0, listen:0, quiet:0}
}
export function sound(h, x, loud=false) {
  if (!h || h.state==='gone' || h.state==='caught') return
  if (h.state==='lure' && !loud && x>-3.4) return
  if (loud && !h.calls) {h.calls++; h.state='turn'; h.event='turn'; h.listen=2.8}
  h.target=x
  h.quiet=0
  if (h.state !== 'rush' && h.state !== 'turn') {
    h.state='turn'
    h.listen = 2.15
    h.event='turn'
  }

}
export function advance(h, dt, x, walking) {
  h.age+=dt
  h.quiet+=dt
  if (h.state==='gone' || h.state==='caught') return
  if (walking && h.state!=='retreat') sound(h,x)
  if (h.state==='turn') {
    h.listen-=dt
    if (h.listen>0) return
    h.state='rush'; h.event='rush'
  }
  if (h.state==='rush') {
    const gap=Math.abs(h.x-x)
    if (gap<1.1 && (walking || h.calls>0 && h.quiet<6)) {
      h.state='caught'; h.event='caught'; return
    }
    if ((!h.calls || h.quiet>6) && h.quiet>1.1 && Math.abs(h.x-h.target)<2.1) {
      h.state='listen'; h.listen=3.6; h.event='listen'
    }
  }
  if (h.state==='listen') {
    h.listen-=dt
    if (h.listen>0) return
    h.target=-16; h.state='retreat'; h.event='safe'
  }
  h.speed=h.state==='rush' ? Math.min(3.4,2.02+.6*h.calls) : h.state==='retreat' ? 1.95 : .74
  if (h.state==='lure' && h.age>11) {h.target=-16;h.state='retreat'}
  h.x+=Math.sign(h.target-h.x)*Math.min(Math.abs(h.target-h.x),dt*h.speed)
  if (h.state==='retreat' && h.x<=-15.8) {h.state='gone'; h.event='gone'}
}
