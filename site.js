/* TOVI 나트랑 본 사이트 (시안 B 디자인) */
/* ───────── 운영 설정: 정식 운영 때 이 부분만 바꾸면 됨 ───────── */
const CONFIG={
  kakaoChannel:'',   // 카카오톡 채널 채팅 주소 (예: https://pf.kakao.com/_xxxx/chat). 상담용
  priceNote:'표시 가격은 화면 확인용 예시입니다.',
  demoNote:'지금은 시험 운영 화면입니다. 접수 내용이 아직 운영자에게 전달되지 않고 이 기기에만 저장됩니다.'
};
const LIVE_ID='n8lmPY3dEfA';
const W='https://upload.wikimedia.org/wikipedia/commons/thumb/';
const PH={
  coast:{u:W+'8/8c/Nha_Trang%2C_Vietnam_%2824158651103%29.jpg/960px-Nha_Trang%2C_Vietnam_%2824158651103%29.jpg',t:'나트랑 해변 전경',by:'cloud.shepherd',lic:'CC BY 2.0'},
  airport:{u:W+'9/92/Flughafen_Cam_ranh.jpg/960px-Flughafen_Cam_ranh.jpg',t:'깜란 국제공항',by:'Kontrollstellekundl',lic:'CC BY-SA 3.0'},
  hall:{u:W+'6/63/S%C3%A2n_bay_Cam_Ranh_v%C3%A0o_n%C4%83m_2016.jpg/960px-S%C3%A2n_bay_Cam_Ranh_v%C3%A0o_n%C4%83m_2016.jpg',t:'깜란 공항 출국장',by:'Phương Huy',lic:'퍼블릭 도메인'},
  night:{u:W+'3/36/Nha_Trang%2C_Vietnam_at_night_%2824267026625%29.jpg/960px-Nha_Trang%2C_Vietnam_at_night_%2824267026625%29.jpg',t:'나트랑 해안도로 야경',by:'cloud.shepherd',lic:'CC BY 2.0'},
  honmun:{u:W+'5/5a/Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg/960px-Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg',t:'혼문섬 앞바다',by:'Nguyen Hung Vu',lic:'CC BY 2.0'},
  bay:{u:W+'d/dc/Island_in_Nha_Trang_Bay.jpg/960px-Island_in_Nha_Trang_Bay.jpg',t:'나트랑 만의 섬',by:'Baoothersks',lic:'CC BY-SA 4.0'},
  ponagar:{u:W+'6/64/Templo_Po_Nagar_01.jpg/960px-Templo_Po_Nagar_01.jpg',t:'포나가르 사원',by:'RG72',lic:'CC BY-SA 4.0'},
  longson:{u:W+'0/0a/Long_Son_Pagoda_4.jpg/960px-Long_Son_Pagoda_4.jpg',t:'롱선사 좌불상',by:'Christophe95',lic:'CC BY-SA 4.0'},
  cove:{u:W+'5/55/H%C3%B2n_N%E1%BB%99i%2C_Nha_Trang_Bay%2C_Vietnam.jpg/960px-H%C3%B2n_N%E1%BB%99i%2C_Nha_Trang_Bay%2C_Vietnam.jpg',t:'나트랑 만의 해변',by:'Minh Duc Ly',lic:'퍼블릭 도메인'}
};
const CARS=[{k:'sedan',n:'4인승 세단',cap:'3명, 여행 가방 3개까지'},{k:'suv',n:'7인승 SUV',cap:'5명, 여행 가방 5개까지'},{k:'van',n:'16인승 밴',cap:'10명, 여행 가방 10개까지'}];
const CAR_INC=['전용 차량과 기사','유류비, 통행료, 공항 주차비','항공편 지연 시 추가 요금 없이 대기'];
const PRODUCTS=[
  {id:'pickup',cat:'차량',kind:'car',name:'깜란 공항 픽업',sub:'도착장에서 호텔까지 전용 차량',ph:['airport','coast'],from:25000,unit:'대',
   price:{sedan:25000,suv:32000,van:45000},defTime:'15:00',
   facts:[['소요','약 45분'],['거리','약 35km'],['운행','24시간']],
   desc:'도착장 출구에서 예약자 이름이 적힌 팻말을 든 기사가 기다립니다. 다른 손님과 함께 타지 않고 호텔 앞까지 바로 갑니다.',
   inc:[...CAR_INC,'이름 팻말 미팅'],exc:['기사 팁 (선택)'],
   meet:'깜란 국제공항 국제선 도착장 출구'},
  {id:'hop',cat:'투어',kind:'tour',name:'나트랑 호핑투어',sub:'혼문 스노클링과 선상 점심',ph:['honmun','bay','cove'],from:45000,unit:'1인',
   price:45000,child:35000,defTime:'08:30',
   facts:[['소요','약 7시간 30분'],['출발','08:30'],['최소','2명']],
   desc:'물이 맑기로 이름난 혼문 해양보호구역에서 스노클링을 하고, 배 위에서 점심을 먹은 뒤 작은 해변에서 쉬다 돌아옵니다.',
   plan:[['08:30','호텔 픽업, 선착장 이동'],['09:30','혼문 해양보호구역 스노클링'],['11:30','혼못 앞바다 물놀이'],['12:30','선상 점심'],['14:00','미니 비치 자유 시간'],['16:00','호텔 도착']],
   inc:['호텔 왕복 픽업','보트, 스노클 장비, 구명조끼','점심 식사와 생수','섬 입장료'],exc:['해양 스포츠 (패러세일링, 제트스키 등)','음료, 개인 경비'],
   meet:'숙소 로비 (시내 호텔 기준)',wx:1},
  {id:'rent',cat:'차량',kind:'rent',name:'시간제 렌트카',sub:'기사 포함, 원하는 곳을 원하는 순서로',ph:['night','coast'],from:40000,unit:'4시간',
   hour:{sedan:10000,suv:12000,van:16000},defTime:'09:00',
   facts:[['이용','4~10시간'],['기사','포함'],['범위','나트랑 시내']],
   desc:'시간 안에서는 목적지와 순서를 자유롭게 정할 수 있습니다. 마트, 맛집, 마사지, 관광지를 하루에 묶을 때 편합니다.',
   inc:['전용 차량과 기사','유류비'],exc:['관광지 입장료, 주차비','시내 밖 이동 (깜란, 양베이 등)은 추가 요금','기사 팁 (선택)'],
   meet:'숙소 로비 또는 원하는 장소'},
  {id:'city',cat:'투어',kind:'tour',name:'나트랑 시내 투어',sub:'포나가르 사원, 롱선사, 담시장',ph:['ponagar','longson'],from:35000,unit:'1인',
   price:35000,child:25000,defTime:'09:00',
   facts:[['소요','약 4시간'],['출발','09:00 / 14:00'],['최소','2명']],
   desc:'참파 왕국 때 지은 포나가르 사원과 하얀 좌불상이 있는 롱선사를 돌고, 담시장에서 장을 보며 마무리합니다.',
   plan:[['09:00','호텔 픽업'],['09:30','포나가르 사원'],['10:40','롱선사'],['11:40','나트랑 대성당 (외관)'],['12:10','담시장'],['13:00','호텔 도착']],
   inc:['호텔 왕복 픽업','전용 차량과 기사','관광지 입장료'],exc:['식사, 개인 경비'],
   meet:'숙소 로비 (시내 호텔 기준)'},
  {id:'sending',cat:'차량',kind:'car',name:'깜란 공항 샌딩',sub:'호텔에서 출국장까지 전용 차량',ph:['hall','night'],from:25000,unit:'대',
   price:{sedan:25000,suv:32000,van:45000},defTime:'11:00',
   facts:[['소요','약 45분'],['거리','약 35km'],['운행','24시간']],
   desc:'호텔 로비에서 만나 출국장 앞에 내려 드립니다. 출발 시간은 항공편 출발 3시간 전을 권합니다.',
   inc:CAR_INC.slice(0,2),exc:['기사 팁 (선택)'],
   meet:'숙소 로비'}
];
const PARTNERS=[['호텔','hotel','숙소 제휴'],['맛집','food','식당 제휴'],['마사지','massage','마사지 숍 제휴'],['관광상품','sights','입장권·체험 제휴']];
const REFUND=[['이용일 3일 전까지','전액 환불'],['이용일 2일 전 ~ 1일 전','50% 환불'],['이용일 당일, 연락 없이 불참','환불 불가'],['기상 악화, 출항 금지로 취소','전액 환불 또는 날짜 변경']];
const ST={wait:'접수 대기',ok:'예약 확정',done:'이용 완료',cancel:'취소'};
const DAYS=[
 ['도착하는 날',[['15:00','깜란 공항 도착','입국 심사와 짐 찾기까지 약 40분'],['T','pickup'],['16:30','호텔 체크인','시내 호텔 기준 약 45분 이동'],['18:30','해변 산책과 저녁','첫날은 가볍게']]],
 ['바다 나가는 날',[['08:30','호텔 로비에서 출발','수영복은 안에 입고 나오세요'],['T','hop'],['16:00','호텔 도착','씻고 쉬는 시간'],['19:00','야시장 구경','걸어서 다녀올 거리']]],
 ['시내 도는 날',[['09:00','오전 반나절',''],['T','city'],['14:00','오후는 마음대로','마트, 마사지, 카페를 한 번에'],['T','rent']]],
 ['돌아가는 날',[['11:00','체크아웃','짐은 차에 싣고 움직이면 편합니다'],['T','sending'],['14:00','깜란 공항 도착','출발 3시간 전 도착을 권합니다']]]
];

/* ───────── 도구 ───────── */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=id=>PRODUCTS.find(p=>p.id===id);
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const img=(k,lazy=true)=>`<img src="${PH[k].u}" alt="${PH[k].t}"${lazy?' loading="lazy"':''}>`;
const IL=id=>`img/b-${id}.webp`;
const art=(id,alt='')=>`<img src="${IL(id)}" alt="${alt}" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()">`;
const DOW=['일','월','화','수','목','금','토'];
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const D=s=>new Date(s+'T12:00');
const today=()=>iso(new Date());
const addDays=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const md=s=>{const d=D(s);return `${d.getMonth()+1}.${d.getDate()}`};
const dow=s=>DOW[D(s).getDay()];
const mdw=s=>`${md(s)} (${dow(s)})`;
const full=s=>{const d=D(s);return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${dow(s)})`};
const diff=(a,b)=>Math.round((D(a)-D(b))/864e5);
const uid=()=>Math.random().toString(36).slice(2,9);
const ic=(d,s=24,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const chev=`<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>`;
const arrow='<span class="go" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
const PLANE='<g stroke="#10182B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M17 19.5L46 13 6 25z" fill="#C9D6F5"/><path d="M17 19.5L46 13 22 31z" fill="#1257E0"/><path d="M2 5l44 8-29 6.5z" fill="#fff"/></g>';
const TI={now:'<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
  shop:'<path d="M4 8a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2a2 2 0 000-4z"/><path d="M14 6v12" stroke-dasharray="2 3"/>',
  trip:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  my:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'};
const WX=c=>c===0?'맑음':c<=2?'구름 조금':c===3?'흐림':c<=48?'안개':c<=57?'이슬비':c<=67?'비':c<=77?'눈':c<=82?'소나기':'뇌우';
const wide=()=>matchMedia('(min-width:900px)').matches;
const ticket=(p,href)=>`<a class="tk" href="${href||'#/p/'+p.id}"><span class="pic">${art(p.id)}</span>
  <span class="tx"><span class="cat">${p.cat}</span><b>${p.name}</b><span class="s">${p.sub}</span><span class="p">${won(p.from)}부터<small>${p.unit} 기준</small></span></span>${arrow}</a>`;

/* ───────── 저장 ───────── */
const KEY='tovi-v2';
const blank=()=>({trip:null,bookings:[],day:0,me:{name:'',ctype:'kakao',contact:''}});
let S;try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=blank()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const bookingOf=id=>S.bookings.find(b=>b.id===id);
const live=b=>b.status!=='cancel';

/* ───────── 가격 ───────── */
function priceOf(p,o){
  if(p.kind==='car')return p.price[o.car];
  if(p.kind==='rent')return p.hour[o.car]*o.hours;
  return p.price*o.adult+p.child*o.child;
}
function linesOf(p,b){
  const car=CARS.find(c=>c.k===b.car);
  const L=[['이용일',full(b.date)]];
  if(p.kind==='car'){L.push([p.id==='pickup'?'도착 시간':'출발 시간',b.time],['차량',car.n],['인원',b.adult+'명']);if(b.flight)L.push(['항공편',b.flight])}
  if(p.kind==='rent')L.push(['시작 시간',b.time],['이용 시간',b.hours+'시간'],['차량',car.n],['인원',b.adult+'명']);
  if(p.kind==='tour')L.push(['인원',`성인 ${b.adult}명`+(b.child?`, 아동 ${b.child}명`:'')]);
  if(b.hotel)L.push(['숙소',b.hotel]);
  return L;
}
function textOf(b){const p=P(b.pid);
  return [`[TOVI 나트랑 예약 접수] ${b.no}`,`상품: ${p.name}`,...linesOf(p,b).map(([k,v])=>`${k}: ${v}`),`예약자: ${b.name}`,`연락처: ${b.ctype==='kakao'?'카카오톡 ':''}${b.contact}`,b.req?`요청 사항: ${b.req}`:'',`예상 금액: ${won(b.price)}`].filter(Boolean).join('\n');
}
function newOrder(id,preDate){
  const p=P(id), t=S.trip, min=addDays(today(),1);
  const td=t?t.days.map(d=>d.date).filter(d=>d>=min):[];
  const date=preDate&&preDate>=min?preDate:(td.length?(id==='sending'?td.at(-1):td[0]):'');
  return {pid:id,date,car:'sedan',hours:6,adult:t?Math.max(1,t.people):2,child:0,time:p.defTime,flight:'',hotel:t?.hotel||'',name:S.me.name,ctype:S.me.ctype,contact:S.me.contact,req:'',agree:false};
}

/* ───────── 창, 알림 ───────── */
function openSheet(title,html){$('#sheet').innerHTML=`<div class="sheet-h"><h2>${title}</h2><button class="x" id="sx" aria-label="닫기">${ic('<path d="M5 5l14 14M19 5L5 19"/>',20,2.4)}</button></div>`+html;
  $('#sheet').classList.add('on');$('#scrim').classList.add('on');$('#sx').onclick=closeSheet;$('#sheet').scrollTop=0}
function closeSheet(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on')}
$('#scrim').onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)}
function ask(title,body,yes,fn){openSheet(title,`<p class="mute" style="margin-bottom:18px">${body}</p><div class="g2"><button class="btn w" id="a-no">닫기</button><button class="btn" id="a-yes">${yes}</button></div>`);
  $('#a-no').onclick=closeSheet;$('#a-yes').onclick=()=>{closeSheet();fn()}}
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}}
const flash=el=>{if(!el)return;el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')};
function kakao(){if(CONFIG.kakaoChannel)window.open(CONFIG.kakaoChannel,'_blank','noopener');else toast('카카오톡 상담 채널을 준비하고 있습니다')}

/* ───────── 실시간 영상 ───────── */
const YT='https://www.youtube.com/watch?v='+LIVE_ID;
function playLive(l){
  if(!l||l.querySelector('iframe'))return;
  l.classList.add('playing');
  l.insertAdjacentHTML('beforeend',`<iframe src="https://www.youtube-nocookie.com/embed/${LIVE_ID}?autoplay=1&mute=1&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1" allow="autoplay; encrypted-media" allowfullscreen title="나트랑 실시간 바다"></iframe>
    <div class="vc"><button type="button" data-full aria-label="전체 화면으로 보기">${ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',18,2.2)}</button><a href="${YT}" target="_blank" rel="noopener" aria-label="유튜브에서 보기"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 00-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 001.76-1.77A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3z"/></svg></a></div>`);
  /* 작은 칸에서는 유튜브가 자동 재생을 막을 수 있어, 크게 띄운 뒤 줄여서 보여 준다 */
  const f=l.querySelector('iframe'),k=Math.max(1,Math.ceil(360/(l.clientHeight||360))),Wd=k>1?k*100+'%':'';
  if(k>1){f.style.width=Wd;f.style.height=Wd;f.style.transform='scale('+1/k+')';f.style.transformOrigin='0 0'}
  const nudge=()=>{f.style.width='calc('+(Wd||'100%')+' - 1px)';requestAnimationFrame(()=>requestAnimationFrame(()=>f.style.width=Wd))};
  const start=()=>{try{['mute','playVideo'].forEach(fn=>f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:[]}),'*'))}catch(_){}};
  f.addEventListener('load',()=>{nudge();[300,1200,2500,4500].forEach(t=>setTimeout(start,t));setTimeout(nudge,1200)});
  if(window.ResizeObserver)new ResizeObserver(nudge).observe(l);
}
function fullLive(l){const f=l.querySelector('iframe'),rq=f&&(f.requestFullscreen||f.webkitRequestFullscreen),out=()=>window.open(YT,'_blank','noopener');
  if(!rq)return out();try{const p=rq.call(f);if(p&&p.catch)p.catch(out)}catch(_){out()}}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-kakao]')){e.preventDefault();kakao();return}
  const pl=e.target.closest('[data-play]');if(pl){playLive(pl.closest('[data-live]'));return}
  const fu=e.target.closest('[data-full]');if(fu)fullLive(fu.closest('[data-live]'));
});

/* ───────── 실시간 자료 ───────── */
let NOW=null, FC=[], WLOADED=false, hopSel=null, RATE={VND:26300,KRW:1380,RUB:80}, RATE_AT='';
const hopScore=(wave,wind)=>Math.round(Math.max(0,Math.min(10,10-(wave-.3)*6-Math.max(0,wind-15)*.25)));
const hopCls=s=>s>=6?'good':s>=3?'mid':'bad';
const hopWord=s=>s>=6?'좋음':s>=3?'보통':'어려움';
const bestDay=()=>FC.reduce((a,b)=>b.s>a.s?b:a);
async function loadWeather(){
  try{
    const q='latitude=12.245&longitude=109.25&timezone=Asia%2FHo_Chi_Minh';
    const [w,m]=await Promise.all([
      fetch('https://api.open-meteo.com/v1/forecast?'+q+'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,precipitation_probability_max,sunset').then(r=>r.json()),
      fetch('https://marine-api.open-meteo.com/v1/marine?'+q+'&current=wave_height,sea_surface_temperature&daily=wave_height_max').then(r=>r.json())]);
    NOW={t:Math.round(w.current.temperature_2m),feel:Math.round(w.current.apparent_temperature),sky:WX(w.current.weather_code),
      wind:Math.round(w.current.wind_speed_10m),wave:m.current?.wave_height,sea:m.current?.sea_surface_temperature,sunset:(w.daily.sunset?.[0]||'').slice(11,16)};
    FC=w.daily.time.slice(0,7).map((t,i)=>{const wave=m.daily.wave_height_max[i]??1,wind=w.daily.wind_speed_10m_max[i]??15;
      return {date:t,wave,wind:Math.round(wind),s:hopScore(wave,wind),sky:WX(w.daily.weather_code[i]),hi:Math.round(w.daily.temperature_2m_max[i]),lo:Math.round(w.daily.temperature_2m_min[i]),rain:w.daily.precipitation_probability_max?.[i]??0}});
    hopSel=bestDay().date;
  }catch(e){NOW=null;FC=[]}
  WLOADED=true;
  const r=route().name; if(r==='now'){paintNow();paintStamps()} else if(r==='trip'||r==='detail')render();
}
function loadRate(){fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(j=>{if(j.rates){RATE={VND:j.rates.VND,KRW:j.rates.KRW,RUB:j.rates.RUB};
  const d=new Date(j.time_last_update_unix*1000);RATE_AT=`${d.getMonth()+1}월 ${d.getDate()}일 환율`;if($('#usd'))paintFx()}}).catch(()=>{})}

/* ───────── 길 찾기 ───────── */
function route(){const h=location.hash.replace(/^#\/?/,'');const [a,...r]=h.split('/');
  const map={'':'now',trip:'trip',shop:'shop',my:'my',p:'detail',order:'order',done:'done',b:'booking',info:'info',share:'share'};
  return {name:map[a]||'now',arg:r.join('/')}}
const MAIN=[['now','#/','홈','지금 나트랑'],['shop','#/shop','차량·투어','차량·투어'],['trip','#/trip','내 여행','내 여행'],['my','#/my','예약 확인','예약 확인']];
const PARENT={detail:'shop',order:'shop',done:'shop',booking:'my',share:'trip'};
let lastRoute='', onScrollPage=null;
function render(){
  const r=route(), sub=!['now','trip','shop','my'].includes(r.name), cur=PARENT[r.name]||r.name;
  onScrollPage=null;
  document.body.classList.toggle('sub',sub);
  const waiting=S.bookings.some(b=>b.status==='wait');
  $('#tabbar').innerHTML=MAIN.map(([k,h,n])=>`<a class="tab ${k===r.name?'on':''}" href="${h}" ${k===r.name?'aria-current="page"':''}>${k==='my'&&waiting?'<span class="dot"></span>':''}<i>${ic(TI[k],22)}</i>${n}</a>`).join('');
  $('#gnb').innerHTML=MAIN.map(([k,h,,n])=>`<a class="${k===cur?'on':''}" href="${h}">${n}</a>`).join('');
  const key=r.name+'/'+r.arg, fresh=key!==lastRoute;
  ({now:vNow,trip:vTrip,shop:vShop,my:vMy,detail:vDetail,order:vOrder,done:vDone,booking:vBooking,info:vInfo,share:vShare})[r.name](r.arg);
  if(fresh){window.scrollTo(0,0);const m=$('#main');m.classList.remove('pgin');if(lastRoute){void m.offsetWidth;m.classList.add('pgin')}lastRoute=key}
}
window.addEventListener('hashchange',()=>{closeSheet();render()});
window.addEventListener('scroll',()=>{$('#top').classList.toggle('sc',scrollY>6);if(onScrollPage)onScrollPage()},{passive:true});
$('#back').onclick=()=>{if(history.length>1)history.back();else location.hash='#/'};
const go=h=>{if(location.hash===h)render();else location.hash=h};
const crumb=(...a)=>`<nav class="crumb" aria-label="현재 위치">${a.map(([n,h])=>h?`<a href="${h}">${n}</a>${ic('<path d="M9 5l7 7-7 7"/>',13,2.4)}`:`<span>${n}</span>`).join('')}</nav>`;
const band=(h1,sub='',top='',extra='')=>`<div class="band"><div class="wrap">${top}<h1>${h1}</h1>${sub?`<p>${sub}</p>`:''}${extra}</div></div>`;
const tripState=t=>{const td=today();return td<t.start?`출발 ${diff(t.start,td)}일 전`:td>t.end?'다녀온 여행':`여행 ${diff(td,t.start)+1}일째`};

/* ───────── 홈 ───────── */
const TRUST=`<div class="trust">
  <div><i>${ic('<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',24)}</i><span><b>나트랑 현지에서 직접 운영</b>차량과 투어를 중간 업체 없이 직접 배정합니다.</span></div>
  <div><i>${ic('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',24)}</i><span><b>확정 전에는 결제하지 않습니다</b>좌석과 차량을 확인한 뒤 결제 방법을 안내합니다.</span></div>
  <div><i>${ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',24)}</i><span><b>카카오톡 한국어 상담</b>예약 전 궁금한 점, 변경, 현지 문의 모두 한국어로 받습니다.</span></div></div>`;
const HOW=`<ol class="how">
  <li><div><b>예약 접수</b><span>날짜와 인원을 고르고 홈페이지에서 바로 접수합니다.</span></div></li>
  <li><div><b>현지 확인</b><span>나트랑 담당자가 차량과 좌석을 확인합니다.</span></div></li>
  <li><div><b>확정 안내</b><span>확정되면 결제 방법을 알려 드립니다. 그 전에는 결제하지 않습니다.</span></div></li></ol>`;
function planTicket(){const t=S.trip;
  if(!t)return `<a class="tk plan" href="#/trip"><span class="tx"><span class="cat">무료</span><b>내 여행 일정 만들기</b><span class="s">날짜만 넣으면 일정표가 생기고, 예약한 차량과 투어가 자동으로 들어갑니다</span></span>${arrow}</a>`;
  const n=t.days.length;
  return `<a class="tk plan" href="#/trip"><span class="tx"><span class="cat">${tripState(t)}</span><b>나트랑 ${n-1}박 ${n}일</b><span class="s">${mdw(t.start)} ~ ${mdw(t.end)}, 일정 ${t.days.reduce((a,d)=>a+d.items.length,0)}개</span></span>${arrow}</a>`}
let dayPick=0;
function vNow(){
  const min=addDays(today(),1);
  $('#main').innerHTML=`<div class="home">
  <section class="hero"><div class="wrap hero-g">
    <div>
      <h1>나트랑, 내리는<br>순간부터 <span>편하게</span></h1>
      <p class="lede">공항 픽업, 렌트카, 호핑투어를 현지에서 직접 운영합니다. 날짜만 고르면 예약 접수까지 1분이면 됩니다.</p>
      <form class="quick" id="quick">
        <label><small>무엇을</small><select id="q-p" aria-label="상품">${PRODUCTS.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select></label>
        <label><small>언제</small><input type="date" id="q-d" min="${min}" aria-label="이용일"></label>
        <button class="btn">예약하기</button>
      </form>
    </div>
    <div class="art"><img src="img/b-hero.webp" alt="나트랑 만 풍경 그림" onerror="this.onerror=null;this.src='${PH.coast.u}'">
      <svg class="plane" viewBox="0 0 76 34" aria-hidden="true"><path d="M2 22c8-5 16 4 26-2" fill="none" stroke="#10182B" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1 5"/><g transform="translate(28 0)">${PLANE}</g></svg></div>
  </div></section>

  <div class="pass-w"><div class="wrap">
    <div class="pass">
      <div class="main">
        <div class="route"><div><b>인천</b><small>한국 <span data-clock="kr">--:--</span></small></div>
          <div class="ln"><svg width="34" height="24" viewBox="0 0 48 34" aria-hidden="true">${PLANE}</svg></div>
          <div style="text-align:right"><b>나트랑</b><small>현지 <span data-clock="vn">--:--</span></small></div></div>
        <div class="cells">
          <div><small>기온</small><b><span data-now="t">–</span>°</b></div>
          <div><small>날씨</small><b data-now="sky">–</b></div>
          <div><small>파도</small><b><span data-now="wave">–</span>m</b></div>
          <div><small>바람</small><b><span data-now="wind">–</span>km/h</b></div>
          <div><small>수온</small><b><span data-now="sea">–</span>°</b></div>
          <div><small>일몰</small><b data-now="sunset">–</b></div>
        </div>
      </div>
      <div class="stub" data-live>
        <img src="https://i.ytimg.com/vi/${LIVE_ID}/maxresdefault.jpg" onerror="this.onerror=null;this.src='${PH.coast.u}'" alt="나트랑 혼총 해변 실시간 화면"><span class="tg">실시간 바다</span>
        <button class="btn w pl" data-play>재생</button>
      </div>
    </div>
  </div></div>

  <section class="hs" id="day"><div class="wrap day-g">
    <div>
      <h2>어떤 날을<br>준비할까요</h2>
      <p class="sub">날을 고르면 그날의 흐름과 예약할 것이 보입니다.</p>
      <div class="dtabs" id="dtabs" role="tablist">${DAYS.map((d,i)=>`<button role="tab" data-i="${i}">${d[0]}</button>`).join('')}</div>
    </div>
    <ol class="tl" id="tl"></ol>
  </div></section>

  <section class="hs stamp-s" id="hop"><div class="wrap">
    <h2>호핑 가기 좋은 날에<br>도장을 찍어 뒀어요</h2>
    <p class="sub">파도와 바람 예보로 계산한 10점 만점 점수입니다. 날짜를 눌러 보세요.</p>
    <div class="stamps" id="stamps"></div>
    <div class="verdict" id="verdict"><p>예보를 불러오는 중입니다.</p></div>
  </div></section>

  <section class="hs" id="goods"><div class="wrap">
    <div class="sec-h"><div><h2>차량과 투어</h2><p class="sub" style="margin:0">표를 누르면 자세한 내용과 요금이 열립니다.</p></div><a class="tlink" href="#/shop">전체 보기</a></div>
    <div class="grid" style="margin-top:26px">${PRODUCTS.map(p=>ticket(p)).join('')}${planTicket()}</div>
  </div></section>

  <section class="hs" id="fx" style="padding-top:0"><div class="wrap duo">
    <div class="rcpt">
      <h3>환전 계산</h3><span class="at" id="fx-at">오늘 환율</span>
      <label class="fx-in"><span>$</span><input id="usd" inputmode="decimal" value="100" aria-label="달러 금액" autocomplete="off"></label>
      <div class="fxc" id="fxc">${[100,200,300].map(v=>`<button type="button" data-v="${v}">$${v}</button>`).join('')}</div>
      <div class="fxo"><span>베트남 동</span><span><b id="o-vnd"></b><i>동</i></span></div>
      <div class="fxo"><span>한국 원</span><span><b id="o-krw"></b><i>원</i></span></div>
      <div class="fxo"><span>러시아 루블</span><span><b id="o-rub"></b><i>루블</i></span></div>
    </div>
    <div>
      <h2>예약은 홈페이지에서,<br>상담은 카카오톡으로</h2>
      ${HOW}
      <div class="btns"><a class="btn" href="#/shop">차량·투어 보기</a><a class="btn w" href="#/info/contact">카카오톡 상담</a></div>
    </div>
  </div></section>
  </div>`;
  $('#quick').onsubmit=e=>{e.preventDefault();const d=$('#q-d').value;go('#/order/'+$('#q-p').value+(d?'/'+d:''))};
  $('#dtabs').onclick=e=>{const b=e.target.closest('button');if(b)showDay(+b.dataset.i)};
  $('#stamps').onclick=e=>{const b=e.target.closest('.st');if(b){hopSel=b.dataset.d;paintStamps()}};
  $('#usd').oninput=()=>paintFx(true);
  $('#usd').onfocus=e=>e.target.select();
  $('#fxc').onclick=e=>{const c=e.target.closest('button');if(c){$('#usd').value=c.dataset.v;paintFx(true)}};
  showDay(dayPick);tick();paintNow();paintStamps();paintFx();
}
function showDay(i){dayPick=i;$$('#dtabs button').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j)});
  $('#tl').innerHTML=DAYS[i][1].map((r,k)=>r[0]==='T'?`<li style="animation-delay:${k*70}ms"><span></span>${ticket(P(r[1]))}</li>`:`<li style="animation-delay:${k*70}ms"><time>${r[0]}</time><p>${r[1]}<small>${r[2]}</small></p></li>`).join('')}
function tick(){const u=Date.now(),f=h=>{const d=new Date(u+h*36e5);return pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())};
  $$('[data-clock]').forEach(e=>e.textContent=f(e.dataset.clock==='kr'?9:7))}
setInterval(tick,15000);
function paintNow(){const n=NOW;$$('[data-now]').forEach(e=>{const k=e.dataset.now;let v=n?n[k]:null;
  if(v==null)v='–';else if(k==='wave')v=(+v).toFixed(1);else if(k==='sea')v=Math.round(v);e.textContent=v})}
function paintStamps(){
  if(!$('#stamps'))return;
  if(!FC.length){$('#stamps').innerHTML='';$('#verdict').innerHTML=`<p>${WLOADED?'예보를 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.':'예보를 불러오는 중입니다.'}</p>`;return}
  const tmr=addDays(today(),1), d=FC.find(x=>x.date===hopSel)||FC[0];
  $('#stamps').innerHTML=FC.map((x,i)=>`<button class="st ${hopCls(x.s)} ${x.date===d.date?'on':''}" data-d="${x.date}" aria-pressed="${x.date===d.date}" aria-label="${mdw(x.date)} 호핑 지수 ${x.s}점, ${x.sky}"><i><b>${x.s}</b><em>${hopWord(x.s)}</em></i><span>${md(x.date)} ${i?dow(x.date):'오늘'}</span><small>${x.sky} ${x.hi}°</small></button>`).join('');
  const act=d.s<3?`<a class="btn w" href="#/p/city">이 날은 시내 투어</a>`:d.date<tmr?`<a class="btn w" href="#/info/contact">당일 예약은 상담</a>`:`<a class="btn b" href="#/order/hop/${d.date}">이 날 호핑 예약</a>`;
  $('#verdict').innerHTML=`<p><strong>${mdw(d.date)} 호핑 지수 ${d.s}점, ${hopWord(d.s)}</strong>${d.sky}, 기온 ${d.lo}° ~ ${d.hi}°, 파도 ${d.wave.toFixed(1)}m, 바람 ${d.wind}km/h, 비 올 확률 ${d.rain}%</p>${act}`;
}
function paintFx(anim){
  const v=parseFloat(($('#usd').value||'0').replace(/[^0-9.]/g,''))||0;
  [['#o-vnd','VND'],['#o-krw','KRW'],['#o-rub','RUB']].forEach(([s,k])=>{const e=$(s),n=Math.round(v*RATE[k]).toLocaleString('ko-KR');if(e.textContent!==n){e.textContent=n;if(anim)flash(e)}});
  $$('#fxc button').forEach(c=>c.classList.toggle('on',+c.dataset.v===v));
  if(RATE_AT)$('#fx-at').textContent=RATE_AT;
}

/* ───────── 차량·투어 목록, 상세 ───────── */
function vShop(){
  $('#main').innerHTML=`${band('차량·투어','나트랑 현지에서 직접 운영하는 상품입니다. 표를 누르면 자세한 내용과 요금이 열립니다.')}
  <div class="wrap">
    <section class="sec"><div class="sec-h"><h2>직접 운영하는 차량과 투어</h2><span class="xs mute">${PRODUCTS.length}가지</span></div><div class="grid">${PRODUCTS.map(p=>ticket(p)).join('')}${planTicket()}</div></section>
    <section class="sec"><div class="sec-h"><h2>호텔·맛집·마사지·관광상품</h2><span class="xs mute">제휴 준비 중</span></div>
      <div class="partners">${PARTNERS.map(([n,k,s])=>`<div class="pt"><span class="pic">${art(k)}</span><b>${n}</b><small>${s}</small><i>준비 중</i></div>`).join('')}</div></section>
    <section class="sec">${TRUST}</section>
    <p class="xs mute" style="margin-top:18px">${CONFIG.priceNote}</p>
  </div>`;
}
function priceTable(p){
  if(p.kind==='car')return CARS.map(c=>`<tr><td><b>${c.n}</b><small>${c.cap}</small></td><td>${won(p.price[c.k])}</td></tr>`).join('');
  if(p.kind==='rent')return CARS.map(c=>`<tr><td><b>${c.n}</b><small>${c.cap}</small></td><td>시간당 ${won(p.hour[c.k])}</td></tr>`).join('');
  return `<tr><td><b>성인</b><small>만 12세 이상</small></td><td>${won(p.price)}</td></tr><tr><td><b>아동</b><small>만 4세 ~ 11세</small></td><td>${won(p.child)}</td></tr><tr><td><b>유아</b><small>만 3세 이하</small></td><td>무료</td></tr>`;
}
const stepper=(k,b,s,minv,val)=>`<div class="cnt"><div><b>${b}</b><small>${s}</small></div><div class="stp" data-k="${k}" data-min="${minv}"><button type="button" data-d="-1" aria-label="${b} 줄이기">−</button><output>${val}</output><button type="button" data-d="1" aria-label="${b} 늘리기">+</button></div></div>`;
let O=null;
function vDetail(id){
  const p=P(id); if(!p)return go('#/shop');
  if(!O||O.pid!==id)O=newOrder(id);
  const o=O, min=addDays(today(),1);
  const best=p.wx&&FC.length?bestDay():null;
  const secs=[['s-price','요금'],...(p.plan?[['s-plan','일정']]:[]),['s-inc','포함 사항'],['s-meet','만나는 곳'],['s-refund','취소·환불']];
  $('#main').innerHTML=`<div class="band dt"><div class="wrap">${crumb(['차량·투어','#/shop'],[p.name])}
    <div class="dt-h"><div><span class="cat">${p.cat}</span><h1>${p.name}</h1><p>${p.desc}</p></div><div class="dt-art">${art(p.id)}</div></div></div></div>
  <div class="wrap"><div class="cols">
    <div>
      <div class="gal" id="gal"><img src="img/p-${p.id}.jpg" alt="${p.name}" onerror="this.remove()">${p.ph.slice(0,2).map(k=>img(k,false)).join('')}</div>
      <dl class="facts">${p.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${best&&best.s>=3?`<div class="notice" style="margin-top:14px">이번 주에는 <b>${mdw(best.date)}</b> 바다가 가장 잔잔합니다. 파도 ${best.wave.toFixed(1)}m, 호핑 지수 ${best.s}점.</div>`:''}
      <div class="anch" id="anch">${secs.map(([k,n],i)=>`<button data-s="${k}" class="${i?'':'on'}">${n}</button>`).join('')}</div>
      <div class="blk" id="s-price"><h2>요금</h2><table class="tt pr">${priceTable(p)}</table><p class="xs mute" style="margin-top:10px">${CONFIG.priceNote}</p></div>
      ${p.plan?`<div class="blk" id="s-plan"><h2>일정</h2><ol class="tl plain">${p.plan.map(([t,x])=>`<li><time>${t}</time><p>${x}</p></li>`).join('')}</ol><p class="xs mute">현지 사정에 따라 순서와 시간이 달라질 수 있습니다.</p></div>`:''}
      <div class="blk" id="s-inc"><h2>포함</h2><ul class="ul">${p.inc.map(x=>`<li>${x}</li>`).join('')}</ul><h2 style="margin:22px 0 12px">불포함</h2><ul class="ul no">${p.exc.map(x=>`<li>${x}</li>`).join('')}</ul></div>
      <div class="blk" id="s-meet"><h2>만나는 곳</h2><p>${p.meet}</p></div>
      <div class="blk" id="s-refund"><h2>취소·환불</h2><table class="tt pr">${REFUND.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div>
    </div>
    <aside>
      <div class="bookbox" id="bb">
        <div class="bb-h"><span class="cat">${p.cat}</span><h3>${p.name}</h3></div>
        <div class="bb-b">
          <div class="amt"><span class="mute sm">예상 금액</span><b id="q-amt"></b></div>
          <div class="f"><label for="q-date">이용일</label><input class="in" type="date" id="q-date" min="${min}" value="${o.date}"></div>
          ${p.kind!=='tour'?`<div class="f"><label for="q-car">차량</label><select class="in" id="q-car">${CARS.map(c=>`<option value="${c.k}" ${o.car===c.k?'selected':''}>${c.n} (${c.cap.split(',')[0]})</option>`).join('')}</select></div>`:''}
          ${p.kind==='rent'?`<div class="f"><label for="q-hours">이용 시간</label><select class="in" id="q-hours">${[4,6,8,10].map(h=>`<option value="${h}" ${o.hours===h?'selected':''}>${h}시간</option>`).join('')}</select></div>`:''}
          ${p.kind==='tour'?`<div class="f"><span>인원</span><div>${stepper('adult','성인','만 12세 이상',1,o.adult)}${stepper('child','아동','만 4세 ~ 11세',0,o.child)}</div></div>`:''}
          <a class="btn full" href="#/order/${p.id}" style="margin-top:6px">예약하기</a>
          <p class="xs mute" style="margin-top:10px;text-align:center">지금 결제하지 않습니다.</p>
        </div>
      </div>
      <div class="bar"><div class="wrap"><div class="amt"><b>${won(p.from)}부터</b><small>${p.unit} 기준</small></div><a class="btn" href="#/order/${p.id}">예약하기</a></div></div>
    </aside>
  </div></div>`;
  const amt=()=>{$('#q-amt').textContent=won(priceOf(p,o));flash($('#q-amt'));
    $$('#bb .stp').forEach(s=>{const k=s.dataset.k;s.querySelector('output').textContent=o[k];s.querySelector('[data-d="-1"]').disabled=o[k]<=+s.dataset.min;s.querySelector('[data-d="1"]').disabled=o[k]>=20})};
  $('#bb').addEventListener('change',()=>{o.date=$('#q-date').value;if($('#q-car'))o.car=$('#q-car').value;if($('#q-hours'))o.hours=+$('#q-hours').value;amt()});
  $('#bb').addEventListener('click',e=>{const b=e.target.closest('.stp button');if(!b)return;const s=b.closest('.stp');o[s.dataset.k]=Math.max(+s.dataset.min,Math.min(20,o[s.dataset.k]+ +b.dataset.d));amt()});
  amt();
  const btns=$$('#anch button');
  $('#anch').onclick=e=>{const b=e.target.closest('button');if(b)$('#'+b.dataset.s).scrollIntoView({behavior:'smooth',block:'start'})};
  onScrollPage=()=>{const line=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))+76;let cur=secs[0][0];
    for(const [k] of secs){const el=$('#'+k);if(el&&el.getBoundingClientRect().top<=line)cur=k}
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=secs.at(-1)[0];
    btns.forEach(b=>{const on=b.dataset.s===cur;if(on&&!b.classList.contains('on')){const a=$('#anch');a.scrollLeft=b.offsetLeft-a.clientWidth/2+b.clientWidth/2}b.classList.toggle('on',on)})};
}

/* ───────── 예약 접수 ───────── */
function vOrder(arg){
  const [id,preDate]=arg.split('/'); const p=P(id); if(!p)return go('#/shop');
  const t=S.trip, min=addDays(today(),1);
  const tripDates=t?t.days.map(d=>d.date).filter(d=>d>=min):[];
  if(!O||O.pid!==id||preDate){O=newOrder(id,preDate); if(preDate)history.replaceState(null,'','#/order/'+id)}
  const o=O;
  const carOpt=()=>`<div class="f"><span>차량</span><div class="opt" id="o-car">${CARS.map(c=>`<button type="button" data-c="${c.k}" class="${o.car===c.k?'on':''}"><span><b>${c.n}</b><small>${c.cap}</small></span><i>${p.kind==='rent'?'시간당 ':''}${won((p.price||p.hour)[c.k])}</i></button>`).join('')}</div></div>`;
  $('#main').innerHTML=`${band('예약 접수','',crumb(['차량·투어','#/shop'],[p.name,'#/p/'+p.id],['예약 접수']),`<div class="band-p"><span class="pic">${art(p.id)}</span><span><small>${p.cat}</small><b>${p.name}</b></span></div>`)}
  <div class="wrap"><form class="cols" id="of" novalidate>
    <div>
      <div class="fs"><h2>이용 정보</h2>
        <div class="f" id="f-date"><label for="o-date">이용일</label>
          ${tripDates.length?`<div class="seg" id="o-dates" style="margin-bottom:6px">${tripDates.map(d=>`<button type="button" data-d="${d}" class="${d===o.date?'on':''}">${mdw(d)}</button>`).join('')}</div>`:''}
          <input class="in" type="date" id="o-date" min="${min}" value="${o.date}"><em>이용일을 골라 주세요. 내일부터 예약할 수 있습니다.</em></div>
        ${p.kind==='car'?`<div class="g2"><div class="f"><label for="o-time">${id==='pickup'?'항공편 도착 시간':'호텔 출발 시간'}</label><input class="in" type="time" id="o-time" value="${o.time}"></div><div class="f"><label for="o-flight">항공편명</label><input class="in" id="o-flight" value="${esc(o.flight)}" placeholder="예: VJ839" autocomplete="off"></div></div>`:''}
        ${p.kind==='rent'?`<div class="f"><label for="o-time">시작 시간</label><input class="in" type="time" id="o-time" value="${o.time}"></div><div class="f"><span>이용 시간</span><div class="seg" id="o-hours">${[4,6,8,10].map(h=>`<button type="button" data-h="${h}" class="${h===o.hours?'on':''}">${h}시간</button>`).join('')}</div></div>`:''}
        ${p.kind!=='tour'?carOpt():''}
        <div class="f"><span>인원</span><div>${p.kind==='tour'?stepper('adult','성인','만 12세 이상',1,o.adult)+stepper('child','아동','만 4세 ~ 11세',0,o.child):stepper('adult','탑승 인원','유아 포함',1,o.adult)}</div></div>
        <div class="f"><label for="o-hotel">${id==='sending'?'출발 숙소':p.kind==='rent'?'만날 장소':'숙소'}</label><input class="in" id="o-hotel" value="${esc(o.hotel)}" placeholder="호텔 이름" autocomplete="off"></div>
      </div>
      <div class="fs"><h2>예약자</h2>
        <div class="f" id="f-name"><label for="o-name">이름</label><input class="in" id="o-name" value="${esc(o.name)}" placeholder="여권과 같은 이름" autocomplete="name"><em>이름을 적어 주세요.</em></div>
        <div class="f" id="f-contact"><span>연락 방법</span><div class="seg" id="o-ctype" style="margin-bottom:6px"><button type="button" data-t="kakao" class="${o.ctype==='kakao'?'on':''}">카카오톡 ID</button><button type="button" data-t="phone" class="${o.ctype==='phone'?'on':''}">휴대전화</button></div>
          <input class="in" id="o-contact" value="${esc(o.contact)}" autocomplete="off" aria-label="연락처"><em>확정 안내를 받을 연락처를 적어 주세요.</em></div>
        <div class="f"><label for="o-req">요청 사항 <span class="mute" style="font-weight:500">(선택)</span></label><textarea class="in" id="o-req" placeholder="카시트, 짐이 많은 경우 등">${esc(o.req)}</textarea></div>
      </div>
      <div class="fs" id="f-agree"><div class="f"><label class="chk"><input type="checkbox" id="o-agree" ${o.agree?'checked':''}><span><a href="#/info/refund" class="tlink">취소·환불 규정</a>과 예약 처리를 위한 <a href="#/info/privacy" class="tlink">개인정보 수집·이용</a>에 동의합니다.</span></label><em>동의가 필요합니다.</em></div></div>
    </div>
    <aside>
      <div class="rcpt sum" id="o-sum"></div>
      <button class="btn full desk" type="submit" style="margin-top:26px">예약 접수</button>
      <p class="xs mute desk" style="margin-top:10px;text-align:center">지금 결제하지 않습니다. 확정 안내 때 결제 방법을 알려 드립니다.</p>
      <div class="bar"><div class="wrap"><div class="amt"><b id="o-amt"></b><small>현지 확인 후 확정</small></div><button class="btn" type="submit">예약 접수</button></div></div>
    </aside>
  </form></div>`;
  let lastPr=null;
  const paint=()=>{
    const pr=priceOf(p,o);
    $('#o-sum').innerHTML=`<h3>접수 내용</h3><dl><dt>상품</dt><dd>${p.name}</dd>${o.date?linesOf(p,o).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join(''):'<dt>이용일</dt><dd class="mute">고르지 않음</dd>'}</dl><div class="tot"><span>예상 금액</span><b id="o-tot">${won(pr)}</b></div>`;
    $('#o-amt').textContent=won(pr);
    if(lastPr!==null&&lastPr!==pr){flash($('#o-tot'));flash($('#o-amt'))} lastPr=pr;
    $('#o-contact').placeholder=o.ctype==='kakao'?'카카오톡 ID':'010-0000-0000';
    $('#o-contact').inputMode=o.ctype==='phone'?'tel':'text';
    $$('#of .stp').forEach(s=>{const k=s.dataset.k;s.querySelector('output').textContent=o[k];s.querySelector('[data-d="-1"]').disabled=o[k]<=+s.dataset.min;s.querySelector('[data-d="1"]').disabled=o[k]>=20});
  };
  const f=$('#of');
  f.addEventListener('input',()=>{o.date=$('#o-date').value;if($('#o-time'))o.time=$('#o-time').value;if($('#o-flight'))o.flight=$('#o-flight').value.trim().toUpperCase();
    o.hotel=$('#o-hotel').value.trim();o.name=$('#o-name').value.trim();o.contact=$('#o-contact').value.trim();o.req=$('#o-req').value.trim();o.agree=$('#o-agree').checked;
    $$('#o-dates button').forEach(b=>b.classList.toggle('on',b.dataset.d===o.date));
    if(o.date>=min)$('#f-date').classList.remove('err'); if(o.name)$('#f-name').classList.remove('err');
    if(o.contact.length>=3)$('#f-contact').classList.remove('err'); if(o.agree)$('#f-agree .f').classList.remove('err');
    paint()});
  f.addEventListener('click',e=>{
    const b=e.target.closest('button[type=button]'); if(!b)return;
    const on=(sel,x)=>$$(sel+' button').forEach(y=>y.classList.toggle('on',y===x));
    if(b.dataset.d&&b.closest('#o-dates')){o.date=b.dataset.d;$('#o-date').value=o.date;on('#o-dates',b);$('#f-date').classList.remove('err')}
    else if(b.dataset.h){o.hours=+b.dataset.h;on('#o-hours',b)}
    else if(b.dataset.c){o.car=b.dataset.c;on('#o-car',b)}
    else if(b.dataset.t){o.ctype=b.dataset.t;on('#o-ctype',b)}
    else if(b.closest('.stp')){const s=b.closest('.stp');o[s.dataset.k]=Math.max(+s.dataset.min,Math.min(20,o[s.dataset.k]+ +b.dataset.d))}
    paint()});
  f.onsubmit=e=>{e.preventDefault();
    const bad=[]; const mark=(id,c)=>{$(id).classList.toggle('err',c);if(c)bad.push(id)};
    mark('#f-date',!o.date||o.date<min); mark('#f-name',!o.name); mark('#f-contact',o.contact.length<3); mark('#f-agree .f',!o.agree);
    if(bad.length){$(bad[0]).scrollIntoView({block:'center',behavior:'smooth'});toast('빠진 항목을 확인해 주세요');return}
    const d=new Date();
    const b={...o,id:uid(),no:`NT${String(d.getFullYear()).slice(2)}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.random().toString(36).slice(2,6).toUpperCase()}`,status:'wait',price:priceOf(p,o),at:Date.now()};
    delete b.agree; S.bookings.push(b); S.me={name:o.name,ctype:o.ctype,contact:o.contact};
    const day=S.trip?.days.find(x=>x.date===b.date);
    if(day){day.items.push({id:uid(),time:b.time,title:p.name,memo:b.hotel||'',bid:b.id});sortDay(day)}
    save(); O=null; history.replaceState(null,'','#/done/'+b.id); render();
  };
  paint();
}
function sumBlock(b){const p=P(b.pid);return `<div class="rcpt sum"><h3>접수 내용</h3><dl><dt>상품</dt><dd>${p.name}</dd>${linesOf(p,b).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}<dt>예약자</dt><dd>${esc(b.name)}</dd><dt>연락처</dt><dd>${b.ctype==='kakao'?'카카오톡 ':''}${esc(b.contact)}</dd>${b.req?`<dt>요청 사항</dt><dd>${esc(b.req)}</dd>`:''}</dl><div class="tot"><span>예상 금액</span><b>${won(b.price)}</b></div></div>`}
function vDone(id){
  const b=bookingOf(id); if(!b)return go('#/my');
  $('#main').innerHTML=`<div class="band done"><div class="wrap">
      <div class="bigstamp" aria-hidden="true"><b>접수</b><small>완료</small></div>
      <h1>예약이 접수됐습니다</h1><p>현지 담당자가 차량과 좌석을 확인한 뒤 확정 안내를 드립니다.</p><span class="bno">접수 번호 ${b.no}</span></div></div>
  <div class="wrap"><div class="narrow slim" style="padding-top:30px">
    ${sumBlock(b)}
    <div class="g2" style="margin-top:30px"><a class="btn" href="#/b/${b.id}">예약 내용 보기</a><a class="btn w" href="#/trip">내 여행 일정</a></div>
    <p class="xs mute" style="margin-top:14px;text-align:center">지금 결제하지 않습니다. 확정 안내 때 결제 방법을 알려 드립니다.</p>
    <p class="demo">${CONFIG.demoNote}</p>
  </div></div>`;
}
function vBooking(id){
  const b=bookingOf(id); if(!b)return go('#/my');
  const p=P(b.pid), step={wait:1,ok:2,done:3}[b.status];
  $('#main').innerHTML=`${band(p.name,'',crumb(['예약 확인','#/my'],[b.no]),`<span class="bno">접수 번호 ${b.no}</span>`)}
  <div class="wrap"><div class="narrow slim">
    ${b.status==='cancel'?`<div class="notice" style="margin:26px 0 20px">취소된 예약입니다.</div>`
      :`<ol class="prog">${['접수','현지 확인','예약 확정','이용 완료'].map((n,i)=>`<li class="${i<=step?'on':''}">${n}</li>`).join('')}</ol>`}
    ${sumBlock(b)}
    <div class="g2" style="margin-top:30px"><a class="btn w" href="#/p/${p.id}">상품 정보</a><button class="btn w" id="k-copy">접수 내용 복사</button></div>
    <a class="btn full" href="#/info/contact" style="margin-top:10px">카카오톡 상담</a>
    ${b.status==='wait'?`<p class="demo">${CONFIG.demoNote}</p>`:''}
    ${live(b)&&b.status!=='done'?`<p style="margin-top:24px;text-align:center"><button class="tlink bad" id="k-cancel">예약 취소</button></p>`:''}
    ${b.status==='wait'?`<p style="margin-top:14px;text-align:center"><button class="tlink soft" id="k-ok">시험용: 확정된 화면 미리 보기</button></p>`:''}
  </div></div>`;
  $('#k-copy').onclick=()=>copy(textOf(b)).then(ok=>toast(ok?'접수 내용을 복사했습니다':'복사하지 못했습니다'));
  if($('#k-ok'))$('#k-ok').onclick=()=>{b.status='ok';save();render();toast('확정 상태로 바꿨습니다')};
  if($('#k-cancel'))$('#k-cancel').onclick=()=>ask('예약을 취소할까요?',`${p.name}, ${mdw(b.date)}. 확정된 예약은 취소·환불 규정이 적용됩니다.`,'예약 취소',()=>{b.status='cancel';
    S.trip?.days.forEach(d=>d.items=d.items.filter(i=>i.bid!==b.id));save();render();toast('예약을 취소했습니다')});
}

/* ───────── 내 여행 ───────── */
const sortDay=d=>d.items.sort((a,b)=>a.time.localeCompare(b.time));
const itemCost=it=>{const b=it.bid&&bookingOf(it.bid);return b?(live(b)?b.price:0):(+it.cost||0)};
function makeDays(a,b,old=[]){const days=[];for(let d=a,i=0;d<=b&&i<30;d=addDays(d,1),i++)days.push({date:d,items:old[i]?.items||[],note:old[i]?.note||''});return days}
function tripForm(t){const s=t?.start||addDays(today(),14);
  return `<div class="g2"><div class="f"><label for="s-start">가는 날</label><input class="in" type="date" id="s-start" value="${s}"></div><div class="f"><label for="s-end">오는 날</label><input class="in" type="date" id="s-end" value="${t?.end||addDays(s,4)}"></div></div>
    <div class="f"><span>인원</span><div class="cnt" style="padding:0;border:0"><div><small>함께 가는 사람 모두</small></div><div class="stp"><button type="button" id="s-m" aria-label="인원 줄이기">−</button><output id="s-people">${t?.people||2}</output><button type="button" id="s-p" aria-label="인원 늘리기">+</button></div></div></div>
    <div class="f"><label for="s-hotel">숙소 <span class="mute" style="font-weight:500">(선택)</span></label><input class="in" id="s-hotel" value="${esc(t?.hotel||'')}" placeholder="호텔 이름" autocomplete="off"></div>
    <button class="btn full" id="s-go" style="margin-top:4px">${t?'저장':'일정 만들기'}</button>`}
function bindTripForm(t){
  const out=$('#s-people'); $('#s-m').onclick=()=>out.textContent=Math.max(1,+out.textContent-1); $('#s-p').onclick=()=>out.textContent=Math.min(20,+out.textContent+1);
  $('#s-start').onchange=()=>{if($('#s-end').value<$('#s-start').value)$('#s-end').value=addDays($('#s-start').value,4)};
  $('#s-go').onclick=()=>{const a=$('#s-start').value,b=$('#s-end').value;
    if(!a||!b||b<a){toast('오는 날이 가는 날보다 빠릅니다');return}
    if(diff(b,a)>29){toast('여행 기간은 30일까지 만들 수 있습니다');return}
    const old=t?t.days:[], n=diff(b,a)+1, lost=old.slice(n).some(d=>d.items.length);
    const apply=()=>{S.trip={start:a,end:b,people:+out.textContent,hotel:$('#s-hotel').value.trim(),days:makeDays(a,b,old)};S.day=Math.min(S.day,n-1);save();closeSheet();render()};
    if(lost)ask('일정이 줄어듭니다','줄어든 날짜에 넣어 둔 일정은 지워집니다.','그대로 저장',apply); else apply()};
}
function vTrip(){
  const t=S.trip;
  if(!t){$('#main').innerHTML=`<div class="band tf-band"><div class="wrap tf">
      <div><h1>내 여행</h1><p>날짜를 넣으면 날짜별 일정표가 만들어집니다. 예약한 차량과 투어도 여기에 함께 보입니다.</p>
        <ul class="ul ink"><li>날짜별로 시간, 장소, 예상 비용 정리</li><li>예약한 차량·투어가 일정에 자동으로 들어감</li><li>주소 하나로 동행과 일정 공유</li><li>다녀온 날의 기록 남기기</li></ul>
        <div class="tf-pic">${art('trip','여행 준비물 그림')}</div></div>
      <div class="tf-form"><h2>여행 날짜 정하기</h2>${tripForm()}</div>
    </div></div>`;
    bindTripForm();return}
  if(S.day>=t.days.length)S.day=0;
  const n=t.days.length, d=t.days[S.day], td=today();
  const fc=FC.find(f=>f.date===d.date);
  const dayTot=d.items.reduce((a,i)=>a+itemCost(i),0), allTot=t.days.reduce((a,x)=>a+x.items.reduce((s,i)=>s+itemCost(i),0),0);
  const nItems=t.days.reduce((a,x)=>a+x.items.length,0), nBook=t.days.reduce((a,x)=>a+x.items.filter(i=>i.bid).length,0);
  $('#main').innerHTML=`${band(`나트랑 ${n-1}박 ${n}일`,`${full(t.start)} ~ ${mdw(t.end)}, ${t.people}명${t.hotel?', '+esc(t.hotel):''}`,`<span class="dday">${tripState(t)}</span>`,`<div class="band-acts"><button class="btn w s" id="t-edit">날짜·인원 수정</button><button class="btn w s" id="t-share">일정 공유</button></div>`)}
  <div class="wrap"><div class="cols" style="padding-top:22px"><div>
      <div class="days" role="tablist">${t.days.map((x,i)=>`<button class="day ${i===S.day?'on':''}" role="tab" aria-selected="${i===S.day}" data-i="${i}"><small>${i+1}일차</small><b>${md(x.date)}</b>${dow(x.date)}${x.items.length?'<i></i>':''}</button>`).join('')}</div>
      <div class="its" id="tl">${d.items.length?d.items.map((it,k)=>{const b=it.bid&&bookingOf(it.bid),c=itemCost(it);return `<button class="it" data-it="${it.id}" style="animation-delay:${k*50}ms"><time>${it.time}</time><span><b>${esc(it.title)}</b>${it.memo?`<p>${esc(it.memo)}</p>`:''}${b||c?`<span class="row2">${b?`<span class="sb ${b.status}">${ST[b.status]}</span>`:''}${c?`<span class="won">${won(c)}</span>`:''}</span>`:''}</span>${chev}</button>`}).join('')
        :`<div class="empty"><b>${mdw(d.date)} 일정이 비어 있습니다</b>가고 싶은 곳이나 예약할 상품을 넣어 보세요.</div>`}</div>
      <div class="acts"><button class="btn w" id="t-add">일정 추가</button><button class="btn" id="t-prod">차량·투어 담기</button></div>
      ${d.date<=td?`<div class="sec-h" style="margin-top:34px"><h2>이 날의 기록</h2><span class="xs mute" id="n-st"></span></div><textarea class="in" id="t-note" style="height:130px" placeholder="다녀온 곳, 맛있었던 것, 다음에 올 때 기억할 것">${esc(d.note||'')}</textarea>`:''}
    </div>
    <aside>
      <div class="side-box"><h3>예상 비용</h3>
        <div class="kv"><span>${S.day+1}일차 ${mdw(d.date)}</span><b>${won(dayTot)}</b></div>
        <div class="kv"><span>여행 전체 일정</span><b>${nItems}개${nBook?`, 예약 ${nBook}건`:''}</b></div>
        <div class="kv big"><span>여행 전체</span><b>${won(allTot)}</b></div></div>
      <div class="side-box"><h3>${mdw(d.date)} 날씨</h3>
        ${fc?`<div class="kv"><span>하늘</span><b>${fc.sky}</b></div><div class="kv"><span>기온</span><b>${fc.lo}° / ${fc.hi}°</b></div><div class="kv"><span>비 올 확률</span><b>${fc.rain}%</b></div><div class="kv"><span>파도</span><b>${fc.wave.toFixed(1)}m</b></div><div class="kv"><span>호핑 지수</span><b>${fc.s}점 <span class="tag ${hopCls(fc.s)}">${hopWord(fc.s)}</span></b></div>`
          :`<p class="mute sm">예보는 오늘부터 7일 뒤까지만 나옵니다. 여행이 가까워지면 이 자리에 표시됩니다.</p>`}</div>
      <p style="margin-top:20px;text-align:center"><button class="tlink bad" id="t-del">이 여행 지우기</button></p>
    </aside></div>
  </div>`;
  $('.days').onclick=e=>{const b=e.target.closest('.day');if(b){S.day=+b.dataset.i;save();render()}};
  const on=$('.day.on'), ds=$('.days'); if(on)ds.scrollLeft=on.offsetLeft-ds.clientWidth/2+on.clientWidth/2;
  $('#t-edit').onclick=()=>{openSheet('날짜·인원 수정',tripForm(t));bindTripForm(t)};
  $('#t-share').onclick=shareTrip;
  $('#t-add').onclick=()=>editItem(d);
  $('#t-prod').onclick=()=>{const ok=d.date>today();
    openSheet(`${mdw(d.date)}에 담기`,ok?`<div class="rows">${PRODUCTS.map(p=>`<a class="row" href="#/order/${p.id}/${d.date}"><span class="pic">${art(p.id)}</span><span class="tx"><b>${p.name}</b><span>${won(p.from)}부터</span></span>${chev}</a>`).join('')}</div>`:`<p class="mute">지난 날짜와 오늘은 예약할 수 없습니다. 내일 이후 날짜를 골라 주세요.</p>`)};
  $('#tl').onclick=e=>{const b=e.target.closest('[data-it]');if(!b)return;const it=d.items.find(x=>x.id===b.dataset.it);if(it.bid&&bookingOf(it.bid))go('#/b/'+it.bid);else editItem(d,it)};
  if($('#t-note'))$('#t-note').oninput=e=>{d.note=e.target.value;save();$('#n-st').textContent='저장됨'};
  $('#t-del').onclick=()=>ask('이 여행을 지울까요?','일정과 기록이 모두 지워집니다. 예약 내역은 예약 확인에 남습니다.','지우기',()=>{S.trip=null;S.day=0;save();render()});
}
function editItem(day,it){
  openSheet(it?'일정 수정':`${mdw(day.date)} 일정 추가`,`<div class="g2"><div class="f"><label for="e-time">시간</label><input class="in" type="time" id="e-time" value="${it?.time||'12:00'}"></div><div class="f"><label for="e-cost">예상 비용 (원)</label><input class="in" id="e-cost" inputmode="numeric" value="${it?.cost||''}" placeholder="선택"></div></div>
    <div class="f" id="f-title"><label for="e-title">할 일</label><input class="in" id="e-title" value="${esc(it?.title||'')}" placeholder="예: 저녁 식사" maxlength="40"><em>할 일을 적어 주세요.</em></div>
    <div class="f"><label for="e-memo">메모</label><textarea class="in" id="e-memo" placeholder="장소, 준비물" maxlength="200">${esc(it?.memo||'')}</textarea></div>
    <button class="btn full" id="e-save">저장</button>${it?'<p style="text-align:center;margin-top:14px"><button class="tlink bad" id="e-del">이 일정 삭제</button></p>':''}`);
  $('#e-save').onclick=()=>{const title=$('#e-title').value.trim();$('#f-title').classList.toggle('err',!title);if(!title)return;
    const v={time:$('#e-time').value||'12:00',title,memo:$('#e-memo').value.trim(),cost:+$('#e-cost').value.replace(/[^0-9]/g,'')||0};
    if(it)Object.assign(it,v);else day.items.push({id:uid(),...v});sortDay(day);save();closeSheet();render()};
  if(it)$('#e-del').onclick=()=>{day.items=day.items.filter(x=>x!==it);save();closeSheet();render()};
}
/* 공유: 일정만 주소에 담음 (예약자 정보, 기록은 빼고) */
const b64e=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
function shareTrip(){const t=S.trip;
  const url=location.origin+location.pathname+'#/share/'+b64e({s:t.start,e:t.end,p:t.people,d:t.days.map(d=>d.items.map(i=>[i.time,i.title,i.memo||'',itemCost(i)]))});
  if(navigator.share&&!wide())navigator.share({title:`나트랑 ${t.days.length-1}박 ${t.days.length}일 일정`,url}).catch(()=>{});
  else copy(url).then(ok=>{if(ok){toast('일정 주소를 복사했습니다');return}
    openSheet('일정 주소',`<p class="mute sm" style="margin-bottom:12px">아래 주소를 길게 눌러 복사한 뒤 동행에게 보내 주세요.</p><textarea class="in" id="sh-url" readonly style="height:120px;font-size:13px;word-break:break-all">${esc(url)}</textarea>`);
    const u=$('#sh-url');u.onfocus=()=>u.select();u.focus()});
}
function vShare(code){
  let t;try{const o=b64d(code);if(!/^\d{4}-\d\d-\d\d$/.test(o.s)||!/^\d{4}-\d\d-\d\d$/.test(o.e)||!Array.isArray(o.d))throw 0;
    t={start:o.s,end:o.e,people:Math.max(1,Math.min(20,+o.p||1)),days:makeDays(o.s,o.e).map((d,i)=>({...d,items:(o.d[i]||[]).slice(0,40).map(x=>({id:uid(),time:/^\d\d:\d\d$/.test(x[0])?x[0]:'12:00',title:String(x[1]||'').slice(0,40),memo:String(x[2]||'').slice(0,200),cost:Math.max(0,+x[3]||0)}))}))}}catch(e){t=null}
  if(!t){$('#main').innerHTML=`${band('일정을 열 수 없습니다','주소가 잘렸거나 잘못됐습니다. 보낸 분께 다시 받아 주세요.')}<div class="wrap"><div class="narrow slim" style="padding-top:30px"><a class="btn full" href="#/">처음으로</a></div></div>`;return}
  const n=t.days.length;
  $('#main').innerHTML=`${band(`나트랑 ${n-1}박 ${n}일`,`${full(t.start)} ~ ${mdw(t.end)}, ${t.people}명`,'<span class="dday">공유받은 일정</span>')}
    <div class="wrap"><div class="narrow">
    ${t.days.map((d,i)=>`<h2 class="sh-d">${i+1}일차 <small>${mdw(d.date)}</small></h2><div class="its">${d.items.length?d.items.map(it=>`<div class="it"><time>${it.time}</time><span><b>${esc(it.title)}</b>${it.memo?`<p>${esc(it.memo)}</p>`:''}${it.cost?`<span class="row2"><span class="won">${won(it.cost)}</span></span>`:''}</span></div>`).join(''):'<p class="mute sm" style="padding:12px 0">일정 없음</p>'}</div>`).join('')}
    <button class="btn full" id="sh-get" style="margin-top:28px">내 일정으로 가져오기</button></div></div>`;
  $('#sh-get').onclick=()=>{const put=()=>{S.trip=t;S.day=0;save();go('#/trip');toast('일정을 가져왔습니다')};
    S.trip?ask('지금 일정을 바꿀까요?','내 여행에 이미 있는 일정은 지워지고, 공유받은 일정으로 바뀝니다.','가져오기',put):put()};
}

/* ───────── 예약 확인 ───────── */
function vMy(){
  const t=S.trip, bs=S.bookings.slice().sort((a,b)=>b.at-a.at);
  $('#main').innerHTML=`${band('예약 확인','접수한 예약의 진행 상태를 확인합니다.')}
  <div class="wrap"><div class="cols rev" style="padding-top:26px">
    <div>
      <section><div class="sec-h"><h2>예약 내역</h2>${bs.length?`<span class="xs mute">${bs.length}건</span>`:''}</div>
        ${bs.length?`<div class="bts">${bs.map(b=>{const p=P(b.pid);return `<a class="bt ${b.status}" href="#/b/${b.id}"><span class="pic">${art(p.id)}</span><span class="tx"><small>${b.no}</small><b>${p.name}</b><span>${mdw(b.date)}, ${won(b.price)}</span></span><span class="sb ${b.status}">${ST[b.status]}</span></a>`}).join('')}</div>`
          :`<div class="empty box"><b>예약 내역이 없습니다</b>차량과 투어를 골라 예약을 접수해 보세요.<br><a class="btn s" href="#/shop" style="margin-top:14px">차량·투어 보기</a></div>`}
      </section>
      <section class="sec"><div class="sec-h"><h2>고객 지원</h2></div><div class="rows">
        ${[['contact','카카오톡 상담'],['faq','자주 묻는 질문'],['refund','취소·환불 규정'],['terms','이용약관'],['privacy','개인정보 처리방침']].map(([k,n])=>`<a class="row" href="#/info/${k}"><span class="tx"><b>${n}</b></span>${chev}</a>`).join('')}</div></section>
      <p class="xs mute" style="margin-top:22px">일정과 예약 내역은 이 기기의 브라우저에만 저장됩니다. 다른 기기에서는 보이지 않습니다.</p>
      <p style="margin-top:8px"><button class="tlink bad" id="m-wipe">이 기기에 저장된 내용 모두 지우기</button></p>
    </div>
    <aside>${t?`<a class="tripcard" href="#/trip"><p class="dday">${tripState(t)}</p><h2>나트랑 ${t.days.length-1}박 ${t.days.length}일</h2><p>${full(t.start)} ~ ${mdw(t.end)}</p>
        <dl><div><dt>일정</dt><dd>${t.days.reduce((a,d)=>a+d.items.length,0)}</dd></div><div><dt>예약</dt><dd>${t.days.reduce((a,d)=>a+d.items.filter(i=>i.bid).length,0)}</dd></div><div><dt>기록한 날</dt><dd>${t.days.filter(d=>d.note).length}</dd></div></dl>${arrow}</a>`
        :`<a class="tripcard" href="#/trip"><p class="dday">무료</p><h2>내 여행 일정 만들기</h2><p>날짜만 넣으면 일정표가 만들어집니다.</p>${arrow}</a>`}
    </aside>
  </div></div>`;
  $('#m-wipe').onclick=()=>ask('모두 지울까요?','일정, 기록, 예약 내역, 저장된 예약자 정보가 이 기기에서 지워집니다.','모두 지우기',()=>{S=blank();save();render();toast('지웠습니다')});
}

/* ───────── 안내 ───────── */
const FAQ=[
  ['예약 접수만 하면 바로 확정되나요?','아닙니다. 홈페이지에서 접수하시면 나트랑 현지 담당자가 차량과 좌석을 확인한 뒤 확정 안내를 드립니다. 확정 전에는 결제하지 않습니다.'],
  ['비행기가 늦게 도착하면 어떻게 되나요?','공항 픽업은 항공편명으로 도착 시간을 확인하고 기다립니다. 지연으로 인한 추가 요금은 없습니다.'],
  ['호핑투어는 날씨가 나쁘면 취소되나요?','파도가 높거나 출항이 금지되면 투어를 진행하지 않습니다. 이때는 전액 환불하거나 다른 날짜로 바꿔 드립니다.'],
  ['아이와 함께 탈 때 카시트를 쓸 수 있나요?','예약 접수 화면의 요청 사항에 아이 나이와 함께 적어 주세요. 준비할 수 있는지 확인 후 안내해 드립니다.'],
  ['시간제 렌트카로 시내 밖에도 갈 수 있나요?','갈 수 있습니다. 다만 깜란, 양베이처럼 시내를 벗어나는 곳은 거리에 따라 추가 요금이 있습니다. 요청 사항에 가고 싶은 곳을 적어 주세요.'],
  ['일정표는 다른 사람과 함께 볼 수 있나요?','내 여행의 일정 공유를 누르면 주소가 만들어집니다. 받은 사람은 그 주소로 일정을 보고 자기 일정으로 가져올 수 있습니다.']];
const faqHtml=a=>`<div class="faq">${a.map(([q,x])=>`<details><summary>${q}</summary><p>${x}</p></details>`).join('')}</div>`;
const DOCS={
  refund:['취소·환불 규정',`<table class="tt pr" style="margin-top:12px">${REFUND.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table><div class="doc"><h2>알아 두실 점</h2><ul><li>기준 시각은 나트랑 현지 시각입니다.</li><li>확정 전 접수는 언제든 수수료 없이 취소할 수 있습니다.</li><li>날짜 변경은 이용일 2일 전까지 한 번 무료입니다.</li></ul><p class="xs mute">정식 운영 전 초안이며, 운영 정책이 정해지면 바뀔 수 있습니다.</p></div>`],
  terms:['이용약관',`<div class="doc"><h2>1. 서비스</h2><p>TOVI 나트랑은 나트랑 현지 차량과 투어의 예약 접수, 여행 일정 관리, 현지 정보를 제공합니다.</p><h2>2. 예약의 성립</h2><p>예약은 이용자가 홈페이지에서 접수하고, 현지 담당자가 확정 안내를 보낸 때 성립합니다. 접수만으로는 예약이 확정되지 않습니다.</p><h2>3. 요금과 결제</h2><p>화면의 금액은 예상 금액이며, 확정 안내 때 최종 금액과 결제 방법을 알려 드립니다.</p><h2>4. 취소와 환불</h2><p>취소·환불 규정을 따릅니다.</p><h2>5. 현지 정보</h2><p>날씨, 파도, 환율, 호핑투어 지수는 외부 예보를 바탕으로 한 참고 정보이며 실제와 다를 수 있습니다.</p><p class="xs mute">정식 운영 전 초안입니다. 사업자 등록 후 확정본으로 바뀝니다.</p></div>`],
  privacy:['개인정보 처리방침',`<div class="doc"><h2>수집하는 정보</h2><ul><li>예약 접수 때: 이름, 카카오톡 ID 또는 휴대전화 번호, 항공편명, 숙소, 요청 사항</li></ul><h2>쓰는 목적</h2><p>예약 확인과 확정 안내, 차량 배정, 현지에서의 연락에만 씁니다.</p><h2>보관</h2><p>일정과 예약 내역은 이용자의 기기 브라우저에 저장됩니다. 접수된 예약 정보는 이용일로부터 관련 법령이 정한 기간 동안 보관한 뒤 지웁니다.</p><h2>지우는 방법</h2><p>예약 확인 화면 맨 아래에서 기기에 저장된 내용을 모두 지울 수 있습니다. 접수된 예약 정보의 삭제는 상담으로 요청해 주세요.</p><p class="xs mute">정식 운영 전 초안입니다. 사업자 등록 후 확정본으로 바뀝니다.</p></div>`]
};
function vInfo(k){
  let title,sub='',body;
  if(k==='faq'){title='자주 묻는 질문';body=faqHtml(FAQ)}
  else if(k==='contact'){title='카카오톡 상담';sub='예약 전 궁금한 점, 예약 변경과 취소 상담을 카카오톡으로 받습니다. 예약 접수는 홈페이지에서 합니다.';
    body=`<div class="talk"><span class="pic">${art('talk')}</span><div>
      ${CONFIG.kakaoChannel?`<a class="btn full" href="${CONFIG.kakaoChannel}" target="_blank" rel="noopener">카카오톡 채널로 상담</a>`:`<div class="notice"><b>카카오톡 채널을 준비하고 있습니다</b><br>채널이 열리면 이 자리에 바로가기 버튼이 생깁니다.</div>`}
      <dl class="facts two"><div><dt>상담 시간 (한국 시각)</dt><dd>09:00 ~ 22:00</dd></div><div><dt>현지 긴급 연락</dt><dd>확정 안내에 기재</dd></div></dl></div></div>
    <h2 style="margin:34px 0 4px">먼저 확인해 보세요</h2>${faqHtml(FAQ.slice(0,3))}<p style="margin-top:14px"><a class="tlink" href="#/info/faq">자주 묻는 질문 모두 보기</a></p>`}
  else if(k==='credits'){title='사진·그림 출처';body=`<p class="mute sm" style="margin-top:6px">아래 사진은 위키미디어 공용에 공개된 것을 저작자 표시 조건에 따라 사용했습니다.</p><table class="tt" style="margin-top:12px">${Object.values(PH).map(p=>`<tr><td>${p.t}</td><td class="mute" style="text-align:right">${esc(p.by)}, ${p.lic}</td></tr>`).join('')}</table><p class="xs mute" style="margin-top:12px">상품 그림과 일부 상품 사진은 화면 확인용으로 만든 이미지이며 실제 차량·장소와 다를 수 있습니다. 실시간 영상: 유튜브 NhaTrang_rent 채널 생방송. 날씨·파도: Open-Meteo. 환율: open.er-api.com.</p>`}
  else if(DOCS[k]){[title,body]=DOCS[k]}
  else return go('#/');
  $('#main').innerHTML=`${band(title,sub)}<div class="wrap"><div class="narrow" style="padding-top:22px">${body}</div></div>`;
}

/* ───────── 시작 ───────── */
render();
loadWeather();
loadRate();
