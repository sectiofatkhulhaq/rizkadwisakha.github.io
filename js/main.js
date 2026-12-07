'use strict';
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const morph=f=>document.startViewTransition&&!calm?document.startViewTransition(f):(f(),null);
const hearts=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-14 -12 28 24');s.setAttribute('class','hh');s.innerHTML='<use href="#heart"/>';s.style.cssText=`left:${x-12}px;top:${y-12}px;--x:${(Math.random()-.5)*240}px;--y:${-50-Math.random()*150}px;--r:${(Math.random()-.5)*80}deg;animation-delay:${i*35}ms`;document.body.append(s);setTimeout(()=>s.remove(),1500+i*35)}};

/* ---------- light and dark ---------- */
const store={get(){try{return localStorage.getItem('rizka-mode')}catch{return null}},set(v){try{localStorage.setItem('rizka-mode',v)}catch{}}};
const dark=matchMedia('(prefers-color-scheme:dark)');
const paintMode=m=>{root.dataset.mode=m;const b=$('#mode');b.setAttribute('aria-pressed',m==='dark');b.title=m==='dark'?'Switch to light mode':'Switch to dark mode'};
const autoMode=()=>{if(!store.get())paintMode(root.dataset.theme||(dark.matches?'dark':'light'))};
paintMode(store.get()||root.dataset.theme||(dark.matches?'dark':'light'));
dark.addEventListener('change',autoMode);
const themeMO=new MutationObserver(autoMode);themeMO.observe(root,{attributes:true,attributeFilter:['data-theme']});
$('#mode').onclick=()=>{const m=root.dataset.mode==='dark'?'light':'dark';store.set(m);
  const r=$('#mode').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  root.dataset.vt='mode';const v=morph(()=>paintMode(m));
  if(!v){delete root.dataset.vt;return}
  v.ready.then(()=>root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:750,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
  v.finished.finally(()=>delete root.dataset.vt)};

/* ---------- live map of Indonesia ---------- */
const DOTS=",1,1 1 1 1 1,1 1 1 1 1 1,2 1 1 1 1 1,2 1 1 1 1 1 24 18 1 1 1 1,4 1 1 1 1 1 40 1 1 1 1 1,5 1 1 1 1 1 39 1 1 1 1,6 1 1 1 1 1 38 1 1 1 1,2 4 1 1 1 1 1 37 1 1 1 1 1,7 1 1 1 1 1 1 35 1 1 1 1 1 1 25 1,8 1 1 1 1 1 1 1 32 1 1 1 1 1 1 1 25,9 1 1 1 1 1 1 1 1 17 1 7 5 1 1 1 1 1 1 1 1 17 6,5 1 3 1 1 1 1 1 1 1 1 5 11 1 1 6 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 5 1 8 1 6 1 1 1,6 1 3 1 1 1 1 1 1 1 1 1 14 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 3 1 1 1 1 1 1 1 1 1 1 1 7 1,10 1 1 1 1 1 1 1 1 1 14 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 1 1 1 1 1 1 1 1 1 1 8 1 1,11 1 1 1 1 1 1 1 1 1 1 13 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 1 18,8 3 1 1 1 1 1 1 1 1 1 2 12 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 19 6 1,12 1 1 1 1 1 1 1 1 14 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 8 10 1 1 9 1 1 1,13 1 1 1 1 1 1 1 1 13 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 1 1 3 1 1 1 1 18 1 1 1 1 1 1 1 5,9 4 1 1 1 1 1 1 1 1 1 14 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 1 1 1 1 1 1 1 1 1 11 8 1 1 1 1 1 1 1,9 4 1 1 1 1 1 1 1 1 1 3 10 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 8 1 1 1 1 1 1 6 1 6 1 5 5 1 1 1 1 5 1 3 1 1,14 1 1 1 1 1 1 1 1 1 2 1 10 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 7 1 1 1 1 1 21 5 1 1 1 1 8 1 1 1 1,14 1 1 1 1 1 1 1 1 1 1 1 1 10 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 1 1 1 1 1 1 29 1 5 1 1 1 1 1 1 1 1 1 1,12 3 1 1 1 1 1 1 1 1 1 1 1 1 3 1 5 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6 1 1 1 1 1 1 1 16 2 7 1 1 1 1 1 4 1 1 1 1 1 1 1 1 1 1 1,12 3 1 1 1 1 1 1 1 1 1 1 1 4 10 1 1 1 1 1 1 1 1 1 1 7 1 1 3 1 1 10 1 3 1 1 1 1 1 1 5 1 1 1 1 1 3 1 1 1 1 1 1 1 1 1 1 1 1,17 1 1 1 1 1 1 1 1 1 21 1 1 1 7 1 1 1 2 1 1 1 9 1 1 1 2 1 4 1 5 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1,17 1 1 1 1 1 1 1 1 21 1 1 2 8 1 1 2 1 1 1 10 15 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1,18 1 1 1 1 1 1 1 1 33 1 4 1 1 1 28 1 1 1 1 1 1 1 1 1 1 1 1 1 1,19 1 1 1 1 1 1 33 1 1 3 1 2 31 1 1 1 1 1 1 1 1 1 1 1 1,21 1 1 1 1 1 33 1 4 1 1 34 1 1 1 1 1 1 1 1 1,21 1 1 1 1 33 1 1 4 1 1 36 1 1 1 1 1 1 1,23 1 1 34 7 24 4 9 1 1 1 1 1 1,26 1 1 1 31 33 1 9 1 1 1 1 1 1,26 1 1 1 1 1 1 6 55 1 10 1 1 1 1 1,25 1 1 1 1 1 1 1 1 1 3 1 1 4 1 4 45 11 1 1 1 1,28 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 61 1 1 1 1,28 1 1 1 1 1 1 1 1 1 1 1 1 1 1 44 16 1 1 1 1 1 1 1,35 1 1 1 1 1 1 1 1 1 1 1 28 1 11 16 1 1 1 1 1 1 1,37 1 1 1 1 1 1 1 1 1 1 1 2 1 3 1 1 4 1 5 1 1 2 1 30 1 1 1 3 1 1,45 1 2 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 43,50 1 1 1 1 8 9,58 1 11 1,57 1 1 1 8 1 1,60 1 7 1 1,67,67".split(',').map(r=>{let a=0;return r?r.split(' ').map(v=>a+=+v):[]});
const JKT=[106.8,-6.2];
const C=[['Medan',98.7,3.6,'MPLS'],['Pontianak',109.3,0,'SD-WAN'],['Surabaya',112.7,-7.3,'MPLS'],['Balikpapan',116.9,-1.2,'MPLS'],['Makassar',119.4,-5.1,'SD-WAN'],['Kupang',123.6,-10.2,'VSAT'],['Manado',124.8,1.5,'MPLS'],['Ambon',128.2,-3.7,'VSAT'],['Jayapura',140.7,-2.5,'Starlink']].map(([n,x,y,k])=>({n,x,y,k,down:0}));
const map=$('#map'),svg=$('#msvg');let M={},filter='',game=null,seen=true;
const bez=(p,t)=>{const u=1-t;return[u*u*p[0][0]+2*u*t*p[1][0]+t*t*p[2][0],u*u*p[0][1]+2*u*t*p[1][1]+t*t*p[2][1]]};
const smile='<circle cx="-5" cy="-2" r="1.9" fill="#4a2433"/><circle cx="5" cy="-2" r="1.9" fill="#4a2433"/>';
const sat=(x,y,s,n)=>`<g transform="translate(${x} ${y})"><g class="float" transform="scale(${s}) rotate(-14)"><path d="M-46-10h24v20h-24zM22-10h24v20H22z" fill="var(--cab)"/><path d="M-34-10v20M34-10v20M-46 0h24M22 0h24" stroke="var(--bg)" stroke-width="1.6"/><path d="M-22 0h44" stroke="var(--off)" stroke-width="4"/><rect x="-15" y="-15" width="30" height="30" rx="10" fill="var(--cab2)"/>${smile}<path d="M-4 4Q0 8 4 4" fill="none" stroke="#4a2433" stroke-width="2" stroke-linecap="round"/><path d="M0 15v7" stroke="var(--off)" stroke-width="3"/></g><text y="${-24*s-6}">${n}</text></g>`;
const drawMap=()=>{const W=map.clientWidth,H=map.clientHeight;if(!W)return;
  const phone=W<761,m=phone?18:Math.max(W*.06,26),s=Math.min((W-2*m)/46.2,(H-(phone?118:166))/17.6),ox=(W-46.2*s)/2,oy=H-17.6*s-(phone?6:10);
  const px=(x,y)=>[ox+(x-95)*s,oy+(6-y)*s];
  let d='';DOTS.forEach((r,j)=>r.forEach(i=>{const p=px(95+(j%2)*.21+i*.42,6-j*.42*.87);d+=`M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`}));
  const J=px(...JKT),k=phone?.62:clamp(W/1300,.75,1.1);
  const S={VSAT:[px(phone?126:128.5,0)[0],phone?46:74],Starlink:[px(136.5,0)[0],phone?74:116]};
  const avR=clamp(s*2.7,27,78),av=[Math.max(px(99.3,0)[0],avR+(phone?20:40)),H-avR-(phone?8:14)];
  C.forEach(c=>{c.p=px(c.x,c.y);const q=S[c.k];
    if(q)c.legs=[[J,[(J[0]+q[0])/2-20,(J[1]+q[1])/2-30*k],q],[q,[(c.p[0]+q[0])/2+10*k,(c.p[1]+q[1])/2],c.p]];
    else{const dx=c.p[0]-J[0],dy=c.p[1]-J[1],L=Math.hypot(dx,dy);c.legs=[[J,[(J[0]+c.p[0])/2+dy*.12,(J[1]+c.p[1])/2-Math.min(L*.28,90*k)],c.p]]}});
  M={J,S,av,avR,k};
  const path=l=>`M${l[0]}Q${l[1]} ${l[2]}`,w=phone?1.8:2.8;
  svg.innerHTML=`<defs><radialGradient id="rg"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="mk" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><circle id="spot" cx="-400" cy="0" r="${s*6.5}" fill="url(#rg)"/></mask><clipPath id="ac"><circle r="${avR}"/></clipPath></defs>
  <path d="${d}" stroke="var(--dot)" stroke-width="${s*.27}" stroke-linecap="round"/><path d="${d}" stroke="var(--hot)" stroke-width="${s*.31}" stroke-linecap="round" mask="url(#mk)"/>
  <path d="M${av[0]+avR*.7} ${av[1]-avR*.7}Q${(av[0]+J[0])/2+10} ${J[1]+4} ${J}" fill="none" stroke="var(--cab)" stroke-width="${w*2}" stroke-linecap="round"/>
  ${C.map((c,i)=>`<g class="lnk" data-k="${c.k}" data-c="${i}">${c.legs.map(l=>`<path d="${path(l)}" fill="none" stroke="var(--cab)" stroke-width="${w}" stroke-linecap="round" ${{'SD-WAN':`stroke-dasharray="${w*4} ${w*2.4}"`,VSAT:`stroke-dasharray=".1 ${w*2.6}"`,Starlink:`stroke-dasharray=".1 ${w*2.6}"`}[c.k]||''}/>`).join('')}</g>`).join('')}
  <g id="pks"></g>
  ${sat(...S.VSAT,k,'VSAT')}${sat(...S.Starlink,k*.85,'Starlink')}
  ${C.map((c,i)=>{const r=phone?9:15,up=c.n==='Pontianak'||c.n==='Medan'||c.n==='Manado'||c.n==='Jayapura';return `<g class="city" data-c="${i}" tabindex="0" role="button" aria-label="${c.n}, ${c.k}" transform="translate(${c.p})"><circle class="ring" r="14" fill="none" stroke="var(--hot)" stroke-width="3"/><circle r="${phone?19:30}" fill="transparent"/><g class="b"><rect class="f" x="${-r}" y="${-r*.87}" width="${2*r}" height="${r*1.74}" rx="${r*.5}" fill="var(--cab2)" stroke="var(--cab)" stroke-width="2"/><g class="face" transform="scale(${r/15})"></g></g><text ${phone&&!['Medan','Makassar','Jayapura','Manado'].includes(c.n)?'class="opt"':''} y="${up?-r-7:r+18}" ${c.n==='Jayapura'&&phone?'style="text-anchor:end" x="12"':''}>${c.n}</text></g>`}).join('')}
  <circle cx="${J[0]}" cy="${J[1]}" r="${phone?6:10}" fill="var(--hot)" stroke="var(--bg)" stroke-width="3"/><text x="${J[0]+(phone?14:4)}" y="${J[1]+(phone?20:28)}">Jakarta</text>
  <g transform="translate(${av})"><circle r="${avR+7}" fill="var(--cab)"/><circle r="${avR+3}" fill="var(--bg)"/><image href="img/avatar.jpg" x="${-avR}" y="${-avR}" width="${2*avR}" height="${2*avR}" clip-path="url(#ac)"/><circle cx="${avR*.74}" cy="${avR*.74}" r="${phone?6:10}" fill="var(--led)" stroke="var(--bg)" stroke-width="3"/></g>`;
  C.forEach((_,i)=>paintCity(i));paintFilter();buildTrunk()};
const cityEl=i=>svg.querySelector(`.city[data-c="${i}"]`);
const paintCity=i=>{const g=cityEl(i),c=C[i];g.classList.toggle('down',!!c.down);g.querySelector('.face').innerHTML=smile+(c.down?'<path d="M-4 7Q0 3 4 7" ':'<path d="M-4 3Q0 8 4 3" ')+'fill="none" stroke="#4a2433" stroke-width="2" stroke-linecap="round"/>';svg.querySelector(`.lnk[data-c="${i}"]`).style.opacity=c.down?.15:''};
const paintFilter=()=>svg.querySelectorAll('.lnk').forEach(l=>{if(!C[l.dataset.c].down)l.style.opacity=!filter||l.dataset.k===filter?'':'.12'});
const say=t=>{$('#nocout').textContent=t};
const TXT={'':'Tap a city to send it a packet, or take a shift and keep every branch online.',MPLS:'MPLS: a private path through the provider’s backbone, steady and predictable.','SD-WAN':'SD-WAN: software picks the best of several links for each kind of traffic.',VSAT:'VSAT: a small dish and a geostationary satellite, for places cables don’t reach.',Starlink:'Starlink: low-orbit satellites, so the signal has a much shorter trip.'};
$('#kinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.k;$$('#kinds button').forEach(x=>x.setAttribute('aria-pressed',x===b));paintFilter();if(!game)say(TXT[filter])};
const pk=[];const fire=(i,v=1,big=0)=>pk.push({i,t:0,v,big});
const hit=i=>{const c=C[i];if(game){if(c.down){game.lost+=performance.now()-c.down;c.down=0;game.fixed++;paintCity(i);paintFilter();fire(i,2,1);const r=svg.getBoundingClientRect();hearts(r.left+c.p[0],r.top+c.p[1],5)}return}fire(i,1.2,1);say(`Packet on its way from Jakarta to ${c.n} over ${c.k}.`)};
svg.addEventListener('click',e=>{const r=svg.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=-1,D=innerWidth<761?30:38;C.forEach((c,i)=>{const d=Math.hypot(c.p[0]-x,c.p[1]-y)-(c.down?8:0);if(d<D){D=d;b=i}});if(b>=0)hit(b)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.city');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();hit(+g.dataset.c)}});
map.addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect(),s=$('#spot');s.setAttribute('cx',e.clientX-r.left);s.setAttribute('cy',e.clientY-r.top)});
map.addEventListener('pointerleave',()=>$('#spot').setAttribute('cx',-400));
const LEN=30000,sla=now=>{const down=C.reduce((a,c)=>a+(c.down?now-c.down:0),game.lost);return 100*(1-down/(C.length*LEN))};
const endGame=now=>{const v=sla(now),f=game.fixed,early=now-game.t0<LEN-50;C.forEach((c,i)=>{c.down=0;paintCity(i)});game=null;paintFilter();$('#shift').textContent='Play again';$('#meter').hidden=true;$('#kinds').hidden=false;
  say(`${early?'Shift ended early':'Shift over'}: ${f} ${f===1?'link':'links'} restored, availability ${v.toFixed(1)}%. ${early?'':v>=96?'The branches love you.':v>=90?'Solid work, time for coffee.':'Rough night. One more try?'}`);const r=svg.getBoundingClientRect();hearts(r.left+M.av[0],r.top+M.av[1],14)};
$('#shift').onclick=()=>{if(game)return endGame(performance.now());const now=performance.now();game={t0:now,next:now+700,lost:0,fixed:0,sec:-1};$('#shift').textContent='End shift';$('#kinds').hidden=true;$('#meter').hidden=false;filter='';$$('#kinds button').forEach(x=>x.setAttribute('aria-pressed',!x.dataset.k));paintFilter();say('Your shift started. When a branch turns yellow, tap it to bring it back.')};
let last=0,amb=0;
const frame=now=>{const dt=Math.min(now-last,60);last=now;requestAnimationFrame(frame);if(!seen||!M.J)return;
  if(game){const t=now-game.t0;if(t>=LEN)endGame(now);else{if(now>game.next){const ok=C.map((c,i)=>i).filter(i=>!C[i].down);if(ok.length){const i=ok[Math.random()*ok.length|0];C[i].down=now;paintCity(i)}game.next=now+1900-1150*t/LEN}
    const s=Math.ceil((LEN-t)/1000);if(s!==game.sec){game.sec=s;$('#m-t').textContent=s+' s';$('#m-f').textContent=game.fixed}$('#m-s').textContent=sla(now).toFixed(1)+'%'}}
  if(!calm&&now>amb){const ok=C.map((c,i)=>i).filter(i=>!C[i].down&&(!filter||C[i].k===filter));if(ok.length)fire(ok[Math.random()*ok.length|0],.8);amb=now+(filter?650:420)}
  let h='';for(let n=pk.length;n--;){const p=pk[n],c=C[p.i];p.t+=dt/1500*p.v/c.legs.length;if(p.t>=1||(c.down&&!p.big)){pk.splice(n,1);continue}const q=p.t*c.legs.length,j=Math.min(q|0,c.legs.length-1),[x,y]=bez(c.legs[j],q-j);h+=`<use href="#heart" fill="var(--hot)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(p.big?1.25:.62)*(innerWidth<761?.7:1)})"/>`}
  $('#pks').innerHTML=h};
const mapIO=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(!seen&&game)endGame(performance.now())});mapIO.observe(map);

/* ---------- the cable that connects every section ---------- */
const trunk=$('#trunk'),main=$('main'),port=$('#port');let T=null,cur=0,tgt=0;
const ortho=(P,r)=>{let d=`M${P[0]}`;for(let i=1;i<P.length-1;i++){const[a,b,c]=[P[i-1],P[i],P[i+1]],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(r,l1/2,l2/2);d+=`L${b[0]+(a[0]-b[0])/l1*q} ${b[1]+(a[1]-b[1])/l1*q}Q${b} ${b[0]+(c[0]-b[0])/l2*q} ${b[1]+(c[1]-b[1])/l2*q}`}return d+`L${P.at(-1)}`};
const buildTrunk=()=>{if(!M.av)return;const B=main.getBoundingClientRect(),W=B.width,H=main.offsetHeight,at=e=>{const r=e.getBoundingClientRect();return[r.left-B.left,r.top-B.top,r.width,r.height]};
  const secs=$$('.sec'),small=W<761,g=Math.max((W-1140)/2,small?26:W*.07),xL=small?12:Math.max(g*.5,24),xR=W-xL,m=at(map);
  const P=[[m[0]+M.av[0]-M.avR-6,m[1]+M.av[1]],[xL,m[1]+M.av[1]]],nodes=[];let x=xL;
  secs.forEach((s,i)=>{const b=at(s),h=at(s.querySelector('h2'));if(i){const y=b[1]+(small?34:44);P.push([x,y]);x=x===xL?xR:xL;P.push([x,y])}nodes.push([x,h[1]+h[3]/2])});
  const q=at(port),py=q[1]+q[3]*.5;P.push([x,py],[q[0]+20,py]);
  const d=ortho(P,small?12:34),w=small?4:8,nr=small?.62:1;trunk.setAttribute('height',H);trunk.setAttribute('viewBox',`0 0 ${W} ${H}`);
  trunk.innerHTML=`<path d="${d}" fill="none" stroke="var(--line)" stroke-width="${w}"/><path id="tp" d="${d}" fill="none" stroke="var(--cab)" stroke-width="${w}" stroke-linecap="round"/><path id="tq" d="${d}" fill="none" stroke="var(--cab2)" stroke-width="${w*.28}" stroke-linecap="round"/>${nodes.map(n=>`<g class="r" transform="translate(${n}) scale(${nr})"><g><circle class="o" r="20"/><g class="s"><path class="e" d="M-9-2q3 3 6 0M3-2q3 3 6 0"/></g><g class="a"><circle cx="-6" cy="-3" r="2.2" fill="#4a2433"/><circle cx="6" cy="-3" r="2.2" fill="#4a2433"/><circle cx="-11" cy="3" r="3" fill="var(--pink)"/><circle cx="11" cy="3" r="3" fill="var(--pink)"/><path class="e" d="M-4 4q4 5 8 0"/></g></g></g>`).join('')}<use id="th" href="#heart" fill="var(--hot)" stroke="var(--bg)" stroke-width="2"/>`;
  const p=$('#tp'),L=p.getTotalLength(),ys=[];for(let l=0;l<=L;l+=10)ys.push(p.getPointAtLength(l).y);
  for(const e of[p,$('#tq')])e.setAttribute('stroke-dasharray',L+' '+L);
  const lenAt=y=>{let a=0,b=ys.length-1;while(a<b){const c=(a+b+1)>>1;ys[c]<=y+.5?a=c:b=c-1}return a*10};
  T={p,q:$('#tq'),h:$('#th'),L,lenAt,small,nodes:nodes.map((n,i)=>({l:lenAt(n[1]),e:trunk.querySelectorAll('.r')[i]}))};cur=Math.min(cur,L);aim();paintTrunk()};
const aim=()=>{if(!T)return;const B=main.getBoundingClientRect(),pr=port.getBoundingClientRect();tgt=pr.top+pr.height/2<innerHeight*.8?T.L:T.lenAt(innerHeight*.6-B.top)};
const paintTrunk=()=>{T.p.setAttribute('stroke-dashoffset',T.L-cur);T.q.setAttribute('stroke-dashoffset',T.L-cur);const a=T.p.getPointAtLength(cur);T.h.setAttribute('transform',`translate(${a.x} ${a.y}) scale(${T.small?1:1.7})`);T.nodes.forEach(n=>n.e.classList.toggle('on',cur>=n.l-4));const up=cur>T.L-6;T.h.style.opacity=up?0:1;if(up!==port.classList.contains('up')){port.classList.toggle('up',up);$('#jt').textContent=up?'Link up. Lovely to be connected!':'Waiting for a link…';if(up){const r=port.getBoundingClientRect();hearts(r.left+64,r.top+30,14)}}};
const trunkLoop=()=>{requestAnimationFrame(trunkLoop);if(!T||Math.abs(tgt-cur)<.5)return;cur=calm?tgt:cur+(tgt-cur)*.09;if(Math.abs(tgt-cur)<1.5)cur=tgt;paintTrunk()};
port.onclick=()=>{const r=port.getBoundingClientRect();hearts(r.left+64,r.top+40,12)};
const mapRO=new ResizeObserver(drawMap);mapRO.observe(map);
const mainRO=new ResizeObserver(()=>{buildTrunk();wire()});
const spy=()=>{aim();let c='';for(const s of $$('.sec'))if(s.getBoundingClientRect().top<innerHeight*.4)c=s.id;$$('nav a').forEach(a=>{const o=a.hash==='#'+c;if(o&&!a.classList.contains('on')){const n=a.parentElement;n.scrollTo({left:a.offsetLeft-n.offsetLeft-60,behavior:calm?'auto':'smooth'})}a.classList.toggle('on',o)})};
addEventListener('scroll',spy,{passive:true});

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
org:[['org-1.jpg','Student organisation activity'],['org-2.jpg','With the committee'],['org-3.jpg','Event night with the committee']]};
$('#phones').innerHTML=G.app.map((a,i)=>`<button data-g="app" data-i="${i}"><img src="img/${a[0]}" width="146" height="292" alt="${a[1]}"></button>`).join('');
const R=[557/768,600/338,600/338,900/507,621/878];
$('#scans').innerHTML=G.cert.map((a,i)=>`<button class="shot" data-g="cert" data-i="${i}" style="flex:${R[i]} 1 0;aspect-ratio:${R[i]}"><img src="img/${a[0]}" alt="${a[1]}"></button>`).join('');
const dlg=$('#dlg'),car=$('#car');let idx=0,len=1;
const cnt=()=>{$('#cnt').textContent=`${idx+1} / ${len}`;$('#pv').disabled=idx<1;$('#nx').disabled=idx>=len-1;$('#pv').hidden=$('#nx').hidden=len<2};
const go=(i,b='smooth')=>{idx=clamp(i,0,len-1);car.scrollTo({left:idx*car.clientWidth,behavior:calm?'instant':b});cnt()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=G[b.dataset.g],im=b.querySelector('img');len=g.length;im.style.viewTransitionName='zoom';
  const v=morph(()=>{im.style.viewTransitionName='';car.innerHTML=g.map(a=>`<figure><div><img src="img/${a[0]}" alt="${a[1]}"></div><figcaption>${a[1]}</figcaption></figure>`).join('');dlg.showModal();go(+b.dataset.i,'instant');car.querySelectorAll('img')[idx].style.viewTransitionName='zoom';car.focus()});
  const done=()=>car.querySelectorAll('img').forEach(x=>x.style.viewTransitionName='');v?v.finished.finally(done):done()});
car.addEventListener('scrollend',()=>{idx=Math.round(car.scrollLeft/car.clientWidth);cnt()});
$('#pv').onclick=()=>go(idx-1);$('#nx').onclick=()=>go(idx+1);$('#cls').onclick=()=>morph(()=>dlg.close());
dlg.onclick=e=>{if(e.target===dlg)morph(()=>dlg.close())};
dlg.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(idx+d)}};
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('.pj').forEach((p,i)=>p.style.viewTransitionName='pj'+i);const v=morph(()=>{$$('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.pj').forEach(p=>p.hidden=!!b.dataset.f&&!p.dataset.c.split(' ').includes(b.dataset.f))});const done=()=>$$('.pj').forEach(p=>p.style.viewTransitionName='');v?v.finished.finally(done):done()};

/* ---------- OSPF lab: nodes and subnets from the Packet Tracer file ---------- */
const net=$('#net'),N={PC2:[.06,.16],PC3:[.06,.5],PC4:[.06,.84],SW1:[.19,.5],RT1:[.34,.5],RT2:[.48,.18],RT5:[.48,.82],RT3:[.62,.5],RT4:[.75,.5],SW0:[.855,.5],PC1:[.95,.5]};
const L=[['PC2','SW1'],['PC3','SW1'],['PC4','SW1'],['SW1','RT1','192.168.2.0/24'],['RT1','RT2','10.10.5.0/30'],['RT2','RT3','10.10.3.0/30'],['RT1','RT5','10.10.6.0/30'],['RT5','RT3','10.10.4.0/30'],['RT3','RT4','10.10.7.0/30'],['RT4','SW0','192.168.1.0/24'],['SW0','PC1']].map(([a,b,ip])=>({a,b,ip,up:true,cut:a[0]+b[0]==='RR'}));
let P={},flip=0,busy=0,lmsg=()=>'All links are up. Both paths cost the same, so packets take turns.';
const lsay=f=>{lmsg=f;$('#log').textContent=f()};
const icon=(n,x,y,V)=>{const k=n.slice(0,2),face='<circle cx="-6" cy="-2" r="2.1" fill="#4a2433"/><circle cx="6" cy="-2" r="2.1" fill="#4a2433"/><path d="M-4 4Q0 8 4 4" fill="none" stroke="#4a2433" stroke-width="2" stroke-linecap="round"/>';
 const s=k==='RT'?`<circle r="23" fill="var(--cab2)"/><circle cx="-12" cy="4" r="3.4" fill="#f48aa4"/><circle cx="12" cy="4" r="3.4" fill="#f48aa4"/>${face}`:k==='SW'?`<rect x="-25" y="-14" width="50" height="28" rx="7" fill="var(--sw)"/><path d="M-16 6h6M-5 6h6M6 6h6" stroke="#4a2433" stroke-width="5"/><circle cx="16" cy="-5" r="2.6" fill="#178a5c"/>`:`<rect x="-20" y="-17" width="40" height="28" rx="5" fill="var(--pc)"/><path d="M-9 17H9M0 11v6" stroke="var(--pc)" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 -4)">${face}</g>`;
 return `<g transform="translate(${x} ${y})" pointer-events="none">${s}${V&&!/PC[234]/.test(n)?`<text x="${n==='RT5'?32:-32}" y="5" style="text-anchor:${n==='RT5'?'start':'end'}">${n}</text>`:`<text y="${k==='RT'?42:37}" style="paint-order:stroke;stroke:var(--nb);stroke-width:6px">${n}</text>`}</g>`};
const drawNet=()=>{const W=net.clientWidth,H=net.clientHeight;if(!W)return;const V=W<680;
 for(const n in N){const [a,b]=N[n];P[n]=V?[W/2+(b-.5)*Math.min(W*.86,360),({PC1:.945,SW0:.845,RT4:.725,RT3:.6,RT2:.465,RT5:.465,RT1:.33,SW1:.2}[n]||.055)*H]:[a*W,b*H*.92+8]}
 net.innerHTML=L.map((l,i)=>{const [x,y]=P[l.a],[u,v]=P[l.b],mx=(x+u)/2,my=(y+v)/2,d=`M${x} ${y}L${u} ${v}`;
  let lx=mx,ly=my-14,an='middle';
  if(l.cut&&l.a+l.b!=='RT3RT4'){const top=l.a==='RT2'||l.b==='RT2';if(V){const left=mx<W/2;lx=left?mx-18:mx+18;an=left?'end':'start';ly=my+(l.b==='RT3'?20:-12)}else{const left=mx<P.RT2[0];lx=left?mx-16:mx+16;an=left?'end':'start';ly=top?my-10:my+22}}
  else if(V){lx=mx+16;an='start';ly=my+5}
  else if(l.b==='SW0')ly=my-38;
  else if(W<1000&&l.a==='RT3')ly=my+64
  const ip=l.ip?`<text class="ip" x="${lx}" y="${ly}" style="text-anchor:${an}">${l.ip}</text>`:'';
  if(!l.cut)return `<path d="${d}" stroke="var(--off)" stroke-width="4"/>${ip}`;
  const gx=(u-x)*.07,gy=(v-y)*.07;
  return `<g class="lk" data-l="${i}" tabindex="0" role="button" aria-pressed="${!l.up}" aria-label="Link ${l.a} ${l.b}, ${l.up?'up':'down'}"><path d="${d}" stroke="transparent" stroke-width="36"/>${l.up?`<path class="vis" d="${d}" stroke="var(--cab)" stroke-width="7"/>`:`<path class="vis" d="M${x} ${y}L${mx-gx*1.6} ${my-gy*1.6}M${mx+gx*1.6} ${my+gy*1.6}L${u} ${v}" stroke="var(--off)" stroke-width="7" stroke-linecap="round"/><path d="M${mx-7} ${my-7}l14 14M${mx+7} ${my-7}l-14 14" stroke="var(--hot)" stroke-width="3.5" stroke-linecap="round"/>`}${ip}</g>`}).join('')+Object.entries(P).map(([n,p])=>icon(n,...p,V)).join('')+'<use id="pk" href="#heart" fill="var(--hot)" stroke="var(--nb)" stroke-width="1.5" visibility="hidden"/>'};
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
  if(ok){const r=net.getBoundingClientRect();hearts(r.left+P.PC1[0],r.top+P.PC1[1],8)}
  lsay(()=>ok?`Delivered to PC1 via ${hops.join(', ')}.`:'Destination unreachable: RT1 has no route to 192.168.1.0/24.')};
 requestAnimationFrame(step)};
$('#send').onclick=sendPk;
$('#heal').onclick=()=>{if(busy)return;L.forEach(l=>l.up=true);drawNet();lsay(()=>'All links are up. Both paths cost the same, so packets take turns.')};
const netRO=new ResizeObserver(drawNet);netRO.observe(net);


$('#log').textContent=lmsg();

/* ---------- FSK ---------- */
const wv=$('#wave'),chr=$('#chr');let bits='01010010';
const paintB=()=>{$$('#bits button').forEach((b,i)=>{b.textContent=bits[i];b.setAttribute('aria-pressed',bits[i]==='1')});fsk()};
const fsk=()=>{const W=wv.clientWidth,H=wv.clientHeight;if(!W)return;const p=20,w=(W-2*p)/8,mid=H*.36,A=H*.2;let d='',sq='';
 for(let i=0;i<8;i++){const f=bits[i]==='1'?5:2,n=Math.ceil(w*1.5);for(let k=0;k<=n;k++)d+=(d?'L':'M')+(p+w*(i+k/n)).toFixed(1)+' '+(mid-A*Math.sin(2*Math.PI*f*k/n)).toFixed(1);
  const y=bits[i]==='1'?H*.7:H*.83;sq+=`${sq?'L':'M'}${p+w*i} ${y}L${p+w*(i+1)} ${y}`}
 wv.innerHTML=[...Array(9)].map((_,i)=>`<path d="M${p+w*i} 16V${H*.86}" stroke="var(--dot)"/>`).join('')+`<path d="${d}" fill="none" stroke="var(--hot)" stroke-width="2.5" stroke-linejoin="round"/><path d="${sq}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`+[...bits].map((b,i)=>`<text x="${p+w*(i+.5)}" y="${H-12}">${b}</text>`).join('')};
$('#bits').innerHTML=[...bits].map((_,i)=>`<button aria-label="Bit ${i+1}"></button>`).join('');
$('#bits').onclick=e=>{const i=$$('#bits button').indexOf(e.target);if(i<0)return;bits=bits.slice(0,i)+(1-bits[i])+bits.slice(i+1);const c=parseInt(bits,2);chr.value=c>32&&c<127?String.fromCharCode(c):'';paintB()};
chr.onfocus=()=>chr.select();
chr.oninput=()=>{const c=chr.value.charCodeAt(0);if(c<256){bits=c.toString(2).padStart(8,'0');paintB();chr.select()}};
const wvRO=new ResizeObserver(fsk);wvRO.observe(wv);paintB();



/* ---------- skills patch board ---------- */
const U={sdd:'PT Swadharma Duta Data',ije:'PT Integrasi Jaringan Ekosistem',pln:'PT PLN Icon Plus',rri:'Radio Republik Indonesia',cisco:'Cisco network simulation',cell:'Cellular coverage planning',fo:'Fiber optic installation',ant:'Antenna design',fsk:'FSK learning app',trap:'IoT animal trap',shop:'IoT shop security system',web:'Electrical shop website'};
const K={Networking:{'LAN/WAN':'sdd rri cisco','IP addressing & VLAN':'sdd','OSPF, EIGRP, RIP':'cisco',Cisco:'sdd cisco',Huawei:'sdd',Aruba:'sdd',MPLS:'sdd',VSAT:'sdd','SD-WAN':'sdd',Starlink:'sdd',SolarWinds:'sdd','WhatsUp Gold':'sdd','Packet Tracer':'cisco',Wireshark:'cisco',Troubleshooting:'sdd pln rri fo'},
Telecommunication:{'Fiber optic & FTTH':'ije pln fo','Splicing & testing':'fo','RF coverage testing':'rri','Traffic engineering':'cell',Atoll:'cell','CST Studio Suite':'ant',MATLAB:'fsk'},
Operations:{'Tickets & escalation':'sdd','SLA reconciliation':'sdd','Technical documentation':'ije rri','Vendor coordination':'sdd ije'},
'IoT and code':{Arduino:'trap shop','Android Studio & Kodular':'trap',Firebase:'trap',Figma:'trap','Web development':'web'}};
$('#pick').innerHTML=Object.entries(K).map(([g,o])=>`<div><h3>${g}</h3><div>${Object.entries(o).map(([n,u])=>`<button data-u="${u}" aria-pressed="${n==='Troubleshooting'}">${n.replace('&','&amp;')}</button>`).join('')}</div></div>`).join('');
$('#used').innerHTML=Object.entries(U).map(([k,n])=>`<li data-k="${k}">${n}</li>`).join('');
const wire=anim=>{const b=$('#pick [aria-pressed=true]'),box=$('#patch').getBoundingClientRect(),r=b.getBoundingClientRect(),v=$('#patch').clientWidth<720,u=b.dataset.u.split(' ');$$('#used li').forEach(l=>l.classList.toggle('on',u.includes(l.dataset.k)));
  const a=v?[r.left+r.width/2-box.left,r.bottom-box.top]:[r.right-box.left,r.top+r.height/2-box.top],edge=$('#pick').getBoundingClientRect(),ex=edge.right-box.left,ey=edge.bottom-box.top;
  const gap=v?null:a[1]+r.height/2+4;
  $('#cords').innerHTML=u.map((k,i)=>{const t=$(`#used [data-k=${k}]`).getBoundingClientRect(),y=t.top+t.height/2-box.top;let d;
    if(v){const x=-9+i*0,yb=a[1]+4;d=`M${a}V${yb}H${x+8}Q${x} ${yb} ${x} ${yb+8}V${y-8}Q${x} ${y} ${x+8} ${y}H16`}
    else{const x=t.left-box.left+16,st=ex-a[0]>6?`M${a[0]-r.width/2} ${r.bottom-box.top}V${gap}H${ex}`:`M${a}`,sy=ex-a[0]>6?gap:a[1];d=`${st}C${(ex+x)/2+20} ${sy} ${(ex+x)/2-20} ${y} ${x} ${y}`}
    return `<path pathLength="1" d="${d}" fill="none" stroke="var(--cab)" stroke-width="${v?3:5}" stroke-linecap="round" stroke-linejoin="round"/>`}).join('');
  if(anim===true&&!calm)$$('#cords path').forEach((p,i)=>p.animate({strokeDasharray:['0 1','1 1']},{duration:600,delay:i*70,fill:'backwards',easing:'cubic-bezier(.4,0,.2,1)'}))};
$('#pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));wire(true)};

/* ---------- contact ---------- */
const msg=$('#msg'),wa=()=>{$('#wa').href='https://wa.me/6289677966078?text='+encodeURIComponent(msg.value)};msg.oninput=wa;wa();
$$('[data-copy]').forEach(b=>b.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch{ok=false;const r=document.createRange();r.selectNodeContents(b.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(r)}b.textContent=ok?'Copied':'Selected';setTimeout(()=>b.textContent='Copy',1800)});

say(TXT['']);mainRO.observe(main);document.fonts.ready.then(()=>{drawMap();wire()});requestAnimationFrame(frame);requestAnimationFrame(trunkLoop);spy();
}
