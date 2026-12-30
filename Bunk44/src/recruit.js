// Identity is independent of pose and animation. All measurements in metres.
// Local coordinates: x along the eyes, y up the forehead, +z out of the face.
import { Mesh, BufferGeometry, BufferAttribute, Vector3, Matrix3 } from 'three'
const v = (...xyz) => new Vector3(...xyz)
export const ravi = {
  texture: 'assets/ravi-face.webp',
  // Normalised image coordinates, with the origin at the top left.
  eyes: [.504,.453,.136], mouth: [.509,.744,.097],
  jaw: 1.11, cheek: 1.035, chin: .004, nose: 1.09, brow: .002,
  skin: [.94,.86,.79], hair: [.019,.013,.012], hairline: .063,
  shirt: [.69,.79,.68], build: 1.045, fingerCurl: .92
}
// Each frame is calibrated against the packed CC0 mesh before animation.
export const frames = {
  sit: [[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],
  lean: [[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],
  fallen: [[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.050]],
  slump: [[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],
  door: [[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]
}
export function axesFor([mid,neck,side,front]) {
  const x=v(...side).normalize(), y=v(...front).cross(x).normalize(), z=x.clone().cross(y)
  return { origin:v(...mid), pivot:v(...neck), axes:new Matrix3().set(x.x,y.x,z.x,x.y,y.y,z.y,x.z,y.z,z.z) }
}
const ramp = (lo,hi,x) => { const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo))); return t*t*(3-2*t) }

// Identify the head, fatigues and hands by connected surface, not atlas colours.
// UV seams duplicate positions, so weld only for classification, never for rendering.
function parts(g) {
  const a=g.attributes.position, index=g.index.array, parent=new Uint32Array(a.count), seam=new Map()
  const root=i=>{while(parent[i]!==i) i=parent[i]=parent[parent[i]]; return i}
  for(let i=0;i<a.count;i++){
    const key=Math.round(a.getX(i)*1e4)+','+Math.round(a.getY(i)*1e4)+','+Math.round(a.getZ(i)*1e4)
    if(!seam.has(key)) seam.set(key,i)
    parent[i]=seam.get(key)
  }
  for(let i=0;i<index.length;i+=3){
    const r=root(index[i])
    parent[root(index[i+1])]=r
    parent[root(index[i+2])]=r
  }
  const groups=new Map()
  for(let i=0;i<a.count;i++){
    const r=root(i)
    if(!groups.has(r)) groups.set(r,{count:0,at:v()})
    const part=groups.get(r)
    part.count++; part.at.add(v().fromBufferAttribute(a,i))
  }
  for(const group of groups.values()) group.at.divideScalar(group.count)
  const sorted=[...groups.values()].sort((a,b)=>b.count-a.count)
  return { at:i=>groups.get(root(i)), cloth:sorted[0], head:sorted[1] }
}

// Frames for the jacket (independent of the head looking up or down).
const shirts = {
  sit: [[.116,.559,.14],45,.104], lean: [[.118,.488,.152],45,.13],
  fallen: [[.012,.65,0],90,.087], door: [[.019,1.313,.095],0,.095],
  slump: [[0,.485,-.225],180,.10]
}
const up=v(0,1,0)
function jacket(mesh,pose) {
  const [at,yaw,front]=shirts[pose], origin=v(...at), angle=yaw*Math.PI/180
  const local=point=>point.clone().sub(origin).applyAxisAngle(up,-angle)
  if(pose==='slump') return local
  // Separate folded panels. The outside edge rolls down towards the chest.
  const pos=[], uv=[], idx=[], anatomy=[]
  for(const sign of [-1,1]){
    const start=pos.length/3
    for (let row=0;row<=6;row++) for(let col=0;col<=6;col++){
      const t=row/6,u=col/6
      const x=sign*(.01+.049*t+u*(.052-.018*t))
      const y=.032*t-.062*u*(1-t)-.018*u*t
      const z=front-.076*t*t+.011*Math.sin(u*Math.PI)-.014*u*t+.002
      const pt=v(x,y,z).applyAxisAngle(up,angle).add(origin)
      pos.push(...pt.toArray()); uv.push(u,t); anatomy.push(x,y,z,4)
      if(row && col) {
        const k=start+row*7+col
        idx.push(k-8,k-7,k,k-8,k,k-1)
      }
    }
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('prop',new BufferAttribute(new Float32Array(pos.length/3*4),4))
  g.setAttribute('anatomy',new BufferAttribute(new Float32Array(anatomy),4))
  g.setIndex(idx); g.computeVertexNormals()
  const collar=new Mesh(g,mesh.material)
  collar.name='folded collar'; collar.layers.mask=mesh.layers.mask; mesh.add(collar)
  return local
}

// Distal finger motion in palm space. Preserve the pinch around the cigarette.
const palms = [
  [[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],
  [[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]
].map(([c,x,y])=>({c:v(...c),x:v(...x),y:v(...y),z:v(...x).cross(v(...y)).normalize()}))
function relax(p,id,amount) {
  const {c,x,y,z}=palms[id], q=p.clone().sub(c), span=q.dot(y)
  const knuckle=ramp(-.006,.075,q.dot(x))
  const bend=amount*knuckle*(id ? 1 : .16+.84*ramp(.012,.043,span))
  p.addScaledVector(z,-.034*bend).addScaledVector(x,-.021*bend).addScaledVector(y,-.26*span*knuckle)
  // Thumb comes in toward the side of the index finger.
  const thumb=(1-ramp(-.061,-.034,span))*(1-ramp(-.01,.013,q.dot(x)))
  p.addScaledVector(y,.023*thumb*amount).addScaledVector(x,.012*thumb*amount)
}

// Bind once to a fresh pose. Store the pre-sculpt landmarks on the mesh so the
// material follows the cheek, lips and jaw through the existing vertex animation.
const originals = new WeakMap()
export function fitRecruit(mesh, pose, profile, texture) {
  const {geometry:g,material:m}=mesh, a=g.attributes.position
  if (originals.has(g)) throw Error('Use makeRecruit for a second character')
  originals.set(g,{pose, positions:a.array.slice()})
  const {origin,axes}=axesFor(frames[pose]), inverse=axes.clone().transpose()
  const shirtLocal=jacket(mesh,pose)
  const group=parts(g), data=new Float32Array(a.count*4), p=v(), local=v(), delta=v()
  for(let i=0;i<a.count;i++){
    p.fromBufferAttribute(a,i)
    local.copy(p).sub(origin).applyMatrix3(inverse)
    const {x,y,z}=local, side=Math.abs(x), piece=group.at(i)
    let surface=0
    if(piece===group.head){
      surface=1
      const jaw=ramp(.04,.096,-y), front=ramp(-.068,.008,z), bridge=1-ramp(.009,.023,side)
      const chin=jaw*(1-ramp(.012,.048,side))
      const width=(profile.jaw-1)*jaw+(profile.cheek-1)*(1-ramp(.015,.062,Math.abs(y+.033)))
      delta.set(x*width,-profile.chin*chin,profile.chin*chin+
        (profile.nose-1)*Math.max(0,z-.018)*bridge*(1-ramp(.03,.05,Math.abs(y+.032)))+
        profile.brow*(1-ramp(.006,.021,Math.abs(y-.02))))
      p.addScaledVector(delta.applyMatrix3(axes),front*ramp(-.142,-.112,y))
    } else if(piece===group.cloth){
      surface=2
      // Add volume to the jacket at the shoulders and break up the smooth cloth.
      local.copy(shirtLocal(p))
      const shoulder=(1-ramp(.12,.22,Math.abs(local.y+.09)))*(1-ramp(.16,.25,Math.abs(local.x)))*(1-ramp(.13,.21,local.z))
      const crease=.0028*Math.sin(162*local.y+19*local.x+1.5*Math.sin(44*local.x))
      delta.set(local.x*(profile.build-1),0,crease)
      p.addScaledVector(delta.applyAxisAngle(up,shirts[pose][1]*Math.PI/180),shoulder)
    } else if(pose==='sit' && piece.count>550 && piece.at.z>.32){
      surface=5
      relax(p, piece.at.y < .3 ? 1 : 0, profile.fingerCurl)
    } else if (piece.count>500 && piece.count<1300 && pose!=='slump') {
      surface=5
    } else if(piece.count<100 && Math.abs(y)<.042 && side<.068 && z>-.02) {
      surface=3
      // the old eyebrows: his face has its own now, so these stay under the skin
      if(delta.copy(piece.at).sub(origin).applyMatrix3(inverse).y>.014) p.addScaledVector(delta.set(0,0,-.022).applyMatrix3(axes),1)
    }
    a.setXYZ(i,p.x,p.y,p.z)
    data.set([local.x,local.y,local.z,surface],4*i)
  }
  a.needsUpdate=true
  g.computeBoundingSphere()
  g.setAttribute('anatomy',new BufferAttribute(data,4))
  m.defines.RECRUIT=1
  Object.assign(m.uniforms,{
    portrait:{value:texture}, eyeMap:{value:v(...profile.eyes)}, mouthMap:{value:v(...profile.mouth)},
    complexion:{value:v(...profile.skin)}, crop:{value:v(...profile.hair)}, hairline:{value:profile.hairline},
    fabric:{value:v(...profile.shirt)}
  })
  m.needsUpdate=true
}


// Copies share the room lights and loaded maps. Each character has its own shape,
// facial controls, wardrobe, visible hands and material. Only allocate on demand.
export function makeRecruit(source, changes={}, texture=source.material.uniforms.portrait?.value) {
  const rest=originals.get(source.geometry)
  if (!rest || !texture) throw Error('A fitted recruit and a face texture are required')
  const g=source.geometry.clone()
  g.attributes.position.array.set(rest.positions)
  g.setDrawRange(0,g.index.count)
  const original=source.material
  const m=new original.constructor({
    glslVersion:original.glslVersion, vertexShader:original.vertexShader,
    fragmentShader:original.fragmentShader, defines:{...original.defines},
    side:original.side, uniforms:{...original.uniforms}
  })
  for (const key of ['gaze','gesture','focus','expression','offer']) {
    if (m.uniforms[key]) m.uniforms[key]={value:new Float32Array(m.uniforms[key].value.length)}
  }
  m.uniforms.probe={value:original.uniforms.probe.value.clone()}
  m.uniforms.gain={value:original.uniforms.gain.value}
  const copy=new Mesh(g,m)
  copy.layers.mask=source.layers.mask
  copy.position.copy(source.position)
  copy.quaternion.copy(source.quaternion)
  fitRecruit(copy,rest.pose,{...ravi,...changes},texture)
  return copy
}
