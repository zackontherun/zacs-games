import {cam,scene as S,canvas,render,resize,clamp,smooth,project} from './render'
import {rec,fan,door,handle,bolt,shadow,led,figure,head} from './space'
const $=x=>document.querySelector(x),play=$('#start'),pause=$('#pause'),cover=$('section'),caption=$('#words')
const {sin,cos,PI,abs,min,max}=Math,mix=(a,b,k)=>a+(b-a)*k
let ctx,master,buf={},src=[],mode='ready',t=-1,last=0,phase=0,real=true,drag,hold=0,opening=0,pan=0,tilt=0,choice='',when=0,hit=-10,pulse=-1,ready,echo=[],muted=false
let files=['watch','roll-call','door','sandal','air','rain','breath'],raw=files.map(k=>fetch(k+'.mp3').then(r=>r.arrayBuffer()).catch(()=>null))
const sounds={ring:[0,30.646,1.64],pick:[0,27.75,.88],knock:[0,28.79,.305],slide:[0,29.246,1.25],phone:[1,33.43,3.11],outside:[1,27.12,3.18],lee:[0,15.44,3.17],found:[1,48.94,1.4],lost:[1,66.56,5.85],present:[1,15.78,1.63],wait:[1,72.53,7.7],shut:[1,57.43,9],door:[2],step:[3],air:[4],rain:[5],breath:[6]}
function sound(k,g=1,p=0,rate=1,filter=12000){
 let [i,a,d]=sounds[k];if(!buf[i])return
 let s=ctx.createBufferSource(),vol=ctx.createGain(),eq=ctx.createBiquadFilter()
 s.buffer=buf[i];s.playbackRate.value=rate;s.loop=i===4||i===5
 eq.frequency.value=filter;vol.gain.value=g;s.connect(eq);eq.connect(vol)
 if(ctx.createStereoPanner){let pan=ctx.createStereoPanner();pan.pan.value=p;vol.connect(pan);pan.connect(master)}else vol.connect(master)
 if(d)s.start(0,a,d);else s.start();src.push(s)
}
function stop(){for(let s of src)s.stop();src=[]}
function words(id='',line=''){
 let name={phone:'Duty phone',door:'Outside',me:'You',thought:''}[id]||''
 caption.dataset.side=id;caption.innerHTML=line?'<b>'+name+'</b>'+line:''
}
function strike(){hit=t;sound('knock',.96,-.24,.69,1200)}
let events=[],index
function run(){
 stop();t=0;mode='run';real=Math.random()<.5;choice='';last=0;drag=null;pan=tilt=hold=opening=0;hit=-10;echo=[];pulse=-1
 cover.hidden=true;pause.hidden=false;words();index=0
 let copy=real?'phone':'door'
 function repeat(side){
 sound('lee',1,side==='me'?0:side==='phone'?.68:-.52,1,side==='me'?11000:side==='phone'?2900:2100)
 words(side,'“Ravi? Then who’s at my door?”')
 }
 events=[
 [0,()=>{sound('air',.19,-.25);sound('rain',.17,.33);sound('ring',.28,.68)}],
 ...[.37,.91,1.44,1.98,2.47].map((time,i)=>[time,()=>sound('step',.24,i%2?.26:-.26,.76+i*.022,1600)]),
 [2.69,()=>sound('pick',.8,.4)],
 [3.51,()=>{sound('phone',1.27,.62,1,3230);words('phone','“Lee? It’s Ravi. I’m still at the range.”')}],
 [6.77,()=>{words();strike()}],[7.11,strike],
 [7.55,()=>{sound('outside',1.16,-.42,1,2600);words('door','“Lee. It’s Ravi. Open lah.”')}],
 [10.81,()=>repeat('me')],[14.04,()=>words()],[14.53,()=>repeat(copy)],
 [17.76,()=>{words('thought','That’s my voice.');sound('breath',.42)}],
 [19.32,()=>{words();strike()}],[19.65,strike],[21.2,()=>finish('idle')]
 ]
}
function finish(how){
 if(choice)return
 choice=how;when=t;drag=null;pause.hidden=true;words();sound('slide',.86,0,1.22)
 if(how!=='shut')sound('door',.45,0,.77)
 else strike()
}
function end(){
 mode='end';stop();words();cover.hidden=false;pause.hidden=true;canvas.style.filter=''
 let k=choice==='idle'?'idle':choice==='open'?real?'found':'lost':real?'wait':'shut'
 let [title,line]={
 found:['Two of us','You pulled Ravi inside. The voice on the line kept calling from the range.'],
 lost:['Present, Sergeant.','At morning roll call, the thing you let in answered for you.'],
 wait:['Too late','At dawn you found Ravi outside, his hand still curled into a fist against the door.'],
 shut:['All present','They found Ravi at the range. He was beside you when the knocking started again.'],
 idle:['You waited','You let the bolt slip. At roll call, someone else answered to your name.']
 }[k]
 $('#place').textContent=k==='idle'?'Bunk 44 · 2.14 am':'First parade · 6 am'
 $('h1').textContent=title;$('p').textContent=line;play.textContent='↻   Play again'
 if(k==='lost'||k==='idle')sound('present',.92,-.44,.92)
 if(k==='shut'){sound('knock',.86,-.3,.71)}
}
play.onclick=async()=>{
 if(mode==='pause'){ctx?.resume();last=0;mode='run';cover.hidden=true;pause.hidden=false;caption.hidden=false;return}
 play.disabled=true
 try{
 if(!ctx){
 ctx=new AudioContext();master=ctx.createDynamicsCompressor();master.connect(ctx.destination)
 ready=Promise.all(raw.map(async(r,i)=>{try{buf[i]=await ctx.decodeAudioData(await r)}catch{}}))}
 ctx.resume();await Promise.race([ready,new Promise(r=>setTimeout(r,1900))])
 }catch{}
 play.disabled=false;run()
}
pause.onclick=()=>{
 if(mode!=='run'||choice)return
 mode='pause';drag=null;hold=0;ctx?.suspend();caption.hidden=true;cover.hidden=false;pause.hidden=true
 $('#place').textContent='Pulau Tekong · 1996';$('h1').textContent='Bunk 44'
 $('p').textContent='Drag to look. Knock on the door and listen for the copy. Hold the bolt shut or slide it right to let Ravi in.'
 play.textContent='Resume'
}
document.onvisibilitychange=()=>{if(document.hidden)pause.onclick()}
function proximity(x,y){
 let [u,v]=project(bolt,0,0,.063)
 return abs(x-u)<max(64,innerHeight*.164)&&abs(y-v)<max(51,innerHeight*.084)
}
canvas.onpointerdown=e=>{
 if(mode!=='run'||drag||choice)return
 let x=e.clientX,y=e.clientY
 canvas.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x,y,grip:t>=10&&proximity(x,y),start:opening,move:false}
 if(drag.grip){hold=0;sound('slide',.44)}
}
canvas.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let x=e.clientX-drag.x,y=e.clientY-drag.y
 if(Math.hypot(x,y)>6)drag.move=true
 if(drag.grip){drag.shutting=x< -36;opening=clamp(drag.start+x/max(48,innerHeight*.1));if(x>34&&opening>.89&&t>11)finish('open')}
 else{pan=Math.max(-.68,min(.68,-x/innerWidth*1.3));tilt=max(-.44,min(.44,-y/innerHeight))}
}
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(drag.grip&&drag.shutting&&t>13)finish('shut');else if(!drag.move&&!drag.grip&&t>4&&t<19.7){sound('knock',.6,0,1.09);echo.push(t+.74)}
 drag=null;hold=0
}
canvas.onpointercancel=()=>{drag=null;hold=0}
canvas.oncontextmenu=e=>e.preventDefault()
document.onkeydown=e=>{
 if(e.key==='Escape')return mode==='pause'?play.click():pause.onclick()
 if(mode!=='run'||choice||t<11)return
 if(e.key==='ArrowRight')finish('open')
 if(e.key==='ArrowLeft')finish('shut')
}
function update(dt){
 t+=dt
 while(!choice&&index<events.length&&t>=events[index][0])events[index++][1]()
 if(!choice){
 if(echo.length&&echo[0]<t){echo.shift();sound('knock',.81,real?.76:-.62,1.09,real?3100:1400);if(!real)hit=t;pulse=t}
 if(!drag?.grip){opening=mix(opening,.45*smooth((t-12.7)/6)+.55*smooth((t-19.65)/1.55),min(1,dt*8))}
 else if(!drag.move||opening<.08||abs(opening-drag.start)<.09){opening=max(0,opening-dt*1.9);if(t>16.5)hold+=dt;if(hold>1.24)finish('shut')}
 }else{
 opening=mix(opening,choice==='shut'?0:1,min(1,dt*12))
 if(t-when>2.22)end()
 }
 if(!drag||drag.grip){tilt*=Math.exp(-dt*6);pan*=Math.exp(-dt*6)}
}
function paint(){
 let u=max(0,t),step=(a,b)=>smooth((u-a)/(b-a)),walk=step(.04,2.93),turn=step(3.96,6.22),lean=step(8.56,12.97)
 let sw=sin(phase*1.22),bob=sin(u*12.1)*.024*sin(walk*PI),a=choice?step(when+.29,when+1.86):0
 let impact=Math.exp(-max(0,t-hit)*8)*sin((t-hit)*48)
 let x=.035+.55*walk-.423*turn-.452*lean+.009*sw+sin(u*6)*.036*sin(walk*PI)
 let y=1.554-.238*walk+.047*turn-.09*lean+bob+.006*sin(phase*2)-.026*sin(hold*2)+.405*a
 let z=5.43-4.607*walk+.513*turn-.571*lean+.07*a
 cam.position.set(x,y,z)
 let yaw=-.018-.46*step(.44,2.78)+.603*turn-.045*lean
 let pitch=-.102-.556*step(.33,2.86)+.25*turn+.369*lean-.12*sin(PI*turn)+.114*a
 cam.rotation.set(pitch+tilt+.004*sw+.014*impact,yaw+pan+.01*sin(phase*.85),-.021*sin(u*6)*sin(PI*walk)-.018*sin(turn*PI)+.004*sw,'YXZ')
 fan.rotation.y=phase*2.38
 let lift=step(2.62,3.39)
 rec.position.set(.863+.075*lift,1.055+.355*lift+.002*sin(u*110)*(1-step(1.2,1.6)),.33+.67*lift)
 rec.rotation.set(.12*lift,-.41+.71*lift,1.22*lift);rec.visible=lift<.97
 led.visible=u<2.63&&sin(u*20)>0
 door.rotation.y=(choice&&choice!=='shut'?1.29*a:0)+.009*impact
 handle.rotation.z=-.37*step(8.75,9.9)*(1-step(10.65,11.4))-.023*impact-.35*a
 bolt.position.x=-.888+opening*.119
 figure.visible=!!choice&&choice!=='shut';figure.position.z=-.62+.409*a;figure.position.x=-.175-.128*a;figure.rotation.z=.035*a;head.rotation.z=(real?-.055:-.46)*step(when+.8,when+2.1);head.rotation.x=.14*a
 shadow(step(6.06,6.75),step(6.87,7.5),1-.49*abs(impact)-.15*step(11,12))
 render()
 if(choice&&mode==='run')canvas.style.filter='brightness('+(1-.98*step(when+1.34,when+2.18))+')'
}
let scale=1,slow=0
function loop(now){
 requestAnimationFrame(loop)
 if(mode==='pause'||mode==='end'||document.hidden)return
 let dt=last?min(.27,(now-last)/1000):0
 if(mode==='ready'&&dt<.055&&last)return
 last=now;phase+=dt
 if(mode==='run')update(dt)
 let before=performance.now();paint()
 if(performance.now()-before>46&&scale>.59&&++slow>=5){scale*=.81;slow=0;resize(scale)}
}
onresize=()=>{resize(scale);paint()};resize();paint();play.textContent='▶   Take the call';play.disabled=false;requestAnimationFrame(loop)
