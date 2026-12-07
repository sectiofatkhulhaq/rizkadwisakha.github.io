'use strict';
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,G3=window.World;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const morph=f=>document.startViewTransition&&!calm?document.startViewTransition(f):(f(),null);
const hearts=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-14 -12 28 24');s.setAttribute('class','hh');s.innerHTML='<use href="#heart"/>';s.style.cssText=`left:${x-12}px;top:${y-12}px;--x:${(Math.random()-.5)*260}px;--y:${-60-Math.random()*160}px;--r:${(Math.random()-.5)*80}deg;animation-delay:${i*35}ms`;document.body.append(s);setTimeout(()=>s.remove(),1500+i*35)}};

/* night and morning */
const setMode=m=>{root.dataset.mode=m;const b=$('#mode');b.setAttribute('aria-pressed',m==='light');b.title=m==='light'?'Switch to night':'Switch to morning';if(G3)G3.day=m==='light'};
setMode(root.dataset.mode||'dark');$('#mode').onclick=()=>{const m=root.dataset.mode==='light'?'dark':'light';try{localStorage.setItem('rizka-mode',m)}catch{}setMode(m)};

/* the page drives the globe */
const hero=$('.hero'),sheet=$('.sheet'),steps=$$('.step'),st=$('#stat');let cs=-1,timer=0,py=0;
const onStep=i=>{if(i===cs)return;cs=i;clearTimeout(timer);if(!G3)return;G3.down=-1;st.className='stat';st.textContent='All links up';if(i===2){G3.down=4;st.className='stat bad';st.textContent='Makassar is offline';timer=setTimeout(()=>{G3.down=-1;st.className='stat';st.textContent='Makassar is back online'},3600)}};
const scroll=()=>{const H=innerHeight,b=sheet.getBoundingClientRect(),covered=b.top<=-40&&b.bottom>=H+40;if(G3){G3.visible=!covered&&!document.hidden;G3.stage=b.top<H*.2?(b.bottom<H*1.6?2:1):clamp(scrollY/(H*.95),0,1);G3.lift=innerWidth/H<.85?-$('#contact').getBoundingClientRect().top/H:0}
  const y=scrollY;if(Math.abs(y-py)>4){$('#mode').classList.toggle('away',covered&&y>py);py=y}if(!covered)$('#mode').classList.remove('away');
  let k=-1;steps.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<H*.55&&r.bottom>H*.45)k=i});onStep(k);
  let c='';for(const a of $$('nav a')){const e=$(a.hash);if(e.getBoundingClientRect().top<H*.45)c=a.hash}$$('nav a').forEach(a=>a.classList.toggle('on',a.hash===c))};
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);document.addEventListener('visibilitychange',scroll);
if(G3){addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){G3.mouse.x=e.clientX/innerWidth*2-1;G3.mouse.y=e.clientY/innerHeight*2-1}});
  let p=null;hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;p={x:e.clientX,t:e.timeStamp,m:0};G3.drag.on=true;G3.drag.vx=0});
  addEventListener('pointermove',e=>{if(!p)return;const d=(e.clientX-p.x)/innerHeight*2.2,dt=Math.max(8,e.timeStamp-p.t)/1000;G3.drag.x+=d;G3.drag.vx=clamp(d/dt,-6,6);p.m+=Math.abs(e.clientX-p.x);p.x=e.clientX;p.t=e.timeStamp});
  const up=e=>{if(!p)return;if(e.type==='pointerup'&&p.m<6){G3.poke();hearts(e.clientX,e.clientY,8)}p=null;G3.drag.on=false};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
/* Jakarta time */
const clock=()=>{$('#clock').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'}).format(new Date())};clock();setInterval(clock,10000);
/* cards lean toward the pointer */
if(matchMedia('(hover:hover)').matches&&!calm)$$('.pj').forEach(t=>{t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),k=r.width>700?2.2:5;t.style.transform=`perspective(1100px) rotateX(${((e.clientY-r.top)/r.height-.5)*-k}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*k}deg)`});t.addEventListener('pointerleave',()=>t.style.transform='')});

/* ---------- galleries ---------- */
const G={
pln:[['pln-kerja.jpg','Internship at PLN Icon Plus'],['pln-tim.jpg','With fellow interns, Jakarta & Banten regional office']],
rri:[['rri-pemancar.jpg','Checking the transmitter'],['rri-tim.jpg','At RRI Bogor']],
app:['Loading screen','Welcome','About the app','About wild animals','How to use it','Sign in','Create account','Monitor, open and close the trap'].map((c,i)=>[`app-${i+1}.png`,c]),
net:[['net-ospf.jpg','OSPF routing'],['net-eigrp.jpg','EIGRP routing']],
cov:[['cov-1.jpg','Predicted coverage, first plan'],['cov-2.jpg','Predicted coverage, second plan']],
iot:[['iot-tim.jpg','The team and the prototype'],['iot-alat.jpg','The Arduino circuit'],['iot-alur.jpg','System flowchart']],
ant:[['ant-1.jpg','First antenna'],['ant-2.jpg','VSWR 1.07 at 635 MHz'],['ant-3.jpg','Second antenna, three circular patches'],['ant-4.jpg','VSWR under 1.2 at 2.35 GHz']],
fsk:[['fsk.jpg','FSK modulation and demodulation']],
web:[['web-1.jpg','Home page'],['web-2.jpg','Offline store'],['web-3.jpg','Testimonials']],
cert:[['cert-bnsp.jpg','BNSP, Internet of Things Application Engineering, 2024'],['cert-figma.jpg','MySkill, Making Design System, 2024'],['cert-web.jpg','Edspert, Web Development for Beginner, 2024'],['cert-excel.jpg','Edspert, Microsoft Excel pivot tables, 2024'],['cert-pln.jpg','PLN Icon Plus, internship letter, 2024']],
rri1:[['rri-tim.jpg','At RRI Bogor']],
org:[['org-1.jpg','Student organisation activity'],['org-2.jpg','With the committee'],['org-3.jpg','Event night with the committee']]};
const dlg=$('#dlg'),car=$('#car');let idx=0,len=1;
const cnt=()=>{$('#cnt').textContent=`${idx+1} / ${len}`;$('#pv').disabled=idx<1;$('#nx').disabled=idx>=len-1;$('#pv').hidden=$('#nx').hidden=len<2};
const go=(i,b='smooth')=>{idx=clamp(i,0,len-1);car.scrollTo({left:idx*car.clientWidth,behavior:calm?'instant':b});cnt()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=G[b.dataset.g],im=b.querySelector('img')||b;len=g.length;im.style.viewTransitionName='zoom';
  const v=morph(()=>{im.style.viewTransitionName='';car.innerHTML=g.map(a=>`<figure><div><img src="img/${a[0]}" alt="${a[1]}"></div><figcaption>${a[1]}</figcaption></figure>`).join('');dlg.showModal();go(+b.dataset.i,'instant');car.querySelectorAll('img')[idx].style.viewTransitionName='zoom';car.focus()});
  const done=()=>car.querySelectorAll('img').forEach(x=>x.style.viewTransitionName='');v?v.finished.finally(done):done()});
car.addEventListener('scrollend',()=>{idx=Math.round(car.scrollLeft/car.clientWidth);cnt()});
$('#pv').onclick=()=>go(idx-1);$('#nx').onclick=()=>go(idx+1);$('#cls').onclick=()=>morph(()=>dlg.close());
dlg.onclick=e=>{if(e.target===dlg)morph(()=>dlg.close())};
dlg.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(idx+d)}};




/* ---------- lab ---------- */
const tabs=$$('[role=tab]'),pickTab=b=>tabs.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
tabs.forEach((b,i)=>{b.onclick=()=>pickTab(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];pickTab(n);n.focus()}}});
const DOTS=window.IDN;
const CITIES=[['Medan',98.7,3.6,'MPLS'],['Pontianak',109.3,0,'SD-WAN'],['Surabaya',112.7,-7.3,'MPLS'],['Balikpapan',116.9,-1.2,'MPLS'],['Makassar',119.4,-5.1,'SD-WAN'],['Kupang',123.6,-10.2,'VSAT'],['Manado',124.8,1.5,'MPLS'],['Ambon',128.2,-3.7,'VSAT'],['Jayapura',140.7,-2.5,'Starlink']];
const bez=(p,t)=>{const u=1-t;return[u*u*p[0][0]+2*u*t*p[1][0]+t*t*p[2][0],u*u*p[0][1]+2*u*t*p[1][1]+t*t*p[2][1]]};
const makeMap=(box,onHit,cable)=>{const svg=box.querySelector('svg'),C=CITIES.map(([n,x,y,k])=>({n,x,y,k,down:0})),pk=[];const M={C,svg,J:null,seen:false,
  fire(i,v=1){pk.push({i,t:0,v})},busy:()=>pk.length,
  paint(i){svg.querySelector(`.city[data-c="${i}"]`)?.classList.toggle('down',!!C[i].down);const l=svg.querySelector(`.l[data-c="${i}"]`);if(l)l.style.opacity=C[i].down?.12:.55},
  draw(){const W=box.clientWidth,H=box.clientHeight;if(!W)return;const ph=W<560,s=Math.min((W-(ph?16:40))/46.2,(H-(ph?38:34))/17.6),ox=(W-46.2*s)/2,oy=H-17.6*s-14,px=(x,y)=>[ox+(x-95)*s,oy+(6-y)*s];
    let d='';DOTS.forEach((r,j)=>r.forEach(i=>{const p=px(95+(j%2)*.21+i*.42,6-j*.42*.87);d+=`M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`}));const J=M.J=px(106.8,-6.2);
    C.forEach(c=>{c.p=px(c.x,c.y);const L=Math.hypot(c.p[0]-J[0],c.p[1]-J[1]),sky=c.k==='VSAT'||c.k==='Starlink';c.q=[J,[(J[0]+c.p[0])/2,(J[1]+c.p[1])/2-L*(sky?.42:.24)],c.p]});
    svg.innerHTML=`<path d="${d}" stroke="var(--dot)" stroke-width="${s*.24}" stroke-linecap="round"/>${cable?`<path d="${cable(J,box)}" fill="none" stroke="var(--rose)" stroke-width="3" stroke-linecap="round"/>`:''}${C.map((c,i)=>`<path class="l" data-c="${i}" d="M${c.q[0]}Q${c.q[1]} ${c.q[2]}" fill="none" stroke="var(--rose)" stroke-width="1.6" stroke-linecap="round" opacity=".55" ${{'SD-WAN':'stroke-dasharray="7 5"',VSAT:'stroke-dasharray=".1 5"',Starlink:'stroke-dasharray=".1 5"'}[c.k]||''}/>`).join('')}
    ${C.map((c,i)=>{const up=['Medan','Pontianak','Manado','Jayapura'].includes(c.n),hide=ph&&!['Medan','Manado','Makassar','Jayapura'].includes(c.n);return`<g class="city" data-c="${i}" tabindex="0" role="button" aria-label="${c.n}, ${c.k}" transform="translate(${c.p})"><circle r="${ph?16:24}" fill="transparent"/><circle class="ring" r="7"/><circle class="c" r="${ph?4.5:5.5}"/>${hide?'':`<text y="${up?-13:22}" ${c.n==='Jayapura'?'style="text-anchor:end" x="10"':''}>${c.n}</text>`}</g>`}).join('')}
    <circle cx="${J[0]}" cy="${J[1]}" r="${ph?5.5:7}" fill="var(--deep)"/><text x="${J[0]}" y="${J[1]+23}" style="fill:var(--ink);font-weight:650">Jakarta</text><g class="pks"></g>`;C.forEach((_,i)=>M.paint(i))},
  tick(dt){const g=svg.querySelector('.pks');if(!g)return;let h='';for(let n=pk.length;n--;){const p=pk[n],c=C[p.i];p.t+=dt/2200*p.v;if(p.t>=1){pk.splice(n,1);continue}const e=p.t*p.t*(3-2*p.t),[x,y]=bez(c.q,e);h+=`<use href="#heart" fill="var(--deep)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.85)"/>`}if(h||g.firstChild)g.innerHTML=h}};
  svg.addEventListener('click',e=>{const r=svg.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=-1,D=32;C.forEach((c,i)=>{const d=Math.hypot(c.p[0]-x,c.p[1]-y)-(c.down?10:0);if(d<D){D=d;b=i}});if(b>=0)onHit(b)});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.city');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onHit(+g.dataset.c)}});
  M.ro=new ResizeObserver(()=>{M.draw()});M.ro.observe(box);M.io=new IntersectionObserver(e=>{M.seen=e[0].isIntersecting;M.gone?.()});M.io.observe(box);return M};
let game=null;const LEN=30000,sayS=t=>{$('#sout').textContent=t};
const labMap=makeMap($('#map2'),i=>{const c=labMap.C[i];if(game&&c.down){game.lost+=performance.now()-c.down;c.down=0;game.fixed++;labMap.paint(i);labMap.fire(i,2.2)}else if(!game)labMap.fire(i,1.3)});
const avail=now=>100*(1-labMap.C.reduce((a,c)=>a+(c.down?now-c.down:0),game.lost)/(CITIES.length*LEN));
const endGame=now=>{const v=avail(now),f=game.fixed,early=now-game.t0<LEN-50;labMap.C.forEach((c,i)=>{c.down=0;labMap.paint(i)});game=null;$('#shift').textContent='Play again';$('#meter').hidden=true;sayS(`${early?'Shift ended early':'Shift over'}: ${f} ${f===1?'link':'links'} restored, ${v.toFixed(1)}% availability.${early?'':v>=96?' Beautifully done.':v>=90?' Solid work.':' Rough night. One more try?'}`)};
labMap.gone=()=>{if(!labMap.seen&&game)endGame(performance.now())};
$('#shift').onclick=()=>{const now=performance.now();if(game)return endGame(now);game={t0:now,next:now+800,lost:0,fixed:0};$('#shift').textContent='End shift';$('#meter').hidden=false;sayS('')};
let last=0;const frame=now=>{const dt=Math.min(now-last,60);last=now;requestAnimationFrame(frame);
  if(labMap.seen){if(game){const t=now-game.t0;if(t>=LEN)endGame(now);else{if(now>game.next){const ok=labMap.C.map((c,i)=>i).filter(i=>!labMap.C[i].down);if(ok.length){const i=ok[Math.random()*ok.length|0];labMap.C[i].down=now;labMap.paint(i)}game.next=now+1900-1100*t/LEN}$('#m-t').textContent=Math.ceil((LEN-t)/1000)+' s';$('#m-f').textContent=game.fixed;$('#m-s').textContent=avail(now).toFixed(1)+'%'}}labMap.tick(dt)}};

requestAnimationFrame(frame);

const net=$('#net'),N={PC2:[.06,.16],PC3:[.06,.5],PC4:[.06,.84],SW1:[.19,.5],RT1:[.34,.5],RT2:[.48,.18],RT5:[.48,.82],RT3:[.62,.5],RT4:[.75,.5],SW0:[.855,.5],PC1:[.95,.5]};
const L=[['PC2','SW1'],['PC3','SW1'],['PC4','SW1'],['SW1','RT1','192.168.2.0/24'],['RT1','RT2','10.10.5.0/30'],['RT2','RT3','10.10.3.0/30'],['RT1','RT5','10.10.6.0/30'],['RT5','RT3','10.10.4.0/30'],['RT3','RT4','10.10.7.0/30'],['RT4','SW0','192.168.1.0/24'],['SW0','PC1']].map(([a,b,ip])=>({a,b,ip,up:true,cut:a[0]+b[0]==='RR'}));
let P={},flip=0,busy=0,lmsg=()=>'All links are up. Both paths cost the same, so packets take turns.';
const lsay=f=>{lmsg=f;$('#log').textContent=f()};
const icon=(n,x,y,V)=>{const k=n.slice(0,2),f='fill="var(--bg)" stroke="var(--ink)" stroke-width="2"';
 const s=k==='RT'?`<circle r="19" ${f}/><path d="M-9-4H7l-4-4M9 4H-7l4 4" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`:k==='SW'?`<rect x="-22" y="-12" width="44" height="24" rx="6" ${f}/><path d="M-13 2h4M-5 2h4M3 2h4" stroke="var(--ink)" stroke-width="4"/><circle cx="14" cy="2" r="2.5" fill="var(--led)"/>`:`<rect x="-17" y="-14" width="34" height="23" rx="4" ${f}/><path d="M-7 15H7M0 9v6" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y})" pointer-events="none">${s}${V&&!/PC[234]/.test(n)?`<text x="${n==='RT5'?28:-30}" y="5" style="text-anchor:${n==='RT5'?'start':'end'}">${n}</text>`:`<text y="${k==='RT'?38:34}">${n}</text>`}</g>`};
const drawNet=()=>{const W=net.clientWidth,H=net.clientHeight;if(!W)return;const V=W<600;
 for(const n in N){const [a,b]=N[n];P[n]=V?[W/2+(b-.5)*Math.min(W*.86,360),({PC1:.945,SW0:.845,RT4:.725,RT3:.6,RT2:.465,RT5:.465,RT1:.33,SW1:.2}[n]||.055)*H]:[a*W,b*H*.92+8]}
 net.innerHTML=L.map((l,i)=>{const [x,y]=P[l.a],[u,v]=P[l.b],mx=(x+u)/2,my=(y+v)/2,d=`M${x} ${y}L${u} ${v}`;
  let lx=mx,ly=my-14,an='middle';
  if(l.cut&&l.a+l.b!=='RT3RT4'){const top=l.a==='RT2'||l.b==='RT2';if(V){const left=mx<W/2;lx=left?mx-18:mx+18;an=left?'end':'start';ly=my+(l.b==='RT3'?20:-12)}else{const left=mx<P.RT2[0];lx=left?mx-16:mx+16;an=left?'end':'start';ly=top?my-10:my+22}}
  else if(V){lx=mx+16;an='start';ly=my+5}
  else if(l.b==='SW0')ly=my-38;
  else if(l.b==='RT1')ly=my-34;
  else if(l.a==='RT3'){ly=my+58;lx=mx+54}
  const ip=l.ip?`<text class="ip" x="${lx}" y="${ly}" style="text-anchor:${an}">${l.ip}</text>`:'';
  if(!l.cut)return `<path d="${d}" stroke="var(--dot)" stroke-width="3"/>${ip}`;
  const gx=(u-x)*.07,gy=(v-y)*.07;
  return `<g class="lk" data-l="${i}" tabindex="0" role="button" aria-pressed="${!l.up}" aria-label="Link ${l.a} ${l.b}, ${l.up?'up':'down'}"><path d="${d}" stroke="transparent" stroke-width="36"/>${l.up?`<path class="vis" d="${d}" stroke="var(--rose)" stroke-width="6"/>`:`<path class="vis" d="M${x} ${y}L${mx-gx*1.6} ${my-gy*1.6}M${mx+gx*1.6} ${my+gy*1.6}L${u} ${v}" stroke="var(--dot)" stroke-width="4" stroke-linecap="round"/><path d="M${mx-7} ${my-7}l14 14M${mx+7} ${my-7}l-14 14" stroke="var(--deep)" stroke-width="3" stroke-linecap="round"/>`}${ip}</g>`}).join('')+Object.entries(P).map(([n,p])=>icon(n,...p,V)).join('')+'<use id="pk" href="#heart" fill="var(--deep)" stroke="var(--soft-bg)" stroke-width="2" visibility="hidden"/>'};
const on=(a,b)=>L.find(l=>l.a===a&&l.b===b).up;
const mids=()=>['RT2','RT5'].filter(m=>on('RT1',m)&&on(m,'RT3'));
const tog=i=>{const l=L[i];l.up=!l.up;drawNet();net.querySelector(`[data-l="${i}"]`).focus({preventScroll:true});
 const m=mids(),core=on('RT3','RT4');
 lsay(()=>!core||!m.length?'No path to PC1 is left. Reconnect a cable.':m.length===2?'All links are up. Both paths cost the same, so packets take turns.':`OSPF recalculated the route. Every packet now goes through ${m[0]}.`)};
net.onclick=e=>{const g=e.target.closest('.lk');if(g&&!busy)tog(+g.dataset.l)};
net.onkeydown=e=>{const g=e.target.closest('.lk');if(g&&!busy&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tog(+g.dataset.l)}};
const sendPk=()=>{if(busy)return;const m=mids(),core=on('RT3','RT4');let path=['PC3','SW1','RT1'],ok=false;
 /* OSPF: with no route to 192.168.1.0/24, RT1 drops the packet itself */
 if(m.length&&core){path.push(m[flip++%m.length],'RT3','RT4','SW0','PC1');ok=true}
 busy=1;$('#send').style.opacity=.6;const hops=path.filter(n=>n[0]==='R');
 const seg=calm?1:380,t0=performance.now();lsay(()=>'Packet leaving PC3…');
 const step=now=>{const q=Math.min(Math.max(0,now-t0)/seg,path.length-1),i=Math.min(Math.floor(q),path.length-2),f=q-i,a=P[path[i]],b=P[path[i+1]],k=$('#pk');
  k.setAttribute('visibility','visible');k.setAttribute('transform',`translate(${a[0]+(b[0]-a[0])*f} ${a[1]+(b[1]-a[1])*f}) scale(${1.5+.15*Math.sin(now/90)})`);
  if(q<path.length-1)return requestAnimationFrame(step);
  busy=0;$('#send').style.opacity=1;k.setAttribute('visibility','hidden');
  
  lsay(()=>ok?`Delivered to PC1 via ${hops.join(', ')}.`:'Destination unreachable: RT1 has no route to 192.168.1.0/24.')};
 requestAnimationFrame(step)};
$('#send').onclick=sendPk;
$('#heal').onclick=()=>{if(busy)return;L.forEach(l=>l.up=true);drawNet();lsay(()=>'All links are up. Both paths cost the same, so packets take turns.')};
const netRO=new ResizeObserver(drawNet);netRO.observe(net);


$('#log').textContent=lmsg();



const wv=$('#wave'),chr=$('#chr');let bits='01010010';
const paintB=()=>{$$('#bits button').forEach((b,i)=>{b.textContent=bits[i];b.setAttribute('aria-pressed',bits[i]==='1')});fsk()};
const fsk=()=>{const W=wv.clientWidth,H=wv.clientHeight;if(!W)return;const p=20,w=(W-2*p)/8,mid=H*.36,A=H*.2;let d='',sq='';
 for(let i=0;i<8;i++){const f=bits[i]==='1'?5:2,n=Math.ceil(w*1.5);for(let k=0;k<=n;k++)d+=(d?'L':'M')+(p+w*(i+k/n)).toFixed(1)+' '+(mid-A*Math.sin(2*Math.PI*f*k/n)).toFixed(1);
  const y=bits[i]==='1'?H*.7:H*.83;sq+=`${sq?'L':'M'}${p+w*i} ${y}L${p+w*(i+1)} ${y}`}
 wv.innerHTML=[...Array(9)].map((_,i)=>`<path d="M${p+w*i} 16V${H*.86}" stroke="var(--line)"/>`).join('')+`<path d="${d}" fill="none" stroke="var(--rose)" stroke-width="2.5" stroke-linejoin="round"/><path d="${sq}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`+[...bits].map((b,i)=>`<text x="${p+w*(i+.5)}" y="${H-12}">${b}</text>`).join('')};
$('#bits').innerHTML=[...bits].map((_,i)=>`<button aria-label="Bit ${i+1}"></button>`).join('');
$('#bits').onclick=e=>{const i=$$('#bits button').indexOf(e.target);if(i<0)return;bits=bits.slice(0,i)+(1-bits[i])+bits.slice(i+1);const c=parseInt(bits,2);chr.value=c>32&&c<127?String.fromCharCode(c):'';paintB()};
chr.onfocus=()=>chr.select();
chr.oninput=()=>{const c=chr.value.charCodeAt(0);if(c<256){bits=c.toString(2).padStart(8,'0');paintB();chr.select()}};
const wvRO=new ResizeObserver(fsk);wvRO.observe(wv);paintB();





/* ---------- skills you can throw ---------- */
const U={sdd:'PT Swadharma Duta Data',ije:'PT Integrasi Jaringan Ekosistem',pln:'PT PLN Icon Plus',rri:'Radio Republik Indonesia',cisco:'the Cisco network simulation',cell:'cellular coverage planning',fo:'fiber optic installation',ant:'the antenna designs',fsk:'the FSK learning app',trap:'the IoT animal trap',shop:'the IoT shop security system',web:'the shop website'};
const K={'LAN & WAN':'sdd rri cisco','IP & VLAN':'sdd','OSPF, EIGRP, RIP':'cisco',Cisco:'sdd cisco',Huawei:'sdd',Aruba:'sdd',MPLS:'sdd',VSAT:'sdd','SD-WAN':'sdd',Starlink:'sdd',SolarWinds:'sdd','WhatsUp Gold':'sdd',Wireshark:'cisco','Packet Tracer':'cisco',Troubleshooting:'sdd pln rri fo','SLA reconciliation':'sdd','Fiber optics':'ije pln fo',Splicing:'fo','RF testing':'rri',Atoll:'cell','CST Studio':'ant',MATLAB:'fsk',Arduino:'trap shop',Firebase:'trap',Figma:'trap','Web development':'web'};
const pit=$('#pit');pit.innerHTML=Object.keys(K).map(n=>`<button class="pill" aria-pressed="false">${n.replace('&','&amp;')}</button>`).join('');
const list=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a.at(-1);
const choose=b=>{$$('.pill').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#used').textContent=`${b.textContent}: ${list(K[b.textContent].split(' ').map(k=>U[k]))}.`};
let PH=null;const startPit=()=>{if(PH||calm||!window.Matter)return;const M=Matter,W=pit.clientWidth,H=pit.clientHeight,els=$$('.pill'),dim=els.map(e=>[e.offsetWidth,e.offsetHeight]);pit.style.height=H+'px';pit.classList.add('go');
  const E=M.Engine.create();E.gravity.y=1.1;const wl=(x,y,w,h)=>M.Bodies.rectangle(x,y,w,h,{isStatic:true});let walls=[wl(W/2,H+50,W*3,100),wl(-50,0,100,H*6),wl(W+50,0,100,H*6)];
  const B=els.map((e,i)=>M.Bodies.rectangle(clamp(Math.random()*W,dim[i][0]/2+5,W-dim[i][0]/2-5),-60-i*62,dim[i][0],dim[i][1],{chamfer:{radius:dim[i][1]/2-1},restitution:.35,friction:.25,frictionAir:.012,angle:(Math.random()-.5)*.5}));M.Composite.add(E.world,[...walls,...B]);
  PH={on:true};let l=performance.now(),acc=0;const run=n=>{requestAnimationFrame(run);const d=Math.min(n-l,50);l=n;if(!PH.on)return;acc+=d;while(acc>=16){B.forEach(b=>{b.torque=-Math.sin(b.angle)*b.inertia*.000012});M.Engine.update(E,16);acc-=16}B.forEach((b,i)=>{if(b.position.y>H+200||b.position.x<-200||b.position.x>pit.clientWidth+200)M.Body.setPosition(b,{x:pit.clientWidth/2,y:-60});els[i].style.transform=`translate(${(b.position.x-dim[i][0]/2).toFixed(1)}px,${(b.position.y-dim[i][1]/2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`})};requestAnimationFrame(run);
  const pt=e=>{const r=pit.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};let g=null;
  els.forEach((e,i)=>{e.onpointerdown=v=>{const p=pt(v);g={c:M.Constraint.create({pointA:p,bodyB:B[i],pointB:{x:p.x-B[i].position.x,y:p.y-B[i].position.y},stiffness:.12,damping:.1,length:0})};M.Composite.add(E.world,g.c);e.setPointerCapture(v.pointerId)};e.onpointermove=v=>{if(g){const p=pt(v);g.c.pointA={x:clamp(p.x,0,pit.clientWidth),y:clamp(p.y,-100,H)}}};e.onpointerup=e.onpointercancel=()=>{if(g){M.Composite.remove(E.world,g.c);g=null}}});
  const ro=new ResizeObserver(()=>{const w=pit.clientWidth;M.Body.setPosition(walls[2],{x:w+50,y:0});B.forEach(b=>{if(b.position.x>w-20)M.Body.setPosition(b,{x:w-60,y:b.position.y-40})})});ro.observe(pit)};
pit.addEventListener('click',e=>{const b=e.target.closest('.pill');if(b)choose(b)});
const pitIO=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&e[0].intersectionRatio>.25)startPit();if(PH)PH.on=v},{threshold:[0,.3]});pitIO.observe(pit);

$$('[data-copy]').forEach(b=>b.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch{ok=false;const r=document.createRange();r.selectNodeContents(b.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(r)}b.textContent=ok?'Copied':'Selected';setTimeout(()=>b.textContent='Copy',1800)});
scroll();
}
