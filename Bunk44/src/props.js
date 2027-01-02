// Things the new story needs in the room: two more doors, a tin of tarts, a pair of boots, one telephone wire, one drop of water.
import { AlwaysDepth, Mesh, Group, AdditiveBlending } from 'three'
import { scene, obj, quad, geometry, mat, flatMat, U } from './gfx'
import { V } from './world'
import * as paper from './paper'
import { tube } from './match'
import { saved } from './state'
const { sin, cos, PI, exp, abs, min, max } = Math
export const P = { third: null, thirdTo: 0, tin: null, lid: 0, lidTo: 0, boots: null, wire: null, cut: false }
const board = (c, probe) => mat({ tex: paper.tex(c), pic: true, live: 1, probe })
/** A flush door in a side wall. side -1: the left wall, 1: the right. */
function sideDoor(side, z, art, frame) {
  const g = new Group(), w = .86, h = 2.03, x = side * 2.985, probe = [.05, .16, .30]
  const jamb = new Mesh(quad(w + .16, h + .09), board(frame, probe)); jamb.position.set(x, (h + .09) / 2, z); jamb.rotation.y = -side * PI / 2; scene.add(jamb)
  const leaf = new Mesh(quad(w, h), board(art, probe)); leaf.position.set(-w / 2, h / 2, 0); g.add(leaf)
  g.position.set(x - side * .012, 0, z - side * w / 2 * -1); g.rotation.y = -side * PI / 2; scene.add(g); g.leaf = leaf; g.jamb = jamb; g.base = g.rotation.y; return g
}
const DARK = `float hr(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float h(float p){return fract(sin(p*127.1)*43758.5);}
float f1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=i.x+i.y*57.;return mix(mix(h(a),h(a+1.),f.x),mix(h(a+57.),h(a+58.),f.x),f.y);}
float f2(vec2 p){return f1(p)*.55+f1(p*2.1+3.7)*.30+f1(p*4.3+9.1)*.15;}
void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7,x=P.z*(88.+47.*float(i)),c=floor(x),y=P.y*(1.1/k)+time*(6.+float(i)*1.4)+h(c+float(i)*31.)*7.,r=mod(floor(y),61.);a+=.55*step(.74,hr(c*1.7+r*13.+float(i)*7.))*smoothstep(.5,.0,abs(fract(x)-.5)*k*1.6)*fract(y)*(1.-fract(y))*3.;}
float day=smoothstep(.0,1.,dawn),rainy=smoothstep(.98,.6,dawn);vec2 Q=vec2(P.z,P.y);
// a camera set for a dark room: the morning outside is hazy and a little too bright
float far=1.34+.16*f2(vec2(Q.x*2.2,1.))+.10*f2(vec2(Q.x*9.,3.)),near=1.12+.42*f2(vec2(Q.x*3.1+4.,7.))+.16*f2(Q*vec2(19.,15.));
vec3 sky=mix(vec3(.78,.70,.50),vec3(.44,.50,.52),smoothstep(1.2,2.05,Q.y))+vec3(.5,.36,.16)*exp(-length(vec2(Q.x-1.62,Q.y-1.55))*2.6);
float leaf=f2(Q*vec2(46.,38.));vec3 trees=mix(vec3(.030,.040,.018),vec3(.13,.15,.055),leaf*leaf)+vec3(.12,.10,.05)*smoothstep(.95,1.5,Q.y);
trees*=mix(1.,.55,step(.80,f2(vec2(Q.x*26.,2.)))*smoothstep(1.15,1.0,Q.y));
float g=max(.02,.93-Q.y);vec2 G=vec2((Q.x-1.36)/g,1./g);vec3 land=mix(vec3(.20,.19,.085),vec3(.36,.33,.17),f2(G*vec2(7.,2.6)));land=mix(land,vec3(.52,.50,.40),.55*smoothstep(.62,.80,f2(G*vec2(1.3,.55)+3.)));land=mix(land,vec3(.38,.36,.30)*(.85+.3*f2(Q*60.)),smoothstep(.20,.17,Q.y));
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`
function cylinder(r, h, tex, probe, top) {
  const n = 28, p = [], N = [], u = [], I = []
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI; for (const y of [0, h]) { p.push(sin(a) * r, y, cos(a) * r); N.push(sin(a), 0, cos(a)); u.push(i / n, y / h) } if (i) { const k = i * 2; I.push(k - 2, k, k - 1, k - 1, k, k + 1) } }
  const f = a => new Float32Array(a), side = new Mesh(geometry(f(p), f(N), f(u), new Uint8Array(p.length / 3 * 4).fill(255), new Uint16Array(I)), board(tex, probe))
  if (top) { const t = new Mesh(quad(r * 2, r * 2), board(top, probe)); t.rotation.x = -PI / 2; t.position.y = h * .84; side.add(t); side.top = t }
  return side
}
export function buildProps() {
  P.third = sideDoor(-1, 1.36, paper.door(true), paper.jamb()); sideDoor(1, 1.46, paper.door(false), paper.jamb())
  const out = new Mesh(quad(.86, 2.03), flatMat(DARK)); out.position.set(-2.976, 1.015, 1.36); out.rotation.y = PI / 2; out.visible = false; scene.add(out); P.out = out
  // whoever walks out through it goes on being seen: past the picture, the way is clear
  const hole = P.hole = new Mesh(quad(.86, 2.03), flatMat('void main(){o=vec4(0.);gl_FragDepth=.99999;}', null, { colorWrite: false, depthFunc: AlwaysDepth })); hole.position.copy(out.position); hole.rotation.copy(out.rotation); hole.renderOrder = 2; hole.visible = false; scene.add(hole)
  // the first sun this doorway has ever let in
  P.sun = new Mesh(quad(2.3, 1.5), flatMat('uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}', { k: { value: 0 } }, { transparent: true, depthWrite: false, blending: AdditiveBlending })); P.sun.rotation.x = -PI / 2; P.sun.position.set(-1.80, .012, 1.36); P.sun.renderOrder = 2; P.sun.visible = false; scene.add(P.sun)
  // the tin stands on the shelf in his locker
  const tin = P.tin = cylinder(.068, .150, paper.tin(), [.10, .10, .35], paper.tarts()); tin.position.set(-.93, 1.553, .42); tin.rotation.y = -.95; scene.add(tin)
  const lid = P.lidMesh = cylinder(.070, .014, paper.lid(), [.12, .10, .35], paper.lid(true)); tin.add(lid); lid.position.y = .148
  // his boots, by the bed, full of water
  P.boots = new Group()
  for (const [x, a] of [[0, .12], [.15, -.05]]) {
    const b = new Mesh(obj.strayboot.geometry, mat({ atlas: 'C', live: 1, out: false, gain: .17, probe: [.10, .10, .30] })); b.position.set(x, 0, 0); b.rotation.y = 1.45 + a; P.boots.add(b)
  }
  P.boots.position.set(1.18, 0, 1.80); scene.add(P.boots); P.boots.visible = false
  // where he has been lying
  P.stain = new Mesh(quad(1.55, .66), flatMat(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`, null, { transparent: true, depthWrite: false })); P.stain.rotation.x = -PI / 2; P.stain.position.set(2.02, .578, 2.52); P.stain.renderOrder = 2; P.stain.visible = false; scene.add(P.stain)
  // one wire: down the back of the desk, along the skirting and out under the front door
  const pts = [[1.80, .775, .16], [1.86, .79, .03], [1.86, .05, .025], [1.10, .045, .022], [.52, .045, .022], [.46, .02, .03], [.40, .012, -.05]]; P.wire = new Group()
  for (let i = 1; i < pts.length; i++) { const a = V(...pts[i - 1]), b = V(...pts[i]), d = b.clone().sub(a), t = tube([[0, 0, 0], [0, d.length(), 0]], .0052, [70, 66, 60]); t.position.copy(a); t.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); P.wire.add(t) } scene.add(P.wire)
  // and what is left of it, once somebody has pulled it out of the wall
  const ends = [[1.79, .785, .15], [1.66, .782, .20], [1.55, .782, .33], [1.57, .782, .43], [1.63, .783, .47]]; P.torn = new Group()
  for (let i = 1; i < ends.length; i++) { const a = V(...ends[i - 1]), b = V(...ends[i]), d = b.clone().sub(a), t = tube([[0, 0, 0], [0, d.length() + .003, 0]], i === ends.length - 1 ? .0028 : .0055, i === ends.length - 1 ? [214, 138, 84] : [84, 78, 70]); t.position.copy(a); t.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); P.torn.add(t) } P.torn.visible = false; scene.add(P.torn)
  // somebody's shadow on the third door, for as long as the lightning lasts
  P.shade = new Mesh(quad(1.7, 2.05), flatMat('uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}', { k: { value: 0 } }, { transparent: true, depthWrite: false })); P.shade.position.set(-2.955, 1.03, 1.30); P.shade.rotation.y = PI / 2; P.shade.visible = false; scene.add(P.shade)
  P.drop = new Mesh(quad(.006, .020), flatMat('void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}', {}, { transparent: true, depthWrite: false, blending: AdditiveBlending })); P.drop.visible = false; scene.add(P.drop)
}
export function resetProps() { Object.assign(P, { thirdTo: 0, lidTo: 0, lid: 0, cut: false, falling: null }); P.third.rotation.y = P.third.base; P.third.k = 0; P.out.visible = false; P.wire.visible = true; P.torn.visible = false; P.drop.visible = false; P.shade.on = false; P.boots.visible = false; P.tin.visible = true; P.stain.visible = false }
/** One drop, from a point to a height. */
export const drip = (from, y, done) => { P.falling = { at: from.clone(), v: 0, y, done } }
export function stepProps(dt, cam) {
  if (!P.third) return
  const d = P.third; d.k = (d.k || 0) + (P.thirdTo - (d.k || 0)) * (1 - exp(-dt * 2.2)); d.rotation.y = d.base + d.k * 1.75; P.out.visible = d.k > .01; P.hole.visible = d.k > .5 && !!P.passing; const sun = U.dawn.value > .95 ? d.k : 0; P.sun.visible = sun > .02; P.sun.material.uniforms.k.value = sun
  P.lid += (P.lidTo - P.lid) * (1 - exp(-dt * 7)); P.lidMesh.position.set(.10 * P.lid, .143 + .10 * P.lid, .10 * P.lid); P.lidMesh.rotation.z = -.9 * P.lid; P.lidMesh.visible = P.lid < .8
  const l = min(1, U.flash.value * (saved.sway ? 2.2 : 3.6)); P.shade.visible = !!P.shade.on && l > .02; P.shade.material.uniforms.k.value = l * .76
  const f = P.falling; if (f) { f.v += 9.8 * dt; f.at.y -= f.v * dt; P.drop.visible = true; P.drop.position.copy(f.at); P.drop.quaternion.copy(cam.quaternion); if (f.at.y <= f.y) { P.falling = null; P.drop.visible = false; f.done?.() } }
}
