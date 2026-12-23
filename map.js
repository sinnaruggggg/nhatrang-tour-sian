/* 나트랑 그림 지도: 끌기, 확대, 스티커 핀, 종이비행기 동선 */
const MK=Math.cos(12.2*Math.PI/180);
const toLL=p=>[+(12.44-p[1]*5/110600).toFixed(5),+(108.84+p[0]*5/(111320*MK)).toFixed(5)];
const distKm=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*5/1000;
const CITY=[7740,4340];
const LABELS=[['나트랑 만',[8650,4180],.05,.9,'sea'],['혼째섬',[9500,5080],.09,.9],['깜란',[7450,9100],.03,.3],['시내',[7330,4560],.03,.16],['혼문섬',[10165,6190],.12,1.5],['혼땀섬',[8773,6010],.12,1.5],['까이강',[7440,3930],.4,1.6,'sea'],['나트랑 해변',[7930,4560],.5,1.6,'sea']];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden;

/* 두 점을 잇는 휜 길 */
function arcOf(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];return [a,[(a[0]+b[0])/2+dy*.17,(a[1]+b[1])/2-dx*.17],b]}
const arcAt=([a,c,b],t)=>{const u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]};
const arcDir=([a,c,b],t)=>Math.atan2((1-t)*(c[1]-a[1])+t*(b[1]-c[1]),(1-t)*(c[0]-a[0])+t*(b[0]-c[0]))*180/Math.PI;

function mountMap(host,opt={}){
  const d=MAPD.d,q=MAPD.pos;
  host.innerHTML=`<svg class="mp-s" aria-hidden="true"><g><path class="m-land" d="${d.land}${d.isl}"/><path class="m-water" d="${d.water}"/><path class="m-r4" d="${d.r4}"/><path class="m-r3" d="${d.r3}"/><path class="m-r2" d="${d.r2}"/><path class="m-r1" d="${d.r1}"/><path class="m-cab" d="M${q.cable0}L${q.cable1}"/><g class="m-rt"></g><path class="m-prog"/></g><g class="m-lead"></g></svg><div class="mp-l"></div><div class="mp-p"></div><div class="mp-pl" hidden><svg width="54" height="38" viewBox="0 0 48 34">${PLANE}</svg></div>`;
  const svg=host.querySelector('svg'),g=svg.firstChild,rt=g.querySelector('.m-rt'),prog=g.querySelector('.m-prog'),lead=svg.lastChild,pl=host.querySelector('.mp-p'),lb=host.querySelector('.mp-l'),pn=host.querySelector('.mp-pl');
  lb.innerHTML=LABELS.map(l=>`<span class="${l[4]||''}">${l[0]}</span>`).join('');
  let w=host.clientWidth||600,h=host.clientHeight||400,cam={x:CITY[0],y:CITY[1],k:.35},stops=[],dots=[],raf=0,run=0,picker=null;
  const els=new Map();
  const X=p=>w/2+(p[0]-cam.x)*cam.k,Y=p=>h/2+(p[1]-cam.y)*cam.k;
  const inv=(cx,cy)=>{const r=host.getBoundingClientRect();return [Math.round(cam.x+(cx-r.left-w/2)/cam.k),Math.round(cam.y+(cy-r.top-h/2)/cam.k)]};

  function draw(){
    g.setAttribute('transform',`translate(${w/2-cam.x*cam.k} ${h/2-cam.y*cam.k}) scale(${cam.k})`);
    host.dataset.z=cam.k<.1?0:cam.k<.24?1:2;
    host.style.backgroundPosition=`${-cam.x*cam.k%64}px ${-cam.y*cam.k%40}px`;
    [...lb.children].forEach((e,i)=>{const l=LABELS[i],on=cam.k>=l[2]&&cam.k<=l[3];e.style.display=on?'':'none';if(on)e.style.transform=`translate(${X(l[1])}px,${Y(l[1])}px) translate(-50%,-50%)`});
    dots.forEach(s=>{const e=els.get(s.id);if(!e)return;const x=X(s.p),y=Y(s.p),on=x>0&&x<w&&y>0&&y<h;e.style.display=on?'':'none';if(on)e.style.transform=`translate(${x}px,${y}px)`});
    /* 스티커가 서로 겹치지 않게 살짝 밀어 놓고, 실제 자리까지 선으로 잇는다 */
    host.classList.toggle('many',stops.length>9);const m=30,many=stops.length>9,sz=many?(w<520?27:33):w<520?42:50,A=stops.map(s=>{const x=X(s.p),y=Y(s.p),edge=x<6||x>w-6||y<6||y>h-6;return {s,ax:x,ay:y,x,y:y-(edge?0:sz*.62),edge}});
    for(let n=0;n<26;n++){let mv=false;
      for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];let dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);if(L>=sz+4)continue;if(L<1){dx=Math.cos(i*2.4+j);dy=Math.sin(i*2.4+j);L=1}const f=(sz+4-L)/2;a.x-=dx/L*f;a.y-=dy/L*f;b.x+=dx/L*f;b.y+=dy/L*f;mv=true}
      A.forEach(a=>{a.x=Math.max(m,Math.min(w-m,a.x));a.y=Math.max(m+4,Math.min(h-m-4,a.y))});if(!mv)break}
    lead.innerHTML=A.filter(a=>!a.edge).map(a=>`<path d="M${a.ax} ${a.ay}L${a.x} ${a.y}"/><circle cx="${a.ax}" cy="${a.ay}" r="4.5"/>`).join('');
    A.forEach(a=>{const e=els.get(a.s.id);if(!e)return;e.classList.toggle('edge',a.edge);e.style.transform=`translate(${a.x}px,${a.y}px)`;if(a.edge)e.style.setProperty('--a',Math.atan2(a.ay-a.y,a.ax-a.x)+'rad')});
  }
  const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
  function clampCam(c){c.k=Math.max(.045,Math.min(1.5,c.k));c.x=Math.max(500,Math.min(11200,c.x));c.y=Math.max(300,Math.min(11000,c.y));return c}
  function frame(pts,all){
    if(!pts.length)return clampCam({x:CITY[0]+120,y:CITY[1]+60,k:Math.min(w,h)/1750});
    let use=pts;
    if(!all&&pts.length>2){const near=pts.filter(p=>distKm(p,CITY)<11);if(near.length>1)use=near}
    const xs=use.map(p=>p[0]),ys=use.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const px=w<520?90:150,py=h<360?120:170;
    return clampCam({x:(x0+x1)/2,y:(y0+y1)/2-12/Math.max(.1,cam.k)*.2,k:Math.min((w-px)/Math.max(760,x1-x0),(h-py)/Math.max(620,y1-y0))});
  }
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function tween(ms,fn){const id=run;return new Promise(ok=>{if(calm()){fn(1);draw();return ok()}const t0=performance.now();const step=n=>{if(id!==run)return ok(true);const t=Math.max(0,Math.min(1,(n-t0)/ms));fn(t);draw();t<1?requestAnimationFrame(step):ok()};requestAnimationFrame(step)})}
  const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,k:Math.exp(Math.log(a.k)+(Math.log(b.k)-Math.log(a.k))*t)});
  function flyTo(to,ms=650){stop();const a={...cam};return tween(ms,t=>{cam=mix(a,to,ease(t))})}

  function set(o){
    stops=o.stops||[];dots=(o.dots||[]).filter(x=>!stops.some(s=>s.pid&&s.pid===x.pid));
    const keep=new Set([...stops,...dots].map(s=>s.id));
    els.forEach((e,id)=>{if(!keep.has(id)){e.remove();els.delete(id)}});
    dots.forEach(s=>{let e=els.get(s.id);if(e)return;e=document.createElement('button');e.type='button';e.className='md '+s.c;e.innerHTML=`<i></i><span>${esc(s.name)}</span>`;e.setAttribute('aria-label',s.name);e.dataset.place=s.pid;pl.append(e);els.set(s.id,e)});
    stops.forEach(s=>{let e=els.get(s.id);const fresh=!e;if(fresh){e=document.createElement('button');e.type='button';pl.append(e);els.set(s.id,e)}
      e.className='mk'+(s.home?' home':'')+(e.classList.contains('edge')?' edge':'')+(fresh&&o.pop?' pop':'');e.dataset.stop=s.id;e.setAttribute('aria-label',(s.n?s.n+'번째, ':'')+s.name);
      e.innerHTML=`<span class="mk-i">${stk(s.st)}</span>${s.n?`<b style="background:${s.col||''}">${s.n}</b>`:''}<em></em>`;if(s.col)e.style.setProperty('--c',s.col)});
    rt.innerHTML=(o.legs||[]).map(l=>{const a=arcOf(l.a,l.b);return `<path class="w" d="M${a[0]}Q${a[1]} ${a[2]}"/><path class="d" style="stroke:${l.col||''}" d="M${a[0]}Q${a[1]} ${a[2]}"/>`}).join('');
    legs=o.legs||[];draw();
    if(o.fit)flyTo(frame(o.pts||stops.map(s=>s.p),o.all),o.fit==='now'?1:650);
  }
  let legs=[];
  function stop(){run++;pn.hidden=true;prog.removeAttribute('d');host.classList.remove('flying');if(opt.onStop)opt.onStop()}
  async function play(){
    stop();if(!legs.length)return;const id=run;host.classList.add('flying');
    let done='';
    for(let i=0;i<legs.length;i++){
      const L=legs[i],a=arcOf(L.a,L.b),to=frame([L.a,L.b],true),from={...cam},ms=Math.max(1100,Math.min(2300,700+distKm(L.a,L.b)*160));
      to.k=Math.min(to.k,.75);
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
  function zoomAt(f,cx,cy){stop();const r=host.getBoundingClientRect(),px=(cx??r.left+w/2)-r.left-w/2,py=(cy??r.top+h/2)-r.top-h/2,k0=cam.k,k1=Math.max(.045,Math.min(1.5,k0*f));cam=clampCam({x:cam.x+px/k0-px/k1,y:cam.y+py/k0-py/k1,k:k1})}

  /* 손가락·마우스로 움직이기 */
  const pt=new Map();let moved=0,pinch=0;
  if(!opt.still){
    host.addEventListener('pointerdown',e=>{if(e.target.closest('.mp-b,.mk,.md'))return;pt.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(pt.size===2){const [a,b]=[...pt.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}try{host.setPointerCapture(e.pointerId)}catch(_){}});
    host.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);
      if(moved>4&&host.classList.contains('flying'))stop();
      pt.set(e.pointerId,[e.clientX,e.clientY]);
      if(pt.size===2){const [a,b]=[...pt.values()],L=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt(L/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=L}
      else if(moved>4){run++;cam=clampCam({...cam,x:cam.x-dx/cam.k,y:cam.y-dy/cam.k})}
      later()});
    const up=e=>{if(!pt.delete(e.pointerId))return;if(moved<6&&e.type==='pointerup'&&picker){const f=picker;picker=null;host.classList.remove('picking');f(inv(e.clientX,e.clientY))}};
    host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);
    host.addEventListener('wheel',e=>{if(!e.ctrlKey&&!host.closest('.mapc')?.classList.contains('big'))return;e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0022),e.clientX,e.clientY);draw()},{passive:false});
    host.addEventListener('dblclick',e=>{if(e.target.closest('.mp-b,.mk,.md'))return;zoomAt(1.8,e.clientX,e.clientY);draw()});
  }
  const ro=new ResizeObserver(()=>{if(!host.isConnected){ro.disconnect();run++;return}const nw=host.clientWidth,nh=host.clientHeight;if(!nw||(nw===w&&nh===h))return;const z=Math.min(nw,nh)/Math.min(w,h);w=nw;h=nh;if(opt.refit)cam=frame(stops.map(s=>s.p));else if(z>1.3||z<.77)cam.k*=Math.min(1.6,Math.max(.6,z));draw()});
  ro.observe(host);draw();
  return {host,set,play,stop,draw,fit:all=>flyTo(frame(stops.map(s=>s.p),all)),look:p=>flyTo({x:p[0],y:p[1],k:Math.max(cam.k,.55)}),zoom:f=>{const a={...cam};zoomAt(f);const b={...cam};cam=a;flyTo(b,240)},
    pick:f=>{stop();picker=f;host.classList.add('picking')},unpick:()=>{picker=null;host.classList.remove('picking')},flying:()=>host.classList.contains('flying')&&!pn.hidden,
    pulse:id=>{const e=els.get(id);if(e){e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')}},alive:()=>host.isConnected};
}
