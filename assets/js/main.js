/* Fill these in when you have them; empty values stay hidden. */
const SITE={email:'kassavenkatesham@gmail.com',licence:''};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if(SITE.licence)$('#lic').textContent='IRDAI licence: '+SITE.licence;
const mail=(s,b)=>'mailto:'+SITE.email+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);
/* respect a device that asks for less motion, but let the visitor switch it on */
let still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.toggle('calm',still);
$('#motion').onclick=()=>{still=false;document.documentElement.classList.remove('calm');born=null;G.sec=null;fallNow()};
/* money home */
const modes=[['Monthly salary','₹60,000','','Left to save','₹11,000','good','The month works, because one person is earning.'],
['Monthly salary','₹60,000','off','Short every month','₹49,000','bad','Every bill is still due. The family has to use savings, borrow, sell something or change the children\'s school.'],
['From the policy payout','₹49,000','','Short every month','₹0','good','With ₹1 crore of cover, the family could draw ₹49,000 a month for about 17 years.']];
function setMode(i){const m=modes[i];$('#inL').textContent=m[0];$('#inV').textContent=m[1];$('#inRow').className='row in '+m[2];$('#sumL').textContent=m[3];$('#sumV').textContent=m[4];$('#sumRow').className='row sum '+m[5];$('#ledgerSay').textContent=m[6];$$('.seg button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i))}
$$('.seg button').forEach((b,i)=>b.onclick=()=>{setMode(i);G.nod=1});
/* parachute scene */
let marks=[];const sky=$('#sky'),parts=$$('.mean div'),light=k=>parts.forEach((p,n)=>p.classList.toggle('on',n===k));
const fallNow=()=>{sky.classList.remove('go','wait');void sky.offsetWidth;sky.classList.add('go');marks.forEach(clearTimeout);
if(!still)marks=[[0,0],[1,1150],[2,2300],[3,3500],[-1,6500]].map(m=>setTimeout(light,m[1],m[0]))};
if('IntersectionObserver'in window&&!still){sky.classList.add('wait');const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){fallNow();io.disconnect()}},{threshold:.4});io.observe(sky)}
$('#again').onclick=fallNow;
/* calculator */
const r=n=>'₹'+n.toLocaleString('en-IN'),big=n=>n>=1e7?'₹'+(n/1e7).toFixed(2).replace(/\.?0+$/,'')+' crore':n>=1e5?'₹'+(n/1e5).toFixed(1).replace(/\.0$/,'')+' lakh':r(n);
function calc(){const f=$('#cf').elements,v=k=>+f[k].value,o=k=>f[k].parentNode.querySelector('output');
o('m').textContent=r(v('m'));o('y').textContent=v('y')+' years';['l','g','h'].forEach(k=>o(k).textContent=big(v(k)));
$$('#cf input').forEach(i=>i.style.setProperty('--f',(i.value-i.min)/(i.max-i.min)*100+'%'));
const live=v('m')*12*v('y'),tot=live+v('l')+v('g'),need=Math.max(0,tot-v('h'));
$('#need').textContent=need?big(need):'You look covered';
const p=[['Living costs',live,'#F0913A'],['Loans',v('l'),'#666C76'],['Children',v('g'),'#B4BAC3']];
$('#bar').innerHTML=p.map(x=>`<i style="width:${x[1]/tot*100}%;background:${x[2]}"></i>`).join('');
$('#key').innerHTML=p.map(x=>`<li style="--c:${x[2]}">${x[0]}<span>${big(x[1])}</span></li>`).join('')+`<li style="--c:#fff">Less what you have<span>${big(v('h'))}</span></li>`;
$('#mailCalc').href=mail('My cover estimate',`Hello Venkatesham,\n\nI used the calculator on your website.\n\nMonthly expenses: ${r(v('m'))}\nYears of support: ${v('y')}\nLoans: ${big(v('l'))}\nChildren's goals: ${big(v('g'))}\nSavings and cover I have: ${big(v('h'))}\nCover still needed: ${need?big(need):'none'}\n\nPlease contact me to discuss this.\n\nMy name:\nMy phone number:`)}
/* contact */
$('#ct').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,n=f.name.value.trim(),p=f.phone.value.trim();
if(!n||p.replace(/\D/g,'').length<10){$('#err').textContent=!n?'Enter your name so I know who is writing.':'Enter a phone number with at least 10 digits.';(n?f.phone:f.name).focus();return}
$('#err').textContent='';$('#sent').textContent='Your email app should now be open. Press send there to reach me.';
location.href=mail('Enquiry: '+f.topic.value,`Hello Venkatesham,\n\nI would like to talk about: ${f.topic.value}\n\n${f.msg.value.trim()}\n\nName: ${n}\nPhone: ${p}`)});

/* ---------- the guide: the supplied character, bent live on a WebGL mesh ---------- */
const G={y:-1,v:0,sway:0,nod:0,talk:0,look:0,lookT:0,land:0,sec:null};
const src=window.GUIDE_IMAGE,cv=$('#gl');let draw=()=>{};
(function(){const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});
const fail=()=>{const i=new Image;i.src=src;i.className='still';i.alt='';cv.replaceWith(i)};
if(!gl)return fail();
const vs=`attribute vec2 p;varying vec2 u;uniform float t,vel,look,nod,talk,land,asp;
vec2 rot(vec2 q,vec2 c,float a){q-=c;q.x*=asp;float s=sin(a),k=cos(a);q=vec2(k*q.x-s*q.y,s*q.x+k*q.y);q.x/=asp;return q+c;}
void main(){u=p;vec2 q=p;float air=1.-land;float w=min(1.6,.35+abs(vel))*air;
 float ll=smoothstep(.47,.95,p.y)*(1.-smoothstep(.49,.55,p.x)),rl=smoothstep(.47,.95,p.y)*smoothstep(.49,.55,p.x);
 q=rot(q,vec2(.42,.42),ll*(.10*sin(t*2.1)*w+.05*air));q=rot(q,vec2(.62,.42),rl*(.10*sin(t*2.1+2.4)*w-.05*air));
 float knee=smoothstep(.62,.9,p.y);q.x+=knee*.012*sin(t*4.3+p.y*9.)*w;
 float jl=smoothstep(.40,.14,p.x)*smoothstep(.26,.5,p.y)*(1.-smoothstep(.5,.58,p.y)),jr=smoothstep(.70,.86,p.x)*smoothstep(.28,.5,p.y)*(1.-smoothstep(.53,.6,p.y));
 q.x-=jl*(.030*sin(t*5.2+p.y*16.)*w+.05*w);q.y-=jl*.030*w*(1.+sin(t*4.1+p.x*14.)*.6);
 q.x+=jr*(.026*sin(t*5.6+p.y*15.)*w+.03*w);q.y-=jr*.020*w;
 float br=smoothstep(.5,.2,abs(p.y-.24)*2.2);q.x+=(p.x-.5)*br*.012*sin(t*1.7);q.y-=br*.003*sin(t*1.7);
 float h=1.-smoothstep(.085,.150,p.y);float hx=h*(1.-smoothstep(.2,.3,abs(p.x-.54)));
 q=rot(q,vec2(.52,.135),hx*(.05*sin(t*.9)+look*.16+.03*talk*sin(t*11.)));q.x+=hx*look*.018;q.y+=hx*(nod*.016*sin(nod*18.)+.002*sin(t*1.7));
 q.y=1.-(1.-q.y)*(1.-land*.04*exp(-6.*land)*8.);
 vec2 c=vec2((q.x-.5)*.74,.5-q.y)*vec2(2.,1.9);gl_Position=vec4(c,0,1);}`;
const fs=`precision mediump float;varying vec2 u;uniform sampler2D s;uniform float blink,ftalk,ft;
float e(vec2 c,vec2 r,float a){vec2 d=u-c;d.y*=1.694;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);return length(d/r);}
void main(){vec2 v=u;float m=smoothstep(1.,.2,e(vec2(.535,.076),vec2(.055,.055),0.));v.y-=m*ftalk*.0045*sin(ft*17.);vec4 c=texture2D(s,v);
 float a=min(e(vec2(.5265,.0345),vec2(.0135,.0125),.2),e(vec2(.567,.0410),vec2(.0135,.0125),.2));
 float k=blink*(1.-smoothstep(.8,1.05,a));vec3 lid=vec3(.44,.21,.15)*c.a;c.rgb=mix(c.rgb,lid,k);gl_FragColor=c;}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));return fail()}gl.useProgram(pr);
const X=50,Y=90,P=[],I=[];for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++)P.push(i/X,j/Y);
for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const a=j*(X+1)+i,b=a+X+1;I.push(a,a+1,b,b,a+1,b+1)}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P),gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U={};['t','vel','look','nod','talk','land','asp','blink','ft','ftalk'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
const im=new Image;im.onload=()=>{gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,...a));
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
draw=t=>{gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
const b=t%4.3,bl=b<.18?Math.sin(b/.18*Math.PI):0;
const S={t:still?0:t,vel:still?0:G.v,look:G.look,nod:G.nod,talk:still?0:G.talk,land:G.land,asp:.59,blink:still?0:bl};S.ft=S.t;S.ftalk=S.talk;for(const k in S)gl.uniform1f(U[k],S[k]);
gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)};draw(0)};im.src=src})();

const guide=$('#guide'),rig=$('#rig'),say=$('#say'),chute=$('#chute'),lines=$('#lines'),wide=matchMedia('(min-width:1080px)');
const secs=$$('[data-say]');let host=null,typing=0;
function speak(s){if(G.sec===s)return;G.sec=s;const x=s.dataset.say;clearInterval(typing);G.nod=1;
if(still){say.textContent=x;return}let i=0;say.innerHTML='<span></span><span style="opacity:0"></span>';const a=say.firstChild,b=say.lastChild;b.textContent=x;
typing=setInterval(()=>{i+=2;a.textContent=x.slice(0,i);b.textContent=x.slice(i);G.talk=1;if(i>=x.length)clearInterval(typing)},32)}
function rope(){const w=rig.clientWidth,h=rig.clientHeight,ch=chute.offsetHeight||w*.42,fh=cv.isConnected?cv.offsetHeight:h*.73,top=h-fh,W=fh*.59*.95;
const L=[w/2-W*.27,top+fh*.215],R=[w/2+W*.20,top+fh*.245],pts=[.02,.12,.32,.55,.76,.98],hy=[.70,.86,.96,.97,.9,.68];
lines.innerHTML=pts.map((p,i)=>{const s=i<3?L:R;return`<path d="M${w*.11+w*.78*p} ${ch*hy[i]}L${s[0]} ${s[1]}"/>`}).join('')}
let lastS=scrollY,lt=performance.now(),born=null;
function place(){const mid=innerHeight*.5;let best=secs[0],bd=1e9;
for(const s of secs){const q=(wide.matches?s:s.querySelector('.strip')).getBoundingClientRect();const d=wide.matches?(q.top<=mid&&q.bottom>mid?0:Math.min(Math.abs(q.top-mid),Math.abs(q.bottom-mid))):Math.abs(q.top+q.height/2-mid);if(d<bd){bd=d;best=s}}
return best}
function frame(n){const dt=Math.min(.05,(n-lt)/1000);lt=n;if(born===null)born=n;
const v=(scrollY-lastS)/Math.max(dt,.008)/1400;lastS=scrollY;G.v+=(Math.max(-1.6,Math.min(1.6,v))-G.v)*.08;G.nod=Math.max(0,G.nod-dt*1.1);G.talk=Math.max(0,G.talk-dt*3);G.look+=(G.lookT-G.look)*.06;
const s=place(),t=n/1000,drop=still?1:Math.min(1,(n-born)/2200),ease=1-Math.pow(1-drop,3);speak(s);
let prog,tilt=still?0:Math.sin(t*1.05)*2.6+G.v*3;
if(wide.matches){if(host!==document.body){document.body.append(guide);host=document.body;guide.style.height='';rope()}
 const max=document.documentElement.scrollHeight-innerHeight-($('footer').offsetHeight);prog=Math.max(0,Math.min(1,scrollY/max));
 const k=Math.min(1,(innerHeight-90)/606),end=innerHeight-606*k-6,y0=74,y=y0+(Math.max(y0,end)-y0)*prog,over=Math.max(0,scrollY-max);
 guide.style.transformOrigin='100% 0';guide.style.transform=`translate(${still?0:Math.sin(t*.7)*7}px,${-620*(1-ease)+y-over}px) scale(${k})`;G.land=prog>.985?Math.min(1,G.land+dt*2):Math.max(0,G.land-dt*3)}
else{const st=s.querySelector('.strip');if(host!==st){st.append(guide);host=st;rope()}
 const q=st.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-q.top)/(innerHeight*.62)));const e=s===secs[0]?ease:1-Math.pow(1-p,2);
 guide.style.transform='none';rig.style.translate=`0 ${-330*(1-e)}px`;say.style.opacity=still||e>.72?1:0;G.land=s.id==='contact'&&e>.98?Math.min(1,G.land+dt*2):Math.max(0,G.land-dt*3)}
if(wide.matches){rig.style.translate='';say.style.opacity=ease>.85?1:0}
rig.style.transform=`rotate(${tilt*(1-G.land)}deg)`;chute.style.transform=still?'':`scale(${1+Math.sin(t*2.3)*.012+G.v*.03},${1-Math.sin(t*2.3)*.02-G.v*.05})`;
chute.style.opacity=lines.style.opacity=1-G.land;draw(t);requestAnimationFrame(frame)}
addEventListener('pointermove',e=>{const q=rig.getBoundingClientRect();G.lookT=Math.max(-1,Math.min(1,(e.clientX-q.left-q.width/2)/500))},{passive:true});
addEventListener('resize',rope);chute.addEventListener('load',rope);
setMode(0);calc();$('#cf').addEventListener('input',calc);requestAnimationFrame(frame);
