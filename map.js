/* 나트랑 지도: 실제 지도 위에 스티커 핀과 종이비행기 동선을 얹는다 */
const MK=Math.cos(12.2*Math.PI/180);
const toLL=p=>[+(12.44-p[1]*5/110600).toFixed(5),+(108.84+p[0]*5/(111320*MK)).toFixed(5)];
const distKm=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*5/1000;
const CITY=[7740,4340];
const LABELS=[['나트랑 만',[8650,4180],.05,.9,'sea'],['혼째섬',[9500,5080],.09,.9],['깜란',[7450,9100],.03,.3],['시내',[7330,4560],.03,.16],['혼문섬',[10165,6190],.12,1.5],['혼땀섬',[8773,6010],.12,1.5],['까이강',[7440,3930],.4,1.6,'sea'],['나트랑 해변',[7930,4560],.5,1.6,'sea']];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden;

/* 지도 좌표: 가로는 그대로, 세로는 실제 지도(메르카토르)에 맞춘다 */
const UX=5/(111320*MK*360),merc=a=>{const r=a*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2},M0=merc(12.44);
const M=p=>[p[0],(merc(12.44-p[1]*5/110600)-M0)/UX];
const camLL=c=>[Math.atan(Math.sinh(Math.PI*(1-2*(M0+c.y*UX))))*180/Math.PI,108.84+c.x*UX*360];
const unM=q=>{const [a,o]=camLL({x:q[0],y:q[1]});return [Math.round((o-108.84)*111320*MK/5),Math.round((12.44-a)*110600/5)]};
const LL2P=(lat,lng)=>[Math.round((lng-108.84)*111320*MK/5),Math.round((12.44-lat)*110600/5)];

/* ───────── 밑에 까는 실제 지도 ─────────
   열쇠가 필요 없는 오픈스트리트맵 지도. 못 불러오면 우리가 그린 지도가 그대로 보인다.
   구글 지도는 약관의 금지 지역에 베트남이 있어 넣지 않는다 (2026-12-23 확인). */
const lib={};
const once=(k,f)=>lib[k]=lib[k]||f().catch(e=>{delete lib[k];throw e});
const loadFree=()=>once('free',async()=>{
  const c=document.createElement('link');c.rel='stylesheet';c.href='vendor/maplibre-gl.css';document.head.append(c);
  const m=await import('./vendor/maplibre-gl.mjs');m.setWorkerUrl(new URL('vendor/maplibre-gl-worker.mjs',document.baseURI).href);return m});
async function baseFree(el,cam,gone){
  const m=await loadFree();if(gone())return null;
  const [lat,lng]=camLL(cam()),map=new m.Map({container:el,style:'vendor/map-style.json',center:[lng,lat],zoom:Math.log2(cam().k/(UX*512)),interactive:false,attributionControl:false,fadeDuration:150,pixelRatio:Math.min(2,devicePixelRatio||1),localIdeographFontFamily:"'Pretendard Variable',sans-serif",maxTileCacheSize:120});
  /* 그림 묶음에 없는 가게 표시는 작은 점으로 */
  map.setMissingStyleImageResolver(id=>{const n=14,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.arc(7,7,5,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=2;x.strokeStyle='#7A8296';x.stroke();if(!map.hasImage(id))map.addImage(id,x.getImageData(0,0,n,n))});
  /* 지도 조각이 하나라도 와야 실제 지도로 바꾼다. 화면이 가려진 동안은 시간을 세지 않는다 */
  let got=false;map.on('data',e=>{if(e.tile&&e.tile.state==='loaded')got=true});
  await new Promise((ok,no)=>{let n=0;const t=setInterval(()=>{if(gone()||(!document.hidden&&++n>=20)){clearInterval(t);no(new Error('시간 초과'))}},1000);map.once('load',()=>{clearInterval(t);got?ok():no(new Error('지도 조각을 받지 못했습니다'))})}).catch(e=>{map.remove();throw e});
  if(gone()){map.remove();return null}
  const pois=['poi_r1','poi_r7','poi_r20','poi_transit'];
  return {credit:'<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>',
    move(c){const [a,o]=camLL(c);map.jumpTo({center:[o,a],zoom:Math.log2(c.k/(UX*512))});map.redraw()},size(){map.resize()},off(){map.remove()},
    hit(x,y){const f=map.queryRenderedFeatures([[x-14,y-16],[x+14,y+14]],{layers:pois})[0];if(!f)return null;const [o,a]=f.geometry.coordinates,n=f.properties;return {name:n['name:ko']||n.name_ko||n.name||n['name:latin'],kind:n.class+' '+(n.subclass||''),p:LL2P(a,o)}}}}

/* 두 점을 잇는 휜 길 */
function arcOf(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];return [a,[(a[0]+b[0])/2+dy*.17,(a[1]+b[1])/2-dx*.17],b]}
const arcAt=([a,c,b],t)=>{const u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]};
const arcDir=([a,c,b],t)=>Math.atan2((1-t)*(c[1]-a[1])+t*(b[1]-c[1]),(1-t)*(c[0]-a[0])+t*(b[0]-c[0]))*180/Math.PI;

function mountMap(host,opt={}){
  const d=MAPD.d,q=MAPD.pos;
  host.classList.remove('real');host.innerHTML=`<div class="mp-r"></div><svg class="mp-s" aria-hidden="true"><g class="m-draw"><path class="m-land" d="${d.land}${d.isl}"/><path class="m-water" d="${d.water}"/><path class="m-r4" d="${d.r4}"/><path class="m-r3" d="${d.r3}"/><path class="m-r2" d="${d.r2}"/><path class="m-r1" d="${d.r1}"/><path class="m-cab" d="M${q.cable0}L${q.cable1}"/></g><g><g class="m-rt"></g><path class="m-prog"/></g><g class="m-lead"></g></svg><div class="mp-l"></div><div class="mp-p"></div><p class="mp-c">© OpenStreetMap</p><div class="mp-pl" hidden><svg width="54" height="38" viewBox="0 0 48 34">${PLANE}</svg></div>`;
  const svg=host.querySelector('svg'),gd=svg.firstChild,g=gd.nextElementSibling,cr=host.querySelector('.mp-c'),rt=g.querySelector('.m-rt'),prog=g.querySelector('.m-prog'),lead=svg.lastChild,pl=host.querySelector('.mp-p'),lb=host.querySelector('.mp-l'),pn=host.querySelector('.mp-pl');
  lb.innerHTML=LABELS.map(l=>`<span class="${l[4]||''}">${l[0]}</span>`).join('');
  let w=host.clientWidth||600,h=host.clientHeight||400,cam={x:M(CITY)[0],y:M(CITY)[1],k:.35},base=null,kMax=1.5,stops=[],dots=[],raf=0,run=0,picker=null;
  const els=new Map();
  const X=p=>w/2+(p[0]-cam.x)*cam.k,Y=p=>h/2+(p[1]-cam.y)*cam.k;
  const inv=(cx,cy)=>{const r=host.getBoundingClientRect();return unM([cam.x+(cx-r.left-w/2)/cam.k,cam.y+(cy-r.top-h/2)/cam.k])};

  function draw(){
    const o=`translate(${w/2-cam.x*cam.k} ${h/2-cam.y*cam.k}) `;g.setAttribute('transform',o+`scale(${cam.k})`);
    if(base)base.move(cam);else gd.setAttribute('transform',o+`scale(${cam.k} ${cam.k*1.0065})`);
    host.dataset.z=cam.k<.1?0:cam.k<.24?1:2;
    host.style.backgroundPosition=`${-cam.x*cam.k%64}px ${-cam.y*cam.k%40}px`;
    [...lb.children].forEach((e,i)=>{const l=LABELS[i],on=cam.k>=l[2]&&cam.k<=l[3];e.style.display=on?'':'none';if(on)e.style.transform=`translate(${X(M(l[1]))}px,${Y(M(l[1]))}px) translate(-50%,-50%)`});
    dots.forEach(s=>{const e=els.get(s.id);if(!e)return;const x=X(s.m),y=Y(s.m),on=x>0&&x<w&&y>0&&y<h;e.style.display=on?'':'none';if(on)e.style.transform=`translate(${x}px,${y}px)`});
    /* 스티커가 서로 겹치지 않게 살짝 밀어 놓고, 실제 자리까지 선으로 잇는다 */
    host.classList.toggle('many',stops.length>9);const m=30,many=stops.length>9,sz=many?(w<520?27:33):w<520?42:50,A=stops.map(s=>{const x=X(s.m),y=Y(s.m),edge=x<6||x>w-6||y<6||y>h-6;return {s,ax:x,ay:y,x,y:y-(edge?0:sz*.62),edge}});
    for(let n=0;n<26;n++){let mv=false;
      for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];let dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);if(L>=sz+4)continue;if(L<1){dx=Math.cos(i*2.4+j);dy=Math.sin(i*2.4+j);L=1}const f=(sz+4-L)/2;a.x-=dx/L*f;a.y-=dy/L*f;b.x+=dx/L*f;b.y+=dy/L*f;mv=true}
      A.forEach(a=>{a.x=Math.max(m,Math.min(w-m,a.x));a.y=Math.max(m+4,Math.min(h-m-4,a.y))});if(!mv)break}
    lead.innerHTML=A.filter(a=>!a.edge).map(a=>`<path d="M${a.ax} ${a.ay}L${a.x} ${a.y}"/><circle cx="${a.ax}" cy="${a.ay}" r="4.5"/>`).join('');
    A.forEach(a=>{const e=els.get(a.s.id);if(!e)return;e.classList.toggle('edge',a.edge);e.style.transform=`translate(${a.x}px,${a.y}px)`;if(a.edge)e.style.setProperty('--a',Math.atan2(a.ay-a.y,a.ax-a.x)+'rad')});
  }
  const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
  function clampCam(c){c.k=Math.max(.045,Math.min(kMax,c.k));c.x=Math.max(500,Math.min(11200,c.x));c.y=Math.max(300,Math.min(11000,c.y));return c}
  function frame(pts,all){
    if(!pts.length)return clampCam({x:M(CITY)[0]+120,y:M(CITY)[1]+60,k:Math.min(w,h)/1750});
    let use=pts;
    if(!all&&pts.length>2){const near=pts.filter(p=>distKm(p,CITY)<11);if(near.length>1)use=near}
    const mm=use.map(M),xs=mm.map(p=>p[0]),ys=mm.map(p=>p[1]),lo=base?420:760,x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const px=w<520?90:150,py=h<360?120:170;
    return clampCam({x:(x0+x1)/2,y:(y0+y1)/2-12/Math.max(.1,cam.k)*.2,k:Math.min((w-px)/Math.max(lo,x1-x0),(h-py)/Math.max(lo*.8,y1-y0))});
  }
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function tween(ms,fn){const id=run;return new Promise(ok=>{if(calm()){fn(1);draw();return ok()}const t0=performance.now();const step=n=>{if(id!==run)return ok(true);const t=Math.max(0,Math.min(1,(n-t0)/ms));fn(t);draw();t<1?requestAnimationFrame(step):ok()};requestAnimationFrame(step)})}
  const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,k:Math.exp(Math.log(a.k)+(Math.log(b.k)-Math.log(a.k))*t)});
  function flyTo(to,ms=650){stop();const a={...cam};return tween(ms,t=>{cam=mix(a,to,ease(t))})}

  function set(o){
    stops=o.stops||[];dots=(o.dots||[]).filter(x=>!stops.some(s=>s.pid&&s.pid===x.pid));
    [...stops,...dots].forEach(s=>s.m=M(s.p));
    const keep=new Set([...stops,...dots].map(s=>s.id));
    els.forEach((e,id)=>{if(!keep.has(id)){e.remove();els.delete(id)}});
    dots.forEach(s=>{let e=els.get(s.id);if(e)return;e=document.createElement('button');e.type='button';e.className='md '+s.c;e.innerHTML=`<i></i><span>${esc(s.name)}</span>`;e.setAttribute('aria-label',s.name);e.dataset.place=s.pid;pl.append(e);els.set(s.id,e)});
    stops.forEach(s=>{let e=els.get(s.id);const fresh=!e;if(fresh){e=document.createElement('button');e.type='button';pl.append(e);els.set(s.id,e)}
      e.className='mk'+(s.home?' home':'')+(e.classList.contains('edge')?' edge':'')+(fresh&&o.pop?' pop':'');e.dataset.stop=s.id;e.setAttribute('aria-label',(s.n?s.n+'번째, ':'')+s.name);
      e.innerHTML=`<span class="mk-i">${stk(s.st)}</span>${s.n?`<b style="background:${s.col||''}">${s.n}</b>`:''}<em></em>`;if(s.col)e.style.setProperty('--c',s.col)});
    rt.innerHTML=(o.legs||[]).map(l=>{const a=arcOf(M(l.a),M(l.b));return `<path class="w" d="M${a[0]}Q${a[1]} ${a[2]}"/><path class="d" style="stroke:${l.col||''}" d="M${a[0]}Q${a[1]} ${a[2]}"/>`}).join('');
    legs=o.legs||[];draw();
    if(o.fit)flyTo(frame(o.pts||stops.map(s=>s.p),o.all),o.fit==='now'?1:650);
  }
  let legs=[];
  function stop(){run++;pn.hidden=true;prog.removeAttribute('d');host.classList.remove('flying');if(opt.onStop)opt.onStop()}
  async function play(){
    stop();if(!legs.length)return;const id=run;host.classList.add('flying');
    let done='';
    for(let i=0;i<legs.length;i++){
      const L=legs[i],a=arcOf(M(L.a),M(L.b)),to=frame([L.a,L.b],true),from={...cam},ms=Math.max(1100,Math.min(2300,700+distKm(L.a,L.b)*160));
      to.k=Math.min(to.k,base?1.3:.75);
      if(i===0&&opt.onArrive)opt.onArrive(L.from,-1);
      const cut=await tween(ms,t=>{cam=mix(from,to,ease(Math.min(1,t/.55)));const u=ease(Math.max(0,(t-.18)/.82)),p=arcAt(a,u);
        let s='';for(let n=0;n<=14;n++){const z=arcAt(a,u*n/14);s+=(n?'L':'M')+Math.round(z[0])+' '+Math.round(z[1])}prog.setAttribute('d',done+s);
        const r=arcDir(a,u),flip=Math.abs(r)>90;pn.hidden=false;pn.style.transform=`translate(${X(p)}px,${Y(p)}px) translate(-50%,-50%) rotate(${flip?r+7:r-7}deg) scaleY(${flip?-1:1})`});
      if(cut||id!==run)return;done+=prog.getAttribute('d').slice(done.length);
      const e=els.get(L.to);if(e){e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')}
      if(opt.onArrive)opt.onArrive(L.to,i);
      await new Promise(r=>setTimeout(r,calm()?500:320));if(id!==run)return;
    }
    await new Promise(r=>setTimeout(r,400));if(id!==run)return;
    await flyTo(frame(stops.map(s=>s.p)),800);
    if(opt.onEnd)opt.onEnd();
  }
  function zoomAt(f,cx,cy){stop();touched=true;const r=host.getBoundingClientRect(),px=(cx??r.left+w/2)-r.left-w/2,py=(cy??r.top+h/2)-r.top-h/2,k0=cam.k,k1=Math.max(.045,Math.min(kMax,k0*f));cam=clampCam({x:cam.x+px/k0-px/k1,y:cam.y+py/k0-py/k1,k:k1})}

  /* 손가락·마우스로 움직이기 */
  const pt=new Map();let moved=0,pinch=0,touched=false;
  if(!opt.still){
    host.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.mp-b,.mk,.md,.mp-c a'))return;pt.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(pt.size===2){const [a,b]=[...pt.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}try{host.setPointerCapture(e.pointerId)}catch(_){}});
    host.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);
      if(moved>4&&host.classList.contains('flying'))stop();
      pt.set(e.pointerId,[e.clientX,e.clientY]);
      if(pt.size===2){const [a,b]=[...pt.values()],L=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt(L/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=L}
      else if(moved>4){run++;touched=true;cam=clampCam({...cam,x:cam.x-dx/cam.k,y:cam.y-dy/cam.k})}
      later()});
    const up=e=>{if(!pt.delete(e.pointerId))return;if(moved<6&&e.type==='pointerup'){if(picker){const f=picker;picker=null;host.classList.remove('picking');f(inv(e.clientX,e.clientY))}else if(base&&opt.onSpot){const r=host.getBoundingClientRect(),s=base.hit(e.clientX-r.left,e.clientY-r.top);if(s?.name)opt.onSpot(s)}}};
    host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);
    host.addEventListener('wheel',e=>{if(!e.ctrlKey&&!host.closest('.mapc')?.classList.contains('big'))return;e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0022),e.clientX,e.clientY);draw()},{passive:false});
    host.addEventListener('dblclick',e=>{if(e.target.closest('.mp-b,.mk,.md'))return;zoomAt(1.8,e.clientX,e.clientY);draw()});
  }
  const ro=new ResizeObserver(()=>{if(!host.isConnected){ro.disconnect();run++;base?.off();base=null;return}const nw=host.clientWidth,nh=host.clientHeight;if(!nw||(nw===w&&nh===h))return;const z=Math.min(nw,nh)/Math.min(w,h);w=nw;h=nh;if(opt.refit)cam=frame(stops.map(s=>s.p));else if(z>1.3||z<.77)cam.k*=Math.min(1.6,Math.max(.6,z));base?.size();draw()});
  ro.observe(host);draw();
  /* 실제 지도가 준비되면 그림 지도와 바꾼다 */
  const gone=()=>!host.isConnected,el=host.querySelector('.mp-r');
  host.classList.add('wait');const slow=setTimeout(()=>host.classList.remove('wait'),6000);
  (async()=>{
    const b=await baseFree(el,()=>cam,gone).catch(e=>{console.info('그림 지도를 씁니다:',e.message);return null});
    clearTimeout(slow);host.classList.remove('wait');if(!b)return;if(gone()){b.off();return}
    base=b;kMax=9;cr.innerHTML=b.credit;host.classList.add('real');base.size();
    if(!host.classList.contains('flying')&&!touched)cam=frame(stops.map(s=>s.p));draw()})();
  return {host,set,play,stop,draw,fit:all=>flyTo(frame(stops.map(s=>s.p),all)),look:p=>{const m=M(p);return flyTo({x:m[0],y:m[1],k:Math.max(cam.k,.55)})},zoom:f=>{const a={...cam};zoomAt(f);const b={...cam};cam=a;flyTo(b,240)},
    pick:f=>{stop();picker=f;host.classList.add('picking')},unpick:()=>{picker=null;host.classList.remove('picking')},flying:()=>host.classList.contains('flying')&&!pn.hidden,
    pulse:id=>{const e=els.get(id);if(e){e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')}},alive:()=>host.isConnected};
}
