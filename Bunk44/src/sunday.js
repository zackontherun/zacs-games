// Two views of the same table. All movement uses story time, including the
// falling drops, so the reveal stays with the sound across pauses and skips.
import { clock } from './clock'
let scene
export function clearDinner() {
  scene?.canvas.remove()
  scene = null
}
export function prepareDinner() {
  clearDinner()
  const canvas = document.createElement('canvas')
  canvas.style.pointerEvents = 'none'
  canvas.setAttribute('aria-hidden', 'true')
  const c = canvas.getContext('2d')
  if (!c) return
  const shot = scene = { canvas, c, start: Infinity, cut: Infinity, hits: [] }
  fetch('assets/sunday.webp?v=' + RELEASE).then(r => r.blob()).then(async blob => {
    if (scene !== shot) return
    const img = new Image(), url = URL.createObjectURL(blob)
    try {
      img.src = url
      await img.decode()
      if (scene !== shot) return
      shot.img = img
      document.querySelector('#white').before(canvas)
    } finally { URL.revokeObjectURL(url) }
  }).catch(() => {}) // Original captions and sound still tell the whole story.
}
export function showMeal() { if (scene) scene.start = clock.now }
export function underChair() { if (scene) scene.cut = clock.now }
export function impact() { scene?.hits.push(clock.now) }

export function drawDinner() {
  if (!scene?.img || clock.now < scene.start) return
  const { canvas, c, img, start, cut, hits } = scene
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (!w || !h) return
  const d = Math.min(devicePixelRatio, 1.75, 1600 / Math.max(w,h))
  if (canvas.width !== Math.round(w*d)) canvas.width = Math.round(w*d)
  if (canvas.height !== Math.round(h*d)) canvas.height = Math.round(h*d)
  const t = clock.now - start, floor = clock.now >= cut
  const size = Math.max(w,h), x = (w-size)/2, y = floor ? Math.max(h-size, .52*h-.70*size) : (h-size)*.46
  c.setTransform(d,0,0,d,0,0)
  c.fillStyle = '#000'
  c.fillRect(0,0,w,h)
  c.globalAlpha = Math.min(1,t*1.6)
  const side = img.width
  c.drawImage(img,1,floor ? side+1 : 1,side-2,side-2,x,y,size,size)
  c.globalAlpha = 1
  c.save()
  c.translate(x,y)
  c.scale(size/1000,size/1000)
  if (!floor) {
    // Thin, drifting steam above the hot dish. His rice stays untouched.
    for (let j=0;j<5;j++) {
      const a = (t*.26+j*.2)%1
      for (let k=0;k<9;k++) {
        const u=a+k*.018
        if (u>1) break
        const px=412+39*j+18*Math.sin(u*6+t+j), py=465-210*u
        const g=c.createRadialGradient(px,py,0,px,py,18+u*36)
        g.addColorStop(0,'rgba(255,235,198,'+.034*Math.sin(u*Math.PI)+')')
        g.addColorStop(1,'rgba(255,235,198,0)')
        c.fillStyle=g
        c.fillRect(px-55,py-55,110,110)
      }
    }
  } else {
    const a=clock.now-(hits[hits.length-1] ?? cut)
    const delay=hits.length ? 1.05-hits.length*.1 : .44
    const f=1-(delay-a)/.32
    if (hits.length<5 && f>=0 && f<1) {
      c.fillStyle='rgba(246,229,191,.85)'
      c.beginPath()
      c.ellipse(550,152+551*f*f,2.1,3+13*f,0,0,Math.PI*2)
      c.fill()
    }
    for (const hit of hits) for (let j=0;j<3;j++) {
      const age=(clock.now-hit-j*.095)/.82
      if (age<0 || age>1) continue
      const r=4+112*Math.sqrt(age)
      for (const k of [0,1]) {
        c.beginPath()
        c.ellipse(550,703+k*2,r,.24*r,0,0,Math.PI*2)
        c.strokeStyle=k?'#ffe6b8':'#160c04'
        c.globalAlpha=(1-age)*.76
        c.lineWidth=1.7
        c.stroke()
      }
    }
  }
  c.restore()
  const shade=c.createLinearGradient(0,h*.66,0,h)
  shade.addColorStop(0,'transparent')
  shade.addColorStop(1,'rgba(0,0,0,.92)')
  c.fillStyle=shade
  c.fillRect(0,0,w,h)
}
