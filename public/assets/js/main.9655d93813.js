/* Fill these in when you have them; empty values stay hidden. */
const SITE={email:'kassavenkatesham@gmail.com',whatsapp:'919346393930',licence:''};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if(SITE.licence)$('#lic').textContent='IRDAI licence: '+SITE.licence;
const wa=b=>'https://wa.me/'+SITE.whatsapp+'?text='+encodeURIComponent(b);
$('#chat').href=wa('Hello Venkatesham garu, I saw your website and would like to talk about protecting my family.');
if('IntersectionObserver'in window)new IntersectionObserver(e=>$('#chat').classList.toggle('away',e[0].isIntersecting),{threshold:.05}).observe($('#ct'));
const mail=(s,b)=>'mailto:'+SITE.email+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);
/* respect a device that asks for less motion, but let the visitor switch it on */
let still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.toggle('calm',still);
$('#motion').onclick=()=>{still=false;document.documentElement.classList.remove('calm');born=null;G.sec=null;fallNow();People.play()};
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
const note=`Hello Venkatesham,\n\nI used the calculator on your website.\n\nMonthly expenses: ${r(v('m'))}\nYears of support: ${v('y')}\nLoans: ${big(v('l'))}\nChildren's goals: ${big(v('g'))}\nSavings and cover I have: ${big(v('h'))}\nCover still needed: ${need?big(need):'none'}\n\nPlease contact me to discuss this.\n\nMy name:`;
$('#waCalc').href=wa(note);$('#mailCalc').href=mail('My cover estimate',note+'\nMy phone number:')}
/* mission: exactly 10,000 dots gather into 2047 */
const People=(()=>{const cv=$('#dots'),c=cv.getContext('2d'),N=10000,out=$('#cnt');let P=[],W=0,H=0,d=1,t0=0,raf=0,shown=false;
const cols=['#FFB05C','#FFFFFF','#4FB477'];
function layout(){d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;
 const s=document.createElement('canvas');s.width=1000;s.height=Math.round(1000*H/W);const g=s.getContext('2d',{willReadFrequently:true});g.textAlign='center';g.textBaseline='alphabetic';
 let f=430;g.font=`800 ${f}px Anek,sans-serif`;let m=g.measureText('2047');f*=Math.min(970/m.width,s.height*.94/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));g.font=`800 ${f}px Anek,sans-serif`;m=g.measureText('2047');
 const k=970/m.width;g.setTransform(Math.min(k,1.35),0,0,1,500,0);g.fillText('2047',0,s.height/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
 const px=g.getImageData(0,0,s.width,s.height).data;let area=0;for(let i=3;i<px.length;i+=4)if(px[i]>127)area++;
 /* an even grid inside the numerals, trimmed to 10,000 */
 let step=Math.sqrt(area/N),pts=[];for(let tries=0;tries<260;tries++){pts=[];let row=0;for(let y=step/2;y<s.height;y+=step,row++)for(let x=(row%2?step:step/2);x<s.width;x+=step)if(px[((y|0)*s.width+(x|0))*4+3]>127)pts.push([x,y]);if(pts.length>=N)break;step*=.9985}
 const extra=pts.length-N,on=(x,y)=>px[((y|0)*s.width+(x|0))*4+3]>127,e=step*.75,rim=pts.map((p,i)=>i).filter(i=>{const[x,y]=pts[i];return!(on(x-e,y)&&on(x+e,y)&&on(x,y-e)&&on(x,y+e))});
 const drop=new Set(Array.from({length:Math.max(0,extra)},(_,i)=>rim[Math.floor((i+.5)*rim.length/extra)]));pts=pts.filter((p,i)=>!drop.has(i));
 const q=W/1000,r=Math.max(.85,step*q*.36);
 P=pts.map(([x,y])=>{const a=Math.random()*6.283,l=.35+Math.random()*.75;return{x:x*q,y:y*q,sx:W/2+Math.cos(a)*W*l,sy:H/2+Math.sin(a)*H*l*1.3,w:Math.random()*.9+x/1000*.9,c:Math.min(2,y/s.height*3.0|0),r}});
 const ys=pts.map(p=>p[1]),lo=Math.min(...ys),hi=Math.max(...ys);P.forEach((p,i)=>p.c=Math.min(2,(pts[i][1]-lo)/(hi-lo)*3|0))}
function paint(t){c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);let home=0;for(let k=0;k<3;k++){c.fillStyle=cols[k];c.beginPath();for(const p of P){if(p.c!==k)continue;const u=Math.max(0,Math.min(1,(t-p.w)/1.7)),e=1-Math.pow(1-u,4);if(u>=1)home++;const sw=(1-e)*26,x=p.sx+(p.x-p.sx)*e+Math.sin(t*2+p.w*9)*sw,y=p.sy+(p.y-p.sy)*e+Math.cos(t*2+p.w*7)*sw;c.rect(x-p.r,y-p.r,p.r*2,p.r*2)}c.fill()}
 out.textContent=home.toLocaleString('en-IN');return home===P.length}
function tick(n){if(!paint((n-t0)/1000))raf=requestAnimationFrame(tick)}
function play(){if(!P.length)layout();shown=true;cancelAnimationFrame(raf);if(still){paint(99);return}t0=performance.now();raf=requestAnimationFrame(tick)}
const ready=document.fonts&&document.fonts.load?document.fonts.load('800 100px Anek','2047').catch(()=>0):Promise.resolve();
ready.then(()=>{layout();if(still||!('IntersectionObserver'in window)){play();return}out.textContent='0';paint(0);const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){play();io.disconnect()}},{threshold:.35});io.observe(cv)});
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;layout();if(shown){cancelAnimationFrame(raf);paint(99)}else paint(0)});
return{play}})();
/* contact */
function enquiry(){const f=$('#ct').elements,n=f.name.value.trim(),p=f.phone.value.trim(),bad=p&&p.replace(/\D/g,'').length<10;
if(!n||bad){$('#err').textContent=!n?'Enter your name so I know who is writing.':'Enter a phone number with at least 10 digits, or leave it empty.';(n?f.phone:f.name).focus();return null}
$('#err').textContent='';const m=f.msg.value.trim();
return{topic:f.topic.value,text:`Hello Venkatesham garu,\n\nI would like to talk about: ${f.topic.value}${m?'\n\n'+m:''}\n\nName: ${n}${p?'\nPhone: '+p:''}`}}
$('#ct').addEventListener('submit',e=>{e.preventDefault();const q=enquiry();if(!q)return;const u=wa(q.text),w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u;
$('#sent').textContent='WhatsApp should now be open. Press send there to reach me.'});
$('#byMail').onclick=()=>{const q=enquiry();if(!q)return;location.href=mail('Enquiry: '+q.topic,q.text);$('#sent').textContent='Your email app should now be open. Press send there to reach me.'};

/* ---------- the guide: the supplied character, bent live on a WebGL mesh ---------- */
const G={y:-1,v:0,sway:0,nod:0,talk:0,look:0,lookT:0,land:0,sec:null};
const src=window.GUIDE_IMAGE,cv=$('#gl');let draw=()=>{};
(function(){const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});
const fail=()=>{const i=new Image;i.src=src;i.className='still';i.alt='';cv.replaceWith(i)};
if(!gl)return fail();
const vs=`attribute vec2 p;varying vec2 u;uniform float t,vel,look,nod,talk,land,asp;
vec2 rot(vec2 q,vec2 c,float a){q-=c;q.x*=asp;float s=sin(a),k=cos(a);q=vec2(k*q.x-s*q.y,s*q.x+k*q.y);q.x/=asp;return q+c;}
void main(){u=p;vec2 q=p;float air=1.-land;float w=min(1.7,.8+abs(vel))*air;
 float ll=smoothstep(.47,.95,p.y)*(1.-smoothstep(.49,.55,p.x)),rl=smoothstep(.47,.95,p.y)*smoothstep(.49,.55,p.x);
 q=rot(q,vec2(.42,.42),ll*(.10*sin(t*2.1)*w+.05*air));q=rot(q,vec2(.62,.42),rl*(.10*sin(t*2.1+2.4)*w-.05*air));
 float knee=smoothstep(.62,.9,p.y);q.x+=knee*.012*sin(t*4.3+p.y*9.)*w;
 float jl=smoothstep(.40,.14,p.x)*smoothstep(.26,.5,p.y)*(1.-smoothstep(.5,.58,p.y)),jr=smoothstep(.70,.86,p.x)*smoothstep(.28,.5,p.y)*(1.-smoothstep(.53,.6,p.y));
 q.x-=jl*(.030*sin(t*5.2+p.y*16.)*w+.05*w);q.y-=jl*.046*w*(1.+sin(t*4.1+p.x*14.)*.6);
 q.x+=jr*(.026*sin(t*5.6+p.y*15.)*w+.03*w);q.y-=jr*.020*w;
 float tie=smoothstep(.455,.49,p.x)*(1.-smoothstep(.55,.585,p.x))*smoothstep(.19,.32,p.y)*(1.-smoothstep(.325,.36,p.y));q.x+=tie*.016*sin(t*7.5+p.y*26.)*w;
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
const S={t:still?0:t,vel:still?0:Math.abs(G.v)+Sky.wind*.25+Sky.wind*Sky.storm*.5,look:G.look,nod:G.nod,talk:still?0:G.talk,land:G.land,asp:.59,blink:still?0:bl};S.ft=S.t;S.ftalk=S.talk;for(const k in S)gl.uniform1f(U[k],S[k]);
gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)};draw(0)};im.src=src})();

const guide=$('#guide'),rig=$('#rig'),say=$('#say'),chute=$('#chute'),lines=$('#lines'),wide=matchMedia('(min-width:1080px)');
const secs=$$('[data-say]');let host=null,typing=0;
function speak(s){if(G.sec===s)return;G.sec=s;say.classList.toggle('lit',/cover|calc|mission/.test(s.id));const x=s.dataset.say;clearInterval(typing);G.nod=1;
if(still){say.textContent=x;return}let i=0;say.innerHTML='<span></span><span style="opacity:0"></span>';const a=say.firstChild,b=say.lastChild;b.textContent=x;
typing=setInterval(()=>{i+=2;a.textContent=x.slice(0,i);b.textContent=x.slice(i);G.talk=1;if(i>=x.length)clearInterval(typing)},32)}
/* ---------- the weather he falls through ----------
   wind, then rain, then thunder, then all three, then a clear sky and a safe landing.
   [wind, rain, storm, cloud] for the section in the middle of the screen */
const STAGES={top:[.6,0,0,.7],meaning:[1,0,0,.9],risk:[.2,1,.0,.9],cover:[.25,.12,1,1],calc:[1,1,1,1],about:[.12,0,0,0],mission:[.3,0,0,0],know:[.35,0,0,.5],how:[.35,0,0,.6],faq:[.3,0,0,.5],contact:[0,0,0,0]};
const Sky={wind:.6,rain:0,storm:0,cloud:.7,dark:0};
const wx=$('#weather'),cx2=wx.getContext('2d');let WW=0,WH=0,flash=0,bolt=null,nextBolt=0;
const rnd=(a,b)=>a+Math.random()*(b-a);
const cloudImg=['assets/images/cloud-light-1.webp','assets/images/cloud-light-2.webp','assets/images/cloud-storm-1.webp','assets/images/cloud-storm-2.webp'].map(u=>{const i=new Image;i.src=u;return i});
const wind=Array.from({length:30},(_,i)=>({x:(i+.5)/30,y:rnd(-.2,1.2),l:rnd(.7,1.5),s:rnd(.8,1.3),w:rnd(1.4,3.6),p:rnd(0,6),c:i%5===0}));
const drops=Array.from({length:260},()=>({x:rnd(-.1,1.1),y:Math.random(),z:rnd(.45,1)})),splash=[];
const drift=[{x:.08,y:.3,r:.9,k:0},{x:.55,y:.95,r:.6,k:1},{x:.93,y:.6,r:.8,k:0},{x:.3,y:1.2,r:.7,k:1}];
const bank=[{x:-.06,y:.02,r:1.25,k:2},{x:.2,y:-.05,r:1.1,k:3},{x:.46,y:.01,r:1.3,k:2},{x:.72,y:-.04,r:1.15,k:3},{x:.96,y:.03,r:1.3,k:2}];
function sizeSky(){const d=Math.min(1.5,devicePixelRatio||1);WW=innerWidth;WH=innerHeight;wx.width=WW*d;wx.height=WH*d;cx2.setTransform(d,0,0,d,0,0)}
/* a jagged main channel with a few thinner branches */
function makeBolt(){const q=rig.getBoundingClientRect(),mid=q.left+q.width/2,spots=[.06,.12,.24,.36,.5,.66,.78,.9,.97].map(v=>v*WW).filter(v=>Math.abs(v-mid)>q.width*.5),x0=spots[Math.floor(Math.random()*spots.length)],y1=WH*rnd(.5,.85),lines=[];
 const run=(x,y,end,w,sp)=>{const p=[[x,y]];while(y<end){y+=rnd(12,30);x+=rnd(-sp,sp);p.push([x,y]);if(w>1.6&&Math.random()<.17)run(x,y,y+rnd(50,150),w*.45,sp*1.25)}lines.push({p,w})};
 run(x0,WH*.12,y1,3.2,17);return{lines,t:0}}
function weather(t,dt,rush,sec){if(still)return;if(!WW)sizeSky();const c=cx2,want=STAGES[sec.id||'top']||STAGES.top,ease=1-Math.exp(-dt*2.6);
 ['wind','rain','storm','cloud'].forEach((k,i)=>Sky[k]+=(want[i]-Sky[k])*ease);Sky.dark+=((/cover|calc|mission/.test(sec.id)?1:0)-Sky.dark)*ease;
 c.clearRect(0,0,WW,WH);const desk=wide.matches,k=desk?1:.62,box=rig.getBoundingClientRect(),gx=box.left+box.width/2,gy=box.top+box.height*.58,speed=1+Math.abs(G.v)*1.8+rush*1.6;
 const lane=x=>desk?(x>WW-460?1:.5):.6,D=Sky.dark,mix=(a,b)=>a.map((v,i)=>Math.round(v+(b[i]-v)*D)).join(',');
 /* white clouds stream upward past him */
 const calmCloud=Sky.cloud*(1-Math.max(Sky.rain,Sky.storm)*.85);
 for(const q of drift){q.y-=(70*k*speed*(.6+q.r*.6))*dt/WH;if(q.y<-.25){q.y=1.2;q.x=rnd(0,1)}const im=cloudImg[q.k],w=360*q.r*k;if(im.width&&calmCloud>.02){c.globalAlpha=calmCloud*.95;c.drawImage(im,q.x*WW-w/2,q.y*WH-w*.22,w,w*.444)}}
 /* the storm front hangs across the top */
 const front=Math.max(Sky.rain*.55,Sky.storm);if(front>.02)for(const q of bank){const im=cloudImg[q.k],w=Math.max(330,WW*.34)*q.r;if(im.width){c.globalAlpha=front*(.42+.4*D);c.drawImage(im,q.x*WW-w/2+Math.sin(t*.22+q.x*9)*26,58+q.y*WH-w*.13-(1-front)*120,w,w*.444)}}
 /* wind parts around his body */
 if(Sky.wind>.02){c.lineCap='round';const tone=mix([128,144,168],[205,218,236]);
  for(const w of wind){w.y-=430*k*speed*w.s*dt/WH;const L=(150+(Math.abs(G.v)+rush)*120)*w.l*k;if(w.y*WH<-L-40){w.y=1.04+Math.random()*.3;w.x=Math.random()}
   const y0=w.y*WH,bx=w.x*WW,off=bx-gx,side=off<0?-1:1,R=box.height*.3,at=y=>{const e=(y-gy)/R;return bx+side*66*k*Math.exp(-e*e)*Math.exp(-Math.abs(off)/(80*k))+Math.sin(y*.012+w.p+t*.8)*10*k};
   const g=c.createLinearGradient(0,y0-12*k,0,y0+L);g.addColorStop(0,`rgba(${tone},${w.c?.85:0})`);g.addColorStop(.3,`rgba(${tone},.85)`);g.addColorStop(1,`rgba(${tone},0)`);
   c.strokeStyle=g;c.globalAlpha=Sky.wind*lane(bx)*.95;c.lineWidth=w.w*(desk?1:.7);c.beginPath();c.moveTo(at(y0+L),y0+L);for(let i=13;i>=0;i--){const y=y0+L*i/14;c.lineTo(at(y),y)}
   if(w.c){const q=11*k,x=at(y0);for(let n=1;n<=16;n++){const h=n/16*4.6,d=q*(1-n/16*.55);c.lineTo(x+side*(q-d*Math.cos(h)),y0-d*Math.sin(h))}}c.stroke()}}
 /* rain: it lands on the canopy, and he stays dry below it */
 if(Sky.rain>.02){const cb=chute.getBoundingClientRect(),slant=.10+Sky.wind*.22,n=Math.floor(drops.length*(desk?1:.5)*Math.min(1,Sky.rain)),tone=mix([84,102,130],[190,208,232]);c.lineCap='round';
  for(let pass=0;pass<2;pass++){c.beginPath();for(let i=0;i<n;i++){const d=drops[i];if(!pass){d.y+=(900+500*d.z)*dt/WH*k*1.2;d.x-=slant*(900+500*d.z)*dt/WW*k*1.2;if(d.y>1.05){d.y=-.08;d.x=rnd(0,1.3)}}
   const x=d.x*WW,y=d.y*WH,u=(x-cb.left)/cb.width,L=(16+16*d.z)*k*1.15;
   if(u>-.02&&u<1.02&&G.land<.5){const roof=cb.top+cb.height*(.04+1.5*(u-.5)*(u-.5));if(y>roof){if(!pass&&y<roof+34&&splash.length<60&&Math.random()<.7)splash.push({x,y:roof,vx:rnd(-46,46),vy:rnd(-95,-35),a:1});if(y<box.bottom+70)continue}}
   if((lane(x)===1||!desk)!==!!pass)continue;c.moveTo(x,y);c.lineTo(x+slant*L,y-L)}
   c.strokeStyle=`rgb(${tone})`;c.lineWidth=pass?1.5:1.2;c.globalAlpha=Sky.rain*(pass?(desk?.62:.42):.32);c.stroke()}
  c.fillStyle=`rgb(${tone})`;for(let i=splash.length-1;i>=0;i--){const s=splash[i];s.vy+=420*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a-=dt*2.6;if(s.a<=0){splash.splice(i,1);continue}c.globalAlpha=s.a*.9*Sky.rain;c.beginPath();c.arc(s.x,s.y,1.7*k+.3,0,7);c.fill()}}
 /* thunder: one soft flash at least 3 seconds apart, which is safe for people sensitive to flashing */
 if(Sky.storm>.6&&t>nextBolt){bolt=makeBolt();flash=1;nextBolt=t+rnd(3.2,5.2);G.nod=1}
 if(flash>.01){flash*=Math.exp(-dt*4.2);c.globalAlpha=flash*.2*Sky.storm;c.fillStyle='#DCE7FF';c.fillRect(0,0,WW,WH)}
 if(bolt){bolt.t+=dt;const a=Math.max(0,1-bolt.t/.65);if(a<=0)bolt=null;else{c.lineCap='round';c.lineJoin='round';for(const[m,col,al]of[[7,'#9DBBFF',.16],[3,'#CFE0FF',.4],[1,'#FFFFFF',1]]){c.strokeStyle=col;for(const l of bolt.lines){c.globalAlpha=a*al*Sky.storm;c.lineWidth=l.w*m*(desk?1:.75);c.beginPath();l.p.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}}}
 c.globalAlpha=1}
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
const gust=Sky.wind*Sky.storm;let prog,tilt=still?0:Math.sin(t*1.05)*(3.4+gust*3)+Math.sin(t*2.7)*(.8+gust*2)+G.v*3;
if(wide.matches){if(host!==document.body){document.body.append(guide);host=document.body;guide.style.height='';rope()}
 const max=document.documentElement.scrollHeight-innerHeight-($('footer').offsetHeight);prog=Math.max(0,Math.min(1,scrollY/max));
 const k=Math.min(1,(innerHeight-90)/606),end=innerHeight-606*k-6,y0=74,y=y0+(Math.max(y0,end)-y0)*prog,over=Math.max(0,scrollY-max);
 guide.style.transformOrigin='100% 0';guide.style.transform=`translate(${still?0:Math.sin(t*.7)*12*(1-G.land)}px,${-620*(1-ease)+y-over+(still?0:Math.sin(t*1.6)*8*(1-G.land))}px) scale(${k})`;G.land=s.id==='contact'?Math.min(1,G.land+dt*2):Math.max(0,G.land-dt*3)}
else{const st=s.querySelector('.strip');if(host!==st){st.append(guide);host=st;rope()}
 const q=st.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-q.top)/(innerHeight*.62)));const e=s===secs[0]?ease:1-Math.pow(1-p,2);
 guide.style.transform='none';rig.style.translate=`0 ${-330*(1-e)}px`;say.style.opacity=still||e>.72?1:0;G.land=s.id==='contact'&&e>.98?Math.min(1,G.land+dt*2):Math.max(0,G.land-dt*3)}
if(wide.matches){rig.style.translate='';say.style.opacity=ease>.85?1:0}
rig.style.transform=`rotate(${tilt*(1-G.land)}deg)`;chute.style.transform=still?'':`scale(${1+Math.sin(t*2.3)*.012+G.v*.03},${1-Math.sin(t*2.3)*.02-G.v*.05})`;
chute.style.opacity=lines.style.opacity=1-G.land;$('#shade').style.opacity=G.land;if(G.land>0)chute.style.transform=`translate(${G.land*70}px,${G.land*46}px) rotate(${G.land*24}deg) scale(${1-G.land*.15},${1-G.land*.62})`;weather(t,dt,1-ease,s);draw(t);requestAnimationFrame(frame)}
addEventListener('pointermove',e=>{const q=rig.getBoundingClientRect();G.lookT=Math.max(-1,Math.min(1,(e.clientX-q.left-q.width/2)/500))},{passive:true});
addEventListener('resize',()=>{rope();sizeSky()});chute.addEventListener('load',rope);
setMode(0);calc();$('#cf').addEventListener('input',calc);$('#cf').addEventListener('submit',e=>e.preventDefault());requestAnimationFrame(frame);
