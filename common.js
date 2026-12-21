/* 디자인 시안 A·B·C 공통 동작: 실시간 날씨·환율, 예약 접수 창, 시안 전환 */
(()=>{
const W='https://upload.wikimedia.org/wikipedia/commons/thumb/';
const PH={
  coast:W+'8/8c/Nha_Trang%2C_Vietnam_%2824158651103%29.jpg/960px-Nha_Trang%2C_Vietnam_%2824158651103%29.jpg',
  airport:W+'9/92/Flughafen_Cam_ranh.jpg/960px-Flughafen_Cam_ranh.jpg',
  hall:W+'6/63/S%C3%A2n_bay_Cam_Ranh_v%C3%A0o_n%C4%83m_2016.jpg/960px-S%C3%A2n_bay_Cam_Ranh_v%C3%A0o_n%C4%83m_2016.jpg',
  night:W+'3/36/Nha_Trang%2C_Vietnam_at_night_%2824267026625%29.jpg/960px-Nha_Trang%2C_Vietnam_at_night_%2824267026625%29.jpg',
  honmun:W+'5/5a/Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg/960px-Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg',
  bay:W+'d/dc/Island_in_Nha_Trang_Bay.jpg/960px-Island_in_Nha_Trang_Bay.jpg',
  ponagar:W+'6/64/Templo_Po_Nagar_01.jpg/960px-Templo_Po_Nagar_01.jpg',
  longson:W+'0/0a/Long_Son_Pagoda_4.jpg/960px-Long_Son_Pagoda_4.jpg',
  cove:W+'5/55/H%C3%B2n_N%E1%BB%99i%2C_Nha_Trang_Bay%2C_Vietnam.jpg/960px-H%C3%B2n_N%E1%BB%99i%2C_Nha_Trang_Bay%2C_Vietnam.jpg',
  live:'https://i.ytimg.com/vi/n8lmPY3dEfA/maxresdefault.jpg'
};
const CARS=[['sedan','4인승 세단','3명까지'],['suv','7인승 SUV','5명까지'],['van','16인승 밴','10명까지']];
const PRODUCTS=[
  {id:'pickup',cat:'차량',kind:'car',name:'깜란 공항 픽업',sub:'도착장에서 호텔까지 전용 차량',ph:'airport',from:25000,unit:'대',price:{sedan:25000,suv:32000,van:45000},fact:'약 45분, 24시간 운행'},
  {id:'hop',cat:'투어',kind:'tour',name:'나트랑 호핑투어',sub:'혼문 스노클링과 선상 점심',ph:'honmun',from:45000,unit:'1인',price:45000,child:35000,fact:'약 7시간 30분, 08:30 출발'},
  {id:'rent',cat:'차량',kind:'rent',name:'시간제 렌트카',sub:'기사 포함, 원하는 곳을 원하는 순서로',ph:'night',from:40000,unit:'4시간',hour:{sedan:10000,suv:12000,van:16000},fact:'4~10시간, 기사 포함'},
  {id:'city',cat:'투어',kind:'tour',name:'나트랑 시내 투어',sub:'포나가르 사원, 롱선사, 담시장',ph:'ponagar',from:35000,unit:'1인',price:35000,child:25000,fact:'약 4시간, 09:00 출발'},
  {id:'sending',cat:'차량',kind:'car',name:'깜란 공항 샌딩',sub:'호텔에서 출국장까지 전용 차량',ph:'hall',from:25000,unit:'대',price:{sedan:25000,suv:32000,van:45000},fact:'약 45분, 24시간 운행'}
];
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const pad=n=>String(n).padStart(2,'0');
const DOW=['일','월','화','수','목','금','토'];
const D=s=>new Date(s+'T12:00');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const md=s=>{const d=D(s);return `${d.getMonth()+1}.${d.getDate()}`};
const dow=s=>DOW[D(s).getDay()];
const WX=c=>c===0?'맑음':c<=2?'구름 조금':c===3?'흐림':c<=48?'안개':c<=57?'이슬비':c<=67?'비':c<=77?'눈':c<=82?'소나기':'뇌우';
const hopScore=(wave,wind)=>Math.round(Math.max(0,Math.min(10,10-(wave-.3)*6-Math.max(0,wind-15)*.25)));
const hopWord=s=>s>=6?'좋음':s>=3?'보통':'어려움';
const hopCls=s=>s>=6?'good':s>=3?'mid':'bad';
const P=id=>PRODUCTS.find(p=>p.id===id);

const NT=window.NT={PH,PRODUCTS,CARS,P,won,md,dow,iso,esc,hopWord,hopCls,now:null,fc:[],rate:{VND:26056,KRW:1342,RUB:83},loaded:false,_cb:[]};
NT.on=cb=>{NT.loaded?cb():NT._cb.push(cb)};
NT.best=()=>NT.fc.length?NT.fc.reduce((a,b)=>b.s>a.s?b:a):null;

/* 알림 */
let toastT;
NT.toast=m=>{let t=$('#nt-toast');if(!t){t=document.createElement('div');t.id='nt-toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)};

/* 시계 */
function clocks(){const u=Date.now();const f=h=>{const d=new Date(u+h*36e5);return pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())};
  $$('[data-clock]').forEach(e=>e.textContent=f(e.dataset.clock==='kr'?9:7))}

/* 날씨 */
function paintNow(){const n=NT.now;$$('[data-now]').forEach(e=>{const k=e.dataset.now;let v=n?n[k]:null;
  if(v==null)v='–';else if(k==='wave')v=(+v).toFixed(1);else if(k==='sea')v=Math.round(v);e.textContent=v})}
async function loadWeather(){
  try{
    const q='latitude=12.245&longitude=109.25&timezone=Asia%2FHo_Chi_Minh';
    const [w,m]=await Promise.all([
      fetch('https://api.open-meteo.com/v1/forecast?'+q+'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,precipitation_probability_max,sunset').then(r=>r.json()),
      fetch('https://marine-api.open-meteo.com/v1/marine?'+q+'&current=wave_height,sea_surface_temperature&daily=wave_height_max').then(r=>r.json())]);
    NT.now={t:Math.round(w.current.temperature_2m),feel:Math.round(w.current.apparent_temperature),sky:WX(w.current.weather_code),
      wind:Math.round(w.current.wind_speed_10m),wave:m.current?.wave_height??1,sea:m.current?.sea_surface_temperature??27,sunset:(w.daily.sunset?.[0]||'').slice(11,16)};
    NT.fc=w.daily.time.slice(0,7).map((t,i)=>{const wave=m.daily.wave_height_max[i]??1,wind=w.daily.wind_speed_10m_max[i]??15;
      return {date:t,wave,wind:Math.round(wind),s:hopScore(wave,wind),sky:WX(w.daily.weather_code[i]),hi:Math.round(w.daily.temperature_2m_max[i]),lo:Math.round(w.daily.temperature_2m_min[i]),rain:w.daily.precipitation_probability_max?.[i]??0}});
  }catch(e){NT.now=null;NT.fc=[]}
  NT.loaded=true;paintNow();NT._cb.forEach(f=>f());
}

/* 환전 */
function paintFx(){const i=$('[data-fx-in]');if(!i)return;const v=parseFloat((i.value||'0').replace(/[^0-9.]/g,''))||0;
  $$('[data-fx-out]').forEach(e=>{const n=Math.round(v*NT.rate[e.dataset.fxOut]).toLocaleString('ko-KR');if(e.textContent!==n){e.textContent=n;e.classList.remove('nt-flash');void e.offsetWidth;e.classList.add('nt-flash')}});
  $$('[data-fx-chip]').forEach(c=>c.classList.toggle('on',+c.dataset.fxChip===v));
  if(i.dataset.fxAuto!=null)i.style.width=(Math.max(1,i.value.length)+.4)+'ch'}
function loadRate(){fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(j=>{if(j.rates){NT.rate={VND:j.rates.VND,KRW:j.rates.KRW,RUB:j.rates.RUB};
  const d=new Date(j.time_last_update_unix*1000);$$('[data-fx-at]').forEach(e=>e.textContent=`${d.getMonth()+1}월 ${d.getDate()}일 환율`);paintFx()}}).catch(()=>{})}

/* 예약 접수 창 */
let O=null;
const priceOf=o=>{const p=P(o.id);return p.kind==='car'?p.price[o.car]:p.kind==='rent'?p.hour[o.car]*o.hours:p.price*o.adult+p.child*o.child};
function openBook(id,date){
  const t=iso(new Date());
  O={id:id||'pickup',date:date&&date>=t?date:'',car:'sedan',hours:4,adult:2,child:0};
  let d=$('#nt-bk');if(!d){d=document.createElement('dialog');d.id='nt-bk';d.setAttribute('aria-label','예약 접수');document.body.append(d);
    d.addEventListener('click',e=>{if(e.target===d)d.close()})}
  drawBook();d.showModal();
}
function drawBook(){
  const d=$('#nt-bk'),p=P(O.id),t=iso(new Date());
  const stp=(k,l,s,min)=>`<div class="bk-row"><span><b>${l}</b><small>${s}</small></span><span class="bk-stp"><button type="button" data-stp="${k}" data-d="-1" ${O[k]<=min?'disabled':''} aria-label="${l} 줄이기">−</button><output>${O[k]}</output><button type="button" data-stp="${k}" data-d="1" aria-label="${l} 늘리기">+</button></span></div>`;
  const cars=()=>`<div class="bk-f"><label>차량</label><div class="bk-opts">${CARS.map(([k,n,c])=>`<button type="button" class="${O.car===k?'on':''}" data-car="${k}"><b>${n}</b><small>${c}</small></button>`).join('')}</div></div>`;
  d.innerHTML=`<form class="bk" novalidate>
    <header><h2>예약 접수</h2><button type="button" class="bk-x" aria-label="닫기">✕</button></header>
    <div class="bk-body">
      <div class="bk-f"><label for="bk-p">상품</label><select id="bk-p">${PRODUCTS.map(x=>`<option value="${x.id}" ${x.id===O.id?'selected':''}>${x.name}</option>`).join('')}</select></div>
      <div class="bk-f"><label for="bk-d">이용일</label><input type="date" id="bk-d" min="${t}" value="${O.date}" required></div>
      ${p.kind==='tour'?`<div class="bk-f"><label>인원</label>${stp('adult','성인','만 12세 이상',1)}${stp('child','아동','만 4세 ~ 11세',0)}</div>`:cars()}
      ${p.kind==='rent'?`<div class="bk-f"><label>이용 시간</label><div class="bk-opts h">${[4,6,8,10].map(h=>`<button type="button" class="${O.hours===h?'on':''}" data-h="${h}"><b>${h}시간</b></button>`).join('')}</div></div>`:''}
      <div class="bk-two"><div class="bk-f"><label for="bk-n">예약자 이름</label><input id="bk-n" autocomplete="name" value="${esc(O.name||'')}" required></div>
      <div class="bk-f"><label for="bk-c">연락처</label><input id="bk-c" placeholder="카카오톡 ID 또는 전화번호" value="${esc(O.contact||'')}" required></div></div>
    </div>
    <footer><div><small>예상 금액</small><b id="bk-sum">${won(priceOf(O))}</b></div><button class="bk-go">예약 접수</button></footer>
    <p class="bk-note">지금 결제하지 않습니다. 현지에서 차량과 좌석을 확인한 뒤 확정 안내를 드립니다.</p>
  </form>`;
  const keep=()=>{O.date=$('#bk-d').value;O.name=$('#bk-n').value;O.contact=$('#bk-c').value};
  $('.bk-x',d).onclick=()=>d.close();
  $('#bk-p').onchange=e=>{keep();O.id=e.target.value;drawBook()};
  $$('[data-car]',d).forEach(b=>b.onclick=()=>{keep();O.car=b.dataset.car;drawBook()});
  $$('[data-h]',d).forEach(b=>b.onclick=()=>{keep();O.hours=+b.dataset.h;drawBook()});
  $$('[data-stp]',d).forEach(b=>b.onclick=()=>{keep();const k=b.dataset.stp;O[k]=Math.max(k==='adult'?1:0,Math.min(20,O[k]+ +b.dataset.d));drawBook()});
  $('form',d).onsubmit=e=>{e.preventDefault();keep();let bad=null;
    [['#bk-d',O.date&&O.date>=t],['#bk-n',O.name.trim()],['#bk-c',O.contact.trim().length>=3]].forEach(([s,ok])=>{$(s).classList.toggle('err',!ok);if(!ok&&!bad)bad=$(s)});
    if(bad){bad.focus();NT.toast('빈 칸을 채워 주세요');return}
    const no='NT'+O.date.slice(2).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
    try{const L=JSON.parse(localStorage.getItem('nt-sian-bk')||'[]');L.push({...O,no,price:priceOf(O)});localStorage.setItem('nt-sian-bk',JSON.stringify(L))}catch(_){}
    const opt=p.kind==='tour'?`성인 ${O.adult}명${O.child?`, 아동 ${O.child}명`:''}`:CARS.find(c=>c[0]===O.car)[1]+(p.kind==='rent'?`, ${O.hours}시간`:'');
    d.innerHTML=`<div class="bk bk-done"><div class="bk-ok" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
      <h2>예약이 접수됐습니다</h2><p>현지 담당자가 확인한 뒤 확정 안내를 보내 드립니다.</p>
      <dl><div><dt>접수 번호</dt><dd>${no}</dd></div><div><dt>상품</dt><dd>${p.name}</dd></div><div><dt>이용일</dt><dd>${md(O.date)} (${dow(O.date)})</dd></div><div><dt>선택</dt><dd>${opt}</dd></div><div><dt>예상 금액</dt><dd>${won(priceOf(O))}</dd></div></dl>
      <div class="bk-btns"><button type="button" class="bk-sub" data-kakao>카카오톡 상담</button><button type="button" class="bk-go" id="bk-close">확인</button></div>
      <p class="bk-note">시안 화면이라 실제로 접수되지는 않습니다.</p></div>`;
    $('#bk-close').onclick=()=>d.close()};
}
NT.book=openBook;

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-book]');if(b){e.preventDefault();openBook(b.dataset.book||'pickup',b.dataset.date);return}
  if(e.target.closest('[data-kakao]')){e.preventDefault();NT.toast('카카오톡 채널 상담으로 연결됩니다 (채널 개설 후)');return}
  if(e.target.closest('[data-soon]')){e.preventDefault();NT.toast('시안에서는 열리지 않는 화면입니다');return}
  const pl=e.target.closest('[data-play]');if(pl){const l=pl.closest('[data-live]');if(l&&!l.querySelector('iframe')){l.classList.add('playing');
    l.insertAdjacentHTML('beforeend','<iframe src="https://www.youtube-nocookie.com/embed/n8lmPY3dEfA?autoplay=1&mute=1&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1" allow="autoplay; encrypted-media" allowfullscreen title="나트랑 실시간 바다"></iframe>');
    (l.querySelector('[data-vc]')||l).insertAdjacentHTML('beforeend','<div class="nt-vc"><button type="button" data-full aria-label="전체 화면으로 보기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><span>전체 화면</span></button><a href="https://www.youtube.com/watch?v=n8lmPY3dEfA" target="_blank" rel="noopener" aria-label="유튜브에서 보기"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.760-1.770C18.250 5 12 5 12 5s-6.250 0-7.840.43A2.500 2.500 0 0 0 2.400 7.200 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.800 2.500 2.500 0 0 0 1.760 1.770C5.750 19 12 19 12 19s6.250 0 7.840-.43a2.500 2.500 0 0 0 1.760-1.770A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800zM10 15V9l5.200 3z"/></svg><span>유튜브</span></a></div>');
    const f=l.querySelector('iframe'),k=Math.max(1,Math.ceil(360/(l.clientHeight||360))),W=k>1?k*100+'%':'';
    if(k>1){f.style.width=W;f.style.height=W;f.style.transform='scale('+1/k+')';f.style.transformOrigin='0 0'}
    const nudge=()=>{f.style.width='calc('+(W||'100%')+' - 1px)';requestAnimationFrame(()=>requestAnimationFrame(()=>f.style.width=W))};
    const go=()=>{try{['mute','playVideo'].forEach(fn=>f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:[]}),'*'))}catch(_){}};
    f.addEventListener('load',()=>{nudge();[300,1200,2500,4500].forEach(t=>setTimeout(go,t));setTimeout(nudge,1200)});if(window.ResizeObserver)new ResizeObserver(nudge).observe(l)}}
  const fu=e.target.closest('[data-full]');if(fu){const f=fu.closest('[data-live]').querySelector('iframe'),rq=f&&(f.requestFullscreen||f.webkitRequestFullscreen);
    if(rq){try{const p=rq.call(f);if(p&&p.catch)p.catch(()=>open('https://www.youtube.com/watch?v=n8lmPY3dEfA','_blank','noopener'))}catch(_){open('https://www.youtube.com/watch?v=n8lmPY3dEfA','_blank','noopener')}}else open('https://www.youtube.com/watch?v=n8lmPY3dEfA','_blank','noopener');return}
  const c=e.target.closest('[data-fx-chip]');if(c){$('[data-fx-in]').value=c.dataset.fxChip;paintFx()}
});
document.addEventListener('input',e=>{if(e.target.matches('[data-fx-in]'))paintFx()});

/* 공통 모양: 예약 창, 알림, 시안 전환 (색과 글꼴은 각 시안의 --bk-* 값을 따른다) */
const css=`
[data-live].playing{background:#000}[data-live].playing>img{visibility:hidden}
.nt-vc{position:absolute;right:8px;bottom:8px;z-index:4;display:flex;gap:6px}
.nt-vc button,.nt-vc a{width:34px;height:34px;border-radius:99px;border:0;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:rgba(0,0,0,.62);color:#fff;cursor:pointer;text-decoration:none;font:inherit;font-weight:700;font-size:15px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.nt-vc svg{width:18px;height:18px;flex:none}.nt-vc span{display:none}
.nt-vc button:hover,.nt-vc a:hover{background:rgba(0,0,0,.85)}.nt-vc :focus-visible{outline:2px solid #fff;outline-offset:2px}
[data-vc]{display:contents}[data-vc] .nt-vc{position:static;gap:10px;flex-wrap:wrap}
[data-vc] .nt-vc button,[data-vc] .nt-vc a{width:auto;height:54px;padding:0 20px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35)}[data-vc] .nt-vc span{display:inline}
[data-live] iframe:fullscreen{pointer-events:auto}
#nt-toast{position:fixed;left:50%;bottom:92px;transform:translate(-50%,12px);background:#101820;color:#fff;font-size:14px;font-weight:600;padding:11px 18px;border-radius:99px;opacity:0;pointer-events:none;transition:.25s;z-index:300;max-width:88vw;text-align:center}
#nt-toast.on{opacity:1;transform:translate(-50%,0)}
.nt-flash{animation:ntf .5s}@keyframes ntf{from{opacity:.25}}
#nt-bk{border:0;padding:0;background:none;max-width:none;max-height:none;width:100%;height:100%;display:none;color:var(--bk-ink,#111)}
#nt-bk[open]{display:grid;place-items:end center}
#nt-bk::backdrop{background:rgba(6,16,26,.55);backdrop-filter:blur(3px)}
.bk{width:min(100%,520px);max-height:92dvh;overflow:auto;background:var(--bk-bg,#fff);border-radius:var(--bk-r,18px) var(--bk-r,18px) 0 0;font-family:var(--bk-font,inherit);animation:bkin .32s cubic-bezier(.2,.8,.2,1)}
@keyframes bkin{from{transform:translateY(40px);opacity:0}}
.bk header{display:flex;justify-content:space-between;align-items:center;padding:20px 22px 6px}
.bk h2{font-size:21px;font-weight:800;margin:0;font-family:var(--bk-head,inherit)}
.bk-x{width:38px;height:38px;border-radius:50%;border:0;background:none;font-size:17px;cursor:pointer;color:inherit}
.bk-body{padding:8px 22px 4px}
.bk-f{margin-bottom:14px}.bk-f label{display:block;font-size:13px;font-weight:700;opacity:.65;margin-bottom:6px}
.bk select,.bk input{width:100%;height:50px;border-radius:var(--bk-ir,10px);border:1.5px solid var(--bk-line,#D5DBE0);background:var(--bk-in,#fff);color:inherit;font:inherit;font-size:16px;padding:0 14px;outline:0}
.bk select:focus,.bk input:focus{border-color:var(--bk-accent,#111)}.bk .err{border-color:#E5484D}
.bk-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bk-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.bk-opts.h{grid-template-columns:repeat(4,1fr)}
.bk-opts button{padding:11px 6px;border-radius:var(--bk-ir,10px);border:1.5px solid var(--bk-line,#D5DBE0);background:var(--bk-in,#fff);color:inherit;font:inherit;cursor:pointer;text-align:center;transition:.15s}
.bk-opts b{display:block;font-size:14px}.bk-opts small{font-size:12px;opacity:.6}
.bk-opts button.on{border-color:var(--bk-accent,#111);background:var(--bk-accent,#111);color:var(--bk-on,#fff)}
.bk-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0}.bk-row b{display:block;font-size:15px}.bk-row small{font-size:12px;opacity:.6}
.bk-stp{display:flex;align-items:center;gap:4px}.bk-stp button{width:40px;height:40px;border-radius:50%;border:1.5px solid var(--bk-line,#D5DBE0);background:var(--bk-in,#fff);color:inherit;font-size:19px;cursor:pointer}
.bk-stp button:disabled{opacity:.3}.bk-stp output{width:34px;text-align:center;font-weight:800;font-size:17px}
.bk footer{position:sticky;bottom:0;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 22px;background:var(--bk-bg,#fff);border-top:1px solid var(--bk-line,#D5DBE0)}
#nt-bk .bk footer{color:var(--bk-ink,#111);font-size:16px}#nt-bk .bk footer small{display:block;font-size:12px;opacity:.6}#nt-bk .bk footer b{font-size:24px;font-weight:800;letter-spacing:-.02em;color:inherit;font-family:inherit}
.bk-go,.bk-sub{height:52px;padding:0 26px;border-radius:var(--bk-br,12px);border:0;font:inherit;font-size:16px;font-weight:800;cursor:pointer;transition:transform .12s}
.bk-go{background:var(--bk-cta,#E8590C);color:var(--bk-cta-on,#fff)}.bk-sub{background:none;box-shadow:inset 0 0 0 1.5px var(--bk-line,#D5DBE0);color:inherit}
.bk-go:active,.bk-sub:active{transform:scale(.97)}
.bk-note{font-size:12.5px;opacity:.6;margin:0;padding:0 22px 18px;text-align:center}
.bk-done{padding:34px 22px 8px;text-align:center}.bk-done>p{margin:6px 0 18px;opacity:.7;font-size:15px}
.bk-ok{width:60px;height:60px;border-radius:50%;background:var(--bk-accent,#111);color:var(--bk-on,#fff);display:grid;place-items:center;margin:0 auto 14px;animation:bkpop .5s cubic-bezier(.2,1.6,.4,1)}
@keyframes bkpop{from{transform:scale(.3);opacity:0}}
.bk-done dl{margin:0 0 18px;text-align:left;border:1.5px solid var(--bk-line,#D5DBE0);border-radius:var(--bk-ir,10px);padding:6px 16px}
.bk-done dl div{display:flex;justify-content:space-between;padding:9px 0;font-size:15px}.bk-done dl div+div{border-top:1px dashed var(--bk-line,#D5DBE0)}
.bk-done dt{opacity:.6}.bk-done dd{margin:0;font-weight:700}
.bk-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.bk-btns button{padding:0}
@media(min-width:760px){#nt-bk[open]{place-items:center}.bk{border-radius:var(--bk-r,18px)}#nt-toast{bottom:36px}}
#nt-sw{position:fixed;left:12px;bottom:calc(12px + var(--sw-b,0px));z-index:250;display:flex;align-items:center;gap:2px;background:rgba(16,24,32,.88);backdrop-filter:blur(8px);border-radius:99px;padding:4px 4px 4px 12px;font:600 12px/1 Pretendard,system-ui,sans-serif;color:#fff}
#nt-sw span{opacity:.7;margin-right:4px}#nt-sw a{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;text-decoration:none}
#nt-sw a.on{background:#fff;color:#101820}
@media(prefers-reduced-motion:reduce){.bk,.bk-ok,.nt-flash{animation:none}}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
const cur=(location.pathname.match(/sian-([abc])/)||[])[1];
document.body.insertAdjacentHTML('beforeend',`<nav id="nt-sw" aria-label="시안 전환"><span>시안</span>${['a','b','c'].map(k=>`<a href="sian-${k}.html" class="${k===cur?'on':''}">${k.toUpperCase()}</a>`).join('')}</nav>`);

clocks();setInterval(clocks,20000);paintFx();loadWeather();loadRate();
})();
