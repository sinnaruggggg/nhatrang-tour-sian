/* 내 여행: 스티커를 지도와 날짜에 붙여 일정을 짜는 화면 */

/* ───────── 나트랑 장소 ─────────
   c 갈래, s 스티커, stay 머무는 시간(분), m 끼니(l 점심, d 저녁, e 밤, c 카페), k 아이와 함께, far 시내 밖 */
const PL={
  beach:{n:'나트랑 해변',c:'sea',s:'beach',stay:90,d:'시내 앞으로 길게 뻗은 해변. 아침 산책과 해 질 무렵이 좋습니다.',k:1},
  honmun:{n:'혼문섬 스노클링',c:'sea',s:'honmun',stay:240,at:'09:30',d:'나트랑 만에서 물이 맑기로 이름난 해양보호구역. 배로만 갈 수 있습니다.',far:1,boat:1,buy:'hop'},
  vin:{n:'빈원더스',c:'sea',s:'vin',stay:360,at:'09:30',d:'혼째섬 놀이공원과 워터파크. 바다 위 케이블카를 타고 들어갑니다.',k:1,far:1},
  hontam:{n:'혼땀섬',c:'sea',s:'boat',stay:240,at:'09:30',d:'시내 앞바다의 작은 섬. 한적한 해변에서 하루 쉬기 좋습니다.',far:1,boat:1},
  monkey:{n:'원숭이섬',c:'sea',s:'monkey',stay:150,at:'09:30',d:'원숭이가 사는 북쪽 섬. 모자와 안경, 간식은 가방에 넣어 두세요.',k:1,far:1,boat:1},
  baidai:{n:'바이자이 해변',c:'sea',s:'beach',stay:120,d:'공항 가는 길에 있는 긴 모래 해변. 시내보다 한산합니다.',far:1},
  ponagar:{n:'포나가르 사원',c:'sight',s:'ponagar',stay:60,d:'참파 왕국 때 벽돌로 쌓은 탑 사원. 어깨와 무릎을 가리는 옷이 필요합니다.'},
  longson:{n:'롱선사',c:'sight',s:'longson',stay:50,d:'언덕 위 하얀 좌불상이 있는 절. 계단을 오르면 시내가 내려다보입니다.'},
  cathedral:{n:'나트랑 대성당',c:'sight',s:'cathedral',stay:30,d:'언덕 위에 선 고딕 성당. 미사 시간에는 안을 볼 수 없을 때가 있습니다.'},
  tower:{n:'침향탑',c:'sight',s:'tower',stay:20,d:'해변 광장에 선 연꽃 모양의 흰 탑. 나트랑 인증 사진 자리입니다.'},
  honchong:{n:'혼쫑 곶',c:'sight',s:'honchong',stay:50,d:'큰 바위들이 바다로 뻗어 나간 곳. 만 전체가 한눈에 들어옵니다.'},
  yersin:{n:'예르생 박물관',c:'sight',s:'museum',stay:40,d:'페스트균을 찾아낸 의사 예르생의 방과 도구를 모아 둔 작은 박물관.'},
  ocean:{n:'해양학 박물관',c:'sight',s:'fish',stay:70,d:'수족관과 커다란 고래 뼈가 있는 바다 박물관. 선착장 바로 옆입니다.',k:1},
  baho:{n:'바호 폭포',c:'sight',s:'falls',stay:180,at:'09:00',d:'계곡을 따라 세 번 이어지는 폭포. 바위를 밟고 오르니 운동화를 신으세요.',far:1},
  yangbay:{n:'양베이 폭포',c:'sight',s:'falls',stay:180,at:'09:00',d:'시내에서 한 시간 거리의 폭포 공원. 물놀이와 산책을 함께 합니다.',k:1,far:1},
  nem:{n:'넴느엉 부탄안',c:'food',s:'nem',stay:60,m:'l',d:'숯불에 구운 돼지고기 꼬치를 라이스페이퍼에 싸 먹는 집.'},
  bunca:{n:'분까 남베오',c:'food',s:'pho',stay:45,m:'l',d:'생선으로 국물을 낸 나트랑식 국수. 아침과 점심에 좋습니다.'},
  lanterns:{n:'랜턴스',c:'food',s:'seafood',stay:70,m:'l',off:1,d:'문을 닫은 것으로 표시된 곳이 많은 식당입니다. 다른 식당으로 바꾸는 편이 안전합니다.'},
  laccanh:{n:'락깐 숯불구이',c:'food',s:'grill',stay:80,m:'d',d:'양념한 소고기를 상 위 화로에서 직접 구워 먹는 집.'},
  brew:{n:'루이지애나 브루하우스',c:'food',s:'seafood',stay:90,m:'d',d:'해변에 붙은 수제 맥주집. 해산물과 함께 저녁 먹기 좋습니다.'},
  cong:{n:'콩카페',c:'rest',s:'coffee',stay:50,m:'c',d:'코코넛 커피로 이름난 카페. 걷다가 쉬어 가기 좋습니다.'},
  sky:{n:'스카이라이트',c:'rest',s:'sky',stay:80,m:'e',d:'해변 고층 호텔 옥상의 전망대와 바. 야경을 보러 갑니다.'},
  mud:{n:'100에그 머드 온천',c:'rest',s:'mud',stay:150,d:'달걀 모양 욕조에서 하는 진흙 목욕. 수영복을 챙기세요.',k:1,far:1},
  spa:{n:'마사지',c:'rest',s:'massage',stay:90,free:1,d:'가게를 정하지 않았어도 시간을 먼저 비워 두세요. 메모에 가게 이름을 적을 수 있습니다.'},
  eat:{n:'동네에서 한 끼',c:'food',s:'banhmi',stay:60,free:1,d:'가게를 정하지 않고 끼니 시간만 비워 둡니다. 메모에 가게 이름을 적을 수 있습니다.'},
  inn:{n:'숙소에서 쉬기',c:'rest',s:'bed',stay:90,free:1,d:'더운 낮에는 숙소에서 쉬었다 나가는 편이 덜 지칩니다.'},
  dam:{n:'담시장',c:'shop',s:'dam',stay:60,d:'건어물, 말린 과일, 기념품을 파는 큰 시장. 값은 흥정하고 삽니다.'},
  night:{n:'나트랑 야시장',c:'shop',s:'night',stay:60,m:'e',d:'해변 가까이에서 저녁에 열리는 시장. 기념품과 간식을 팝니다.'},
  lotte:{n:'롯데마트',c:'shop',s:'shop',stay:60,d:'골드코스트 건물 안의 큰 마트. 돌아가기 전 선물 사기 좋습니다.'},
  center:{n:'나트랑 센터',c:'shop',s:'shop',stay:60,d:'해변 앞 쇼핑몰. 시원한 곳에서 잠깐 쉬어 가기 좋습니다.'},
  vincom:{n:'빈컴 플라자',c:'shop',s:'shop',stay:60,d:'여행자 거리 남쪽의 쇼핑몰. 옷가게와 식당이 모여 있습니다.'},
  money:{n:'환전하기',c:'shop',s:'money',stay:20,free:1,d:'받은 돈은 그 자리에서 세어 보세요. 홈의 환전 계산으로 금액을 미리 볼 수 있습니다.'},
  airport:{n:'깜란 국제공항',c:'move',s:'airport',stay:60,d:'시내에서 차로 약 45분. 돌아갈 때는 출발 3시간 전 도착을 권합니다.',buy:'pickup'}
};
const PC={sight:'명소',sea:'바다',food:'먹거리',shop:'쇼핑',rest:'휴식',move:'공항'};
const ISLE={vin:['port',20,'케이블카'],honmun:['port',35,'배'],hontam:['port',20,'배'],monkey:['monkeypier',20,'배']};
const DCOL=['#1257E0','#E0512F','#0C7A54','#8A6A00','#10182B','#0B3FA8','#B03A1E'];
const stk=k=>`<img src="img/m-${k}.webp" alt="" draggable="false">`;

/* ───────── 계산 ───────── */
const mins=s=>+s.slice(0,2)*60+ +s.slice(3);
const hm=m=>{m=Math.max(0,Math.min(1435,Math.round(m)));return pad(Math.floor(m/60))+':'+pad(m%60)};
const dur=m=>{m=Math.round(m);return m<60?m+'분':Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'')};
const sortDay=d=>d.items.sort((a,b)=>a.time.localeCompare(b.time));
const itemCost=it=>{const b=it.bid&&bookingOf(it.bid);return b?(live(b)?b.price:0):(+it.cost||0)};
function makeDays(a,b,old=[]){const days=[];for(let d=a,i=0;d<=b&&i<30;d=addDays(d,1),i++)days.push({date:d,items:old[i]?.items||[],note:old[i]?.note||''});return days}

const hotelP=()=>S.trip?.hp||null;
const at=x=>!x?null:typeof x==='string'?{k:x,p:MAPD.pos[x]}:{p:x};
/* 한 일정이 시작되는 곳, 끝나는 곳, 지도에 붙는 곳 */
function spots(it){const h=hotelP(),b=it.bid&&bookingOf(it.bid);
  if(b)return {pickup:{i:'airport',o:h,pin:'airport'},sending:{i:h,o:'airport',pin:'airport'},hop:{i:h,o:h,pin:'honmun'},city:{i:h,o:h,pin:'ponagar'},rent:{i:h,o:null,pin:null}}[b.pid]||{};
  if(it.pos)return {i:it.pos,o:it.pos,pin:it.pos};
  if(it.pid&&PL[it.pid]&&!PL[it.pid].free)return {i:it.pid,o:it.pid,pin:it.pid};
  if(it.pid==='inn'&&h)return {i:h,o:h,pin:null};
  return {}}
function stayOf(it){const b=it.bid&&bookingOf(it.bid);if(b)return b.pid==='rent'?b.hours*60:{pickup:85,sending:60,hop:450,city:240}[b.pid];return it.stay||(it.pid&&PL[it.pid]?.stay)||60}
const stickerOf=it=>{const b=it.bid&&bookingOf(it.bid);return b?{pickup:'airport',sending:'van',hop:'boat',city:'ponagar',rent:'van'}[b.pid]:PL[it.pid]?.s||(it.pos?'camera':'')};
function road(a,b){
  const i=MAPD.keys.indexOf(a.k),j=MAPD.keys.indexOf(b.k);
  if(i>=0&&j>=0){const km=MAPD.km[i][j];return {km,m:Math.round(MAPD.min[i][j]*1.3+2)}}
  const km=distKm(a.p,b.p)*1.35;return {km,m:Math.round(km<8?km/22*60+2:km/42*60+4)}}
function travel(x,y){
  const a=at(x),b=at(y);if(!a||!b)return null;
  if(a.p===b.p||(a.k&&a.k===b.k)||distKm(a.p,b.p)<.04)return {m:0,km:0,how:''};
  const A=ISLE[a.k],B=ISLE[b.k];
  if(A&&B)return {m:30,km:distKm(a.p,b.p),how:'배'};
  if(A||B){const s=A||B,r=road(at(s[0]),A?b:a);return {m:r.m+s[1],km:r.km,how:'차와 '+s[2],car:r.m}}
  const d=distKm(a.p,b.p);if(d<.85)return {m:Math.max(2,Math.round(d*1.25*14)),km:d*1.25,how:'걸어서'};
  const r=road(a,b);return {m:r.m,km:r.km,how:'차로',car:r.m}}
/* 하루의 이동을 순서대로 */
function legsOf(d){
  const L=[];let prev=null,from='home';const f=d.items[0]&&spots(d.items[0]);
  if(hotelP()&&f&&f.i&&f.i!==hotelP())prev=hotelP();
  d.items.forEach((it,k)=>{const s=spots(it),t=s.i?travel(prev,s.i):null;L.push({to:it.id,t});if('o' in s)prev=s.o});
  return L}
function dayStat(d){let m=0,km=0,car=0;legsOf(d).forEach(l=>{if(l.t){m+=l.t.m;km+=l.t.km;car+=l.t.car||0}});return {m,km,car}}
/* 앞 일정이 끝나고 이동한 뒤의 시각으로 뒤를 밀어 준다. 예약, 끼니, 직접 정한 시각은 당기지 않는다 */
function retime(d){const L=legsOf(d);d.items.forEach((it,k)=>{if(!k||it.bid)return;const p=d.items[k-1],need=Math.ceil((mins(p.time)+stayOf(p)+(L[k].t?.m||0))/10)*10,hold=it.fix||'lde'.includes(PL[it.pid]?.m||'-');it.time=hm(hold?Math.max(need,mins(it.time)):need)})}
const late=(d,k,L)=>{if(!k)return 0;const p=d.items[k-1];return mins(p.time)+stayOf(p)+(L[k].t?.m||0)-mins(d.items[k].time)};
function shorten(d){
  const free=d.items.map((it,k)=>k).filter(k=>{const it=d.items[k];return !it.bid&&!it.fix&&spots(it).pin&&!'lde'.includes(PL[it.pid]?.m||'-')});
  if(free.length<2)return null;
  const cost=o=>dayStat({items:o}).m,base=cost(d.items);let best=base,win=null;
  const src=free.map(k=>d.items[k]),put=p=>{const o=d.items.slice();free.forEach((k,i)=>o[k]=p[i]);return o};
  if(src.length<=6){const rec=(done,rest)=>{if(!rest.length){const o=put(done),c=cost(o);if(c<best){best=c;win=o}return}rest.forEach((x,i)=>rec([...done,x],rest.filter((_,j)=>j!==i)))};rec([],src)}
  else{let cur=src,go=true;while(go){go=false;for(let i=0;i<cur.length;i++)for(let j=i+1;j<cur.length;j++){const n=cur.slice();[n[i],n[j]]=[n[j],n[i]];const c=cost(put(n));if(c<best){best=c;cur=n;win=put(n);go=true}}}}
  return {base,best,win}}

/* 취향에 맞춰 하루를 채운다 */
function fillDay(t,di,o){
  const d=t.days[di],n=t.days.length,used=new Set(t.days.flatMap(x=>x.items.map(i=>i.pid||({hop:'honmun'}[bookingOf(i.bid)?.pid]))).filter(Boolean));
  let cur=di===0?17*60:9*60,end=di===n-1&&n>1?11*60+30:di===0&&n===1?21*60:21*60+20;if(n===1)cur=9*60;
  const max={slow:2,mid:3,full:5}[o.pace],added=[];let seen=0,far=d.items.some(i=>PL[i.pid]?.far||bookingOf(i.bid)?.pid==='hop'),lunch=d.items.some(i=>PL[i.pid]?.m==='l'),dinner=d.items.some(i=>PL[i.pid]?.m==='d');
  let lastC='';const had=d.items.slice(),mall=['lotte','center','vincom'];
  const busy=()=>had.map(i=>[mins(i.time)-20,mins(i.time)+stayOf(i)+15,i]).sort((a,b)=>a[0]-b[0]);
  let pos=hotelP()||'beach';
  const pick=ok=>{const c=Object.keys(PL).filter(k=>!used.has(k)&&!PL[k].off&&k!=='eat'&&PL[k].c!=='move'&&ok(PL[k],k)&&!(mall.includes(k)&&d.items.some(i=>mall.includes(i.pid))));if(!c.length)return null;
    return c.map(k=>[k,(PL[k].free?6:travel(pos,k)?.m||0)+(PL[k].c===lastC&&PL[k].c!=='food'?14:0)+Math.random()*9]).sort((a,b)=>a[1]-b[1])[0][0]};
  const taste=x=>o.taste.some(k=>k==='kid'?x.k:x.c===k);
  for(let g=0;g<40&&cur<end;g++){
    let k=null;
    if(cur>=11*60+20&&cur<=13*60+30&&!lunch){k=pick(x=>x.m==='l')||'eat';lunch=true}
    else if(cur>=17*60+20&&cur<=20*60&&!dinner){k=pick(x=>x.m==='d')||'eat';cur=Math.max(cur,18*60)}
    else if(seen>=max){cur+=20;continue}
    else if(cur>=19*60)k=pick((x,k)=>x.m==='e'||k==='spa');
    else if(!added.length&&cur<=9*60+30&&!far&&end>18*60&&Math.random()<.6)k=pick(x=>x.far&&!x.boat&&taste(x))||pick(x=>taste(x)&&!x.m&&!x.far);
    if(!k&&cur<17*60+20)k=pick(x=>taste(x)&&!x.far&&(!x.m||x.m==='c'))||pick(x=>!x.far&&!x.m&&!x.free);
    if(!k){cur+=30;if(cur>=end)break;continue}
    const x=PL[k],go=x.free?0:travel(pos,k)?.m||0;let st=Math.ceil((cur+go)/10)*10;
    const hit=busy().find(b=>st<b[1]&&st+x.stay>b[0]);
    if(hit){cur=Math.max(cur+10,hit[1]);continue}
    if(st>=end)break;
    used.add(k);lastC=x.c;if(k==='eat'&&st>=17*60)dinner=true;if(x.far)far=true;if(x.m==='l')lunch=true;if(x.m==='d')dinner=true;if(x.m!=='l'&&x.m!=='d'&&k!=='eat')seen++;const it={id:uid(),pid:k,title:x.n,time:hm(st),memo:'',cost:0};d.items.push(it);added.push(it.id);cur=st+x.stay;if(!x.free)pos=k;
  }
  sortDay(d);return added}

/* ───────── 되돌리기 ───────── */
const DZN=()=>innerWidth<900?3:5;
let T={cat:'all',q:'',all:false,pop:'',drag:null},TM=null;const HIST=[];
function mut(fn,pop){HIST.push(JSON.stringify(S.trip));if(HIST.length>30)HIST.shift();const r=fn();if(pop)T.pop=pop;save();vTrip(route().arg);paintSheetStickers();return r}
function undo(){if(!HIST.length||!S.trip)return;TM?.unpick();if($('#mp-pk'))$('#mp-pk').hidden=true;
  /* 날마다 적은 기록과 챙긴 표시는 되돌리기로 사라지지 않게 지금 것을 남긴다 */
  const c=S.trip,n=JSON.parse(HIST.pop());n.days.forEach((d,i)=>{if(c.days[i])d.note=c.days[i].note});
  if(n.pack)n.pack.forEach(x=>{const y=c.pack?.find(z=>z.id===x.id);if(y)x.on=y.on});else n.pack=c.pack;n.packA=c.packA;S.trip=n;S.trip.days.forEach(d=>d.items=d.items.filter(i=>!i.bid||(bookingOf(i.bid)&&live(bookingOf(i.bid)))));S.day=Math.min(S.day,S.trip.days.length-1);save();vTrip(route().arg);paintSheetStickers();toast('한 단계 되돌렸습니다')}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!/INPUT|TEXTAREA/.test(e.target.tagName)&&route().name==='trip'){e.preventDefault();undo()}});
const I={undo:'<path d="M4 9h10a6 6 0 010 12h-3"/><path d="M8 5L4 9l4 4"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',play:'<path d="M7 5l12 7-12 7z" fill="currentColor"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',big:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',fit:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',grip:'<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3.2"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7a4.3 4.3 0 017.5 2.8C19.500 15.400 12 20 12 20z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',find:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',wand:'<path d="M5 19L15 9M14 4v3M19 9h-3M18 5l-1.500 1.500M9 5l.8 1.700"/>',path:'<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 000-6H9a3 3 0 010-6h6.500"/>',share:'<path d="M12 15V4M8 7.500L12 4l4 3.500M5 12v7h14v-7"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>'};

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#mapc')?.classList.contains('big')&&!$('#sheet').classList.contains('on'))$('#m-big').click()});
addEventListener('hashchange',()=>document.body.classList.remove('noscroll'));

/* ───────── 처음: 날짜 정하기 ───────── */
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
    const apply=()=>{const v={start:a,end:b,people:+out.textContent,hotel:$('#s-hotel').value.trim(),days:makeDays(a,b,old)};
      closeSheet();
      if(t)mut(()=>{Object.assign(S.trip,v);S.day=Math.min(S.day,n-1)});
      else{HIST.length=0;S.trip=v;S.day=0;save();render();window.scrollTo(0,0)}};
    if(lost)ask('일정이 줄어듭니다','줄어든 날짜에 넣어 둔 일정은 지워집니다.','그대로 저장',apply); else apply()};
}
function vTripNew(){
  $('#main').innerHTML=`<div class="band tf-band"><div class="wrap tf">
      <div><h1>내 여행</h1><p>가고 싶은 곳을 날짜에 붙이면, 도는 순서와 걸리는 시간이 지도에 그려집니다.</p>
        <div class="mapc demo-m"><div class="mp" id="mp"></div></div></div>
      <div class="tf-form"><h2>여행 날짜 정하기</h2>${tripForm()}</div>
    </div></div>
    <div class="wrap"><ul class="tfs">
      <li>${stk('luggage')}<span><b>끌어다 붙이기</b>장소 스티커를 날짜나 지도에 놓으면 시간이 자동으로 이어집니다.</span></li>
      <li>${stk('van')}<span><b>실제 도로 시간</b>다음 장소까지 걸어갈지 차로 갈지, 얼마나 걸리는지 보여 줍니다.</span></li>
      <li>${stk('boat')}<span><b>바다 예보까지</b>파도가 높은 날에 바다 일정을 넣으면 더 나은 날을 알려 줍니다.</span></li>
      <li>${stk('money')}<span><b>비용과 정산</b>동으로 쓴 돈도 원으로 바꿔 적고, 일행과 나눕니다.</span></li></ul>
      <section class="sec"><div class="sec-h"><h2>짜기 어렵다면 골라서 시작하세요</h2><a class="tlink" href="#/routes">일정 모두 보기</a></div><div class="rt-g">${PICKS.slice(0,3).map(routeCard).join('')}</div></section></div>`;
  bindTripForm();
  const ids=['longson','ponagar','dam','cong','night'],p=ids.map(k=>MAPD.pos[k]);
  TM=mountMap($('#mp'),{still:true,refit:true,onEnd:()=>setTimeout(()=>{if(TM.alive()&&!calm())TM.play()},1600)});
  TM.set({fit:'now',stops:ids.map((k,i)=>({id:k,p:p[i],st:PL[k].s,name:PL[k].n,n:i+1})),legs:ids.slice(1).map((k,i)=>({a:p[i],b:p[i+1],from:ids[i],to:k}))});
  const m=TM;setTimeout(()=>{if(m.alive()&&!calm())m.play()},1100);
}

/* ───────── 짜임 ───────── */
function vTrip(tab=''){
  const t=S.trip;if(!t)return vTripNew();
  if(!['pack','cost'].includes(tab))tab='plan';
  if(S.day>=t.days.length)S.day=0;
  const key=tab+t.start+t.end,has=$('#tp');
  if(!has||has.dataset.key!==key)buildTrip(t,tab,key);
  paintHead();({plan:paintPlan,pack:paintPack,cost:paintCost})[tab]();
}
function buildTrip(t,tab,key){
  document.body.classList.remove('noscroll');
  const n=t.days.length,td=today();
  if(td>=t.start&&td<=t.end&&!T.seen){S.day=diff(td,t.start);T.seen=1}
  $('#main').innerHTML=`<div class="band tb"><div class="wrap"><div class="tb-h"><div><span class="dday">${tripState(t)}</span><h1>나트랑 ${n-1}박 ${n}일</h1><p id="tb-p"></p></div>
      <div class="tb-a"><button class="chip" id="t-undo">${ic(I.undo,17,2.3)}<span>되돌리기</span></button><button class="chip" id="t-edit">${ic(I.cal,17,2.3)}<span>날짜·인원</span></button><button class="chip k" id="t-share">${ic(I.share,17,2.3)}<span>공유·저장</span></button></div></div>
      <nav class="idx" aria-label="여행 준비">${[['plan','#/trip','일정'],['pack','#/trip/pack','준비물'],['cost','#/trip/cost','비용']].map(([k,h,l])=>`<a href="${h}" class="${k===tab?'on':''}" ${k===tab?'aria-current="page"':''}>${l}<b id="ix-${k}"></b></a>`).join('')}</nav></div></div>
    <div class="wrap tp ${tab}" id="tp" data-key="${key}"></div>`;
  $('#t-undo').onclick=undo;$('#t-edit').onclick=()=>{openSheet('날짜·인원 수정',tripForm(t=S.trip)+'<p style="text-align:center;margin-top:16px"><button class="tlink bad" id="t-del">이 여행 지우기</button></p>');bindTripForm(t);
    $('#t-del').onclick=()=>ask('이 여행을 지울까요?','일정, 준비물, 비용, 기록이 모두 지워집니다. 예약 내역은 예약 확인에 남습니다.','지우기',()=>{S.trip=null;S.day=0;HIST.length=0;save();render()})};
  $('#t-share').onclick=shareSheet;
  if(tab==='plan')buildPlan();else TM=null;
}
function paintHead(){const t=S.trip,n=t.days.reduce((a,d)=>a+d.items.length,0),L=packList();
  $('#tb-p').innerHTML=`${mdw(t.start)} ~ ${mdw(t.end)}, ${t.people}명`;
  $('#t-undo').disabled=!HIST.length;
  $('#ix-plan').textContent=n||'';$('#ix-pack').textContent=`${L.filter(x=>x.on).length}/${L.length}`;$('#ix-cost').textContent=''}

/* ───────── 일정 ───────── */
function buildPlan(){
  $('#tp').innerHTML=`<div class="dzs" id="dzs" role="tablist" aria-label="날짜"></div>
    <div class="tp-g"><section class="mapc" id="mapc" aria-label="지도"><div class="mp" id="mp"></div>
        <div class="mp-b tl"><button id="m-day" class="on">이 날</button><button id="m-all">전체</button></div>
        <div class="mp-b tr"><button id="m-in" aria-label="확대">${ic(I.plus,18,2.6)}</button><button id="m-out" aria-label="축소">${ic(I.minus,18,2.6)}</button><button id="m-fit" aria-label="한눈에 보기">${ic(I.fit,18,2.2)}</button><button id="m-big" aria-label="지도 크게 보기">${ic(I.big,18,2.2)}</button></div>
        <div class="mp-b bl"><button id="m-play" class="pl">${ic(I.play,16,2)}<span>동선 날아보기</span></button></div>
        <div class="mp-b bt"><button id="m-hotel">${ic(I.bed,17,2.2)}<span></span></button></div>
        <p class="mp-pk" id="mp-pk" hidden></p></section>
      <section class="tkt" id="tkt"></section></div>
    <section class="stkw" id="stkw"><div class="sec-h"><h2>붙일 스티커</h2><span class="xs mute">끌어서 날짜, 지도, 일정에 놓으세요</span></div>${stickerBox()}</section>`;
  TM=mountMap($('#mp'),{onSpot:spotSheet,onStop:()=>{playBtn(false);$$('.sp.now').forEach(e=>e.classList.remove('now'))},onEnd:()=>{playBtn(false);$$('.sp').forEach(e=>e.classList.remove('now'))},onArrive:id=>{$$('.sp').forEach(e=>e.classList.toggle('now',e.dataset.it===id));const r=$(`.sp[data-it="${id}"]`),b=$('#tkt');if(r&&b.scrollHeight>b.clientHeight+4)b.scrollTo({top:r.offsetTop-b.clientHeight/2,behavior:'smooth'})}});
  T.fit='now';
  $('#m-in').onclick=()=>TM.zoom(1.7);$('#m-out').onclick=()=>TM.zoom(1/1.7);$('#m-fit').onclick=()=>TM.fit(true);
  $('#m-big').onclick=()=>{const b=$('#mapc').classList.toggle('big');document.body.classList.toggle('noscroll',b);$('#m-big').innerHTML=b?ic('<path d="M6 6l12 12M18 6L6 18"/>',18,2.6):ic(I.big,18,2.2);$('#m-big').setAttribute('aria-label',b?'지도 작게 보기':'지도 크게 보기');setTimeout(()=>TM.fit(),60)};
  $('#m-day').onclick=()=>{T.all=false;T.fit=1;paintPlan()};$('#m-all').onclick=()=>{T.all=true;T.fit=1;paintPlan()};
  $('#m-play').onclick=()=>{if($('#mp').classList.contains('flying')){TM.stop();TM.fit();return}TM.play();playBtn(true)};
  $('#m-hotel').onclick=()=>{const t=S.trip;if(!t.hp)return pickHotel();openSheet(esc(t.hotel)||'숙소',`<p class="mute" style="margin-bottom:16px">하루가 숙소에서 시작하는 것으로 이동 시간을 계산합니다.</p><div class="g2"><button class="btn w" id="h-re">위치 다시 찍기</button><button class="btn w" id="h-no">위치 지우기</button></div>`);
    $('#h-re').onclick=()=>{closeSheet();pickHotel()};$('#h-no').onclick=()=>{closeSheet();mut(()=>{delete S.trip.hp})}};
}
function playBtn(on){const b=$('#m-play');if(b)b.innerHTML=ic(on?I.stop:I.play,16,2)+`<span>${on?'멈추기':'동선 날아보기'}</span>`}
function pickOn(msg,fn){$('#mp-pk').hidden=false;$('#mp-pk').innerHTML=`${msg} <button type="button">취소</button>`;const end=()=>{if($('#mp-pk'))$('#mp-pk').hidden=true;TM.unpick()};$('#mp-pk button').onclick=end;TM.pick(p=>{end();fn(p)});$('#mapc').scrollIntoView({block:'center',behavior:'smooth'})}
const pickHotel=()=>pickOn('지도에서 숙소 자리를 누르세요',p=>{mut(()=>{S.trip.hp=p;S.trip.days.forEach(retime)});toast('숙소를 표시했습니다. 이동 시간을 다시 계산했습니다')});

const plannedDay=pid=>S.trip.days.findIndex(d=>d.items.some(i=>i.pid===pid||(pid==='honmun'&&bookingOf(i.bid)?.pid==='hop')));
function paintPlan(){
  const t=S.trip,d=t.days[S.day],td=today();
  $('#dzs').innerHTML=t.days.map((x,i)=>{const f=FC.find(f=>f.date===x.date);return `<button class="dz ${i===S.day?'on':''}" role="tab" aria-selected="${i===S.day}" data-i="${i}"><small>${x.date===td?'오늘':i+1+'일차'}</small><b>${md(x.date)}</b><span>${dow(x.date)}${f?`, ${f.sky}`:''}</span><i>${x.items.slice(0,DZN()).map(it=>stickerOf(it)?stk(stickerOf(it)):'<u></u>').join('')}${x.items.length>DZN()?`<em>+${x.items.length-DZN()}</em>`:''}</i></button>`}).join('');
  const on=$('.dz.on'),bx=$('#dzs');if(on)bx.scrollTo({left:on.offsetLeft-bx.clientWidth/2+on.clientWidth/2,behavior:T.dl===S.day?'auto':'smooth'});T.dl=S.day;
  $('#dzs').onclick=e=>{const b=e.target.closest('.dz');if(b){S.day=+b.dataset.i;T.all=false;T.fit=1;save();paintPlan()}};
  paintTicket(t,d);paintMap(t,d);$$('.stk').forEach(paintStk);T.pop='';
}
function paintMap(t,d){
  if(!TM||!TM.alive())return;
  $('#m-day').classList.toggle('on',!T.all);$('#m-all').classList.toggle('on',T.all);
  const stops=[],legs=[],h=hotelP();
  (T.all?t.days:[d]).forEach((x,xi)=>{const col=T.all?DCOL[xi%DCOL.length]:'#1257E0';let prev=null,pid=null,n=0;
    const f=x.items[0]&&spots(x.items[0]);if(h&&x.items.length&&f&&f.i!=='airport'){prev=h;pid='hotel'}
    x.items.forEach(it=>{const s=spots(it),pin=at(s.pin);if(!pin)return;n++;stops.push({id:it.id,pid:typeof s.pin==='string'?s.pin:'',p:pin.p,n,col,st:stickerOf(it)||'camera',name:it.title});
      if(prev&&prev!==pin.p)legs.push({a:prev,b:pin.p,from:pid,to:it.id,col});prev=pin.p;pid=it.id});});
  if(h)stops.push({id:'hotel',p:h,home:1,st:'hotel',name:t.hotel||'숙소'});
  const sg=JSON.stringify([stops.map(s=>[s.id,s.p]),T.all]),fit=T.fit||(T.sg!==sg&&T.sg?1:0);T.sg=sg;T.fit=0;
  TM.set({stops,legs,pop:true,fit,all:false,dots:Object.keys(PL).filter(k=>!PL[k].free&&!PL[k].off&&k!=='airport').map(k=>({id:'d-'+k,pid:k,p:MAPD.pos[k],c:PL[k].c,name:PL[k].n}))});
  $('#m-play').parentNode.hidden=!legs.length;
  $('#m-hotel span').textContent=h?(t.hotel||'숙소'):'숙소 찍기';$('#m-hotel').classList.toggle('need',!h);
  $('#mp').onclick=e=>{const a=e.target.closest('[data-place]'),b=e.target.closest('[data-stop]');if(a)placeSheet(a.dataset.place);else if(b){if(b.dataset.stop==='hotel')$('#m-hotel').click();else openItem(b.dataset.stop)}};
}
function tipsOf(t,d,L){
  const A=[],n=t.days.length,i=S.day,f=FC.find(x=>x.date===d.date),can=d.date>today(),has=p=>t.days.some(x=>x.items.some(y=>bookingOf(y.bid)?.pid===p)),bad=k=>late(d,k,L)>4;
  const k=d.items.findIndex((_,k)=>bad(k));
  if(k>0)A.push(['시간',`${esc(d.items[k].title)} 전에 ${dur(late(d,k,L))}이 모자랍니다.`,'시간 다시 맞추기',()=>mut(()=>{for(let j=1;j<d.items.length;j++)if(bad(j))delete d.items[j].fix;retime(d)})]);
  const sea=d.items.find(it=>PL[it.pid]?.boat||bookingOf(it.bid)?.pid==='hop');
  if(sea&&f&&f.s<5){const g=t.days.map((x,j)=>[j,FC.find(y=>y.date===x.date)]).filter(x=>x[1]&&x[1].s>f.s+1).sort((a,b)=>b[1].s-a[1].s)[0];
    A.push(['바다',`파도 ${f.wave.toFixed(1)}m 예보, 호핑 지수 ${f.s}점입니다.${g?` ${g[0]+1}일차는 ${g[1].s}점입니다.`:''}`,g&&!sea.bid?`${g[0]+1}일차로 옮기기`:'',()=>moveTo(sea.id,g[0])])}
  if(can&&d.items.some(it=>it.pid==='honmun')&&!has('hop'))A.push(['투어','혼문섬은 배로만 갑니다. 호핑투어에 왕복 픽업과 점심이 들어 있습니다.','호핑투어 보기',()=>go(`#/order/hop/${d.date}`)]);
  if(can&&i===0&&!has('pickup'))A.push(['도착','밤 비행기도 공항 픽업 기사가 기다립니다.','공항 픽업 담기',()=>go(`#/order/pickup/${d.date}`)]);
  if(can&&i===n-1&&n>1&&!has('sending'))A.push(['출발','돌아가는 날 공항까지 약 45분 걸립니다.','공항 샌딩 담기',()=>go(`#/order/sending/${d.date}`)]);
  const s=dayStat(d);if(can&&d.items.length>=3&&s.car>=30&&!d.items.some(it=>['rent','city'].includes(bookingOf(it.bid)?.pid)))A.push(['차량',`이 날 차로 ${dur(s.car)} 움직입니다. 기사 포함 차량으로 한 번에 돌 수 있습니다.`,'시간제 렌트카 보기',()=>go(`#/order/rent/${d.date}`)]);
  if(f&&f.rain>=60&&!sea)A.push(['날씨',`비 올 확률 ${f.rain}%입니다. 실내에서 쉴 곳을 하나 넣어 두면 편합니다.`,'']);
  return A.slice(0,2)}
function paintTicket(t,d){
  const L=legsOf(d),s=dayStat(d),f=FC.find(x=>x.date===d.date),td=today(),cost=d.items.reduce((a,i)=>a+itemCost(i),0),now=new Date(),nm=now.getHours()*60+now.getMinutes();
  let nx=-1;if(d.date===td)nx=d.items.findIndex(i=>!i.done&&mins(i.time)+stayOf(i)>nm);
  const tips=tipsOf(t,d,L),pin=d.items.filter(i=>spots(i).pin).length;let num=0;
  const box=$('#tkt'),keep=box.scrollTop;
  box.innerHTML=`<div class="tk-h"><div><h2>${S.day+1}일차 <small>${mdw(d.date)}</small></h2>
      <p>${d.items.length?`${d.items.length}곳${s.m?`, 이동 ${dur(s.m)}, ${s.km.toFixed(1)}km`:''}`:'아직 비어 있습니다'}</p></div>
      ${f?`<div class="wx"><b>${f.hi}°</b><span>${f.sky}</span><span class="tag ${hopCls(f.s)}">바다 ${hopWord(f.s)}</span></div>`:''}</div>
    <div class="tk-t"><button id="k-auto">${ic(I.wand,17,2.2)}알아서 채우기</button><button id="k-short" ${pin<3?'disabled':''}>${ic(I.path,17,2.2)}동선 줄이기</button>${pin>1?`<a href="${gmap(d)}" target="_blank" rel="noopener">${ic(I.fit,17,2.2)}길찾기</a>`:''}</div>
    ${tips.map((x,i)=>`<div class="tip"><b>${x[0]}</b><p>${x[1]}${x[2]?` <button data-tip="${i}">${x[2]}</button>`:''}</p></div>`).join('')}
    <div class="tl2" id="tl">${d.items.length?d.items.map((it,k)=>{const b=it.bid&&bookingOf(it.bid),c=itemCost(it),st=stickerOf(it),g=L[k].t,lt=late(d,k,L),p=spots(it).pin;if(p)num++;
        return `${g&&(k||g.m)?`<div class="leg ${lt>4?'bad':''}"><i></i><span>${g.m?`${k?'':'숙소에서 '}${g.how} 약 ${dur(g.m)}${g.km>=.1?`, ${g.km.toFixed(1)}km`:''}`:'같은 자리'}</span></div>`:k?`<div class="leg ${lt>4?'bad':''}"><i></i></div>`:''}
        <div class="sp ${b?'bk':''} ${it.done?'done':''} ${k===nx?'next':''} ${T.pop&&T.pop.includes(it.id)?'pop':''}" data-it="${it.id}" style="--d:${T.pop?Math.max(0,T.pop.indexOf(it.id))*110:0}ms">
          <span class="pk" ${b?'':`data-grip="${it.id}"`}>${st?stk(st):`<u>${ic(I.cal,20,2)}</u>`}${p?`<b>${num}</b>`:''}</span>
          <button class="bd" data-open="${it.id}"><time>${it.time}</time><b>${esc(it.title)}</b>${it.memo?`<p>${esc(it.memo)}</p>`:''}<span class="mt">${dur(stayOf(it))}${b?` <span class="sb ${b.status}">${ST[b.status]}</span>`:''}${c?` <strong>${won(c)}</strong>`:''}</span></button>
          ${d.date<=td?`<button class="dn" data-done="${it.id}" aria-label="${it.done?'다녀온 표시 지우기':'다녀옴'}" aria-pressed="${!!it.done}">${it.done?'<em>다녀옴</em>':ic(I.check,18,2.6)}</button>`:b?'<span></span>':`<span class="gr" data-grip="${it.id}" title="끌어서 순서 바꾸기">${ic(I.grip,18)}</span>`}</div>`}).join('')
      :`<div class="nil">${stk('luggage')}<b>${S.day===0?'도착하는 날입니다':S.day===t.days.length-1?'돌아가는 날입니다':'어디로 갈까요?'}</b><p>아래 스티커를 이 자리로 끌어 놓거나, 알아서 채우기를 눌러 보세요.</p></div>`}</div>
    <div class="tk-a"><button class="btn w s mob" id="k-stk">장소 담기</button><button class="btn w s" id="k-own">직접 적기</button><button class="btn s" id="k-prod">차량·투어 예약</button></div>
    ${cost?`<div class="tk-c"><span>이 날 예상 비용</span><b>${won(cost)}</b></div>`:''}
    ${d.date<=td?`<div class="tk-n"><label for="t-note">이 날의 기록 <span class="xs mute" id="n-st"></span></label><textarea class="in" id="t-note" placeholder="다녀온 곳, 맛있었던 것, 다음에 올 때 기억할 것">${esc(d.note||'')}</textarea></div>`:''}`;
  box.scrollTop=keep;
  $$('#tkt [data-tip]').forEach(b=>b.onclick=()=>tips[+b.dataset.tip][3]());
  $('#k-auto').onclick=autoSheet;$('#k-own').onclick=()=>editItem(d);$('#k-stk').onclick=()=>openSheet(`${S.day+1}일차에 담기`,stickerBox())||$$('#sheet .stk').forEach(paintStk);
  $('#k-short').onclick=()=>{const r=shorten(d);if(!r||!r.win||r.base-r.best<3){toast('지금 순서로도 충분히 짧습니다');return}mut(()=>{const t0=d.items[0].time,held=d.items[0].bid;d.items=r.win;if(!held&&!d.items[0].bid)d.items[0].time=t0;retime(d)},d.items.map(i=>i.id));T.fit=1;toast(`이동 시간이 ${dur(r.base-r.best)} 줄었습니다`)};
  $('#k-prod').onclick=()=>{const ok=d.date>today();
    openSheet(`${mdw(d.date)}에 예약하기`,ok?`<div class="rows">${PRODUCTS.map(p=>`<a class="row" href="#/order/${p.id}/${d.date}"><span class="pic">${art(p.id)}</span><span class="tx"><b>${p.name}</b><span>${won(p.from)}부터</span></span>${chev}</a>`).join('')}</div>`:`<p class="mute">지난 날짜와 오늘은 예약할 수 없습니다. 내일 이후 날짜를 골라 주세요.</p>`)};
  $('#tl').onclick=e=>{const a=e.target.closest('[data-done]'),b=e.target.closest('[data-open]');
    if(a){const it=d.items.find(x=>x.id===a.dataset.done);mut(()=>{it.done=!it.done});if(it.done){const s=$(`[data-done="${it.id}"]`);s.classList.add('thump')}}else if(b)openItem(b.dataset.open)};
  $('#tl').onpointerover=e=>{const r=e.target.closest('.sp');if(e.pointerType==='mouse'&&r&&T.hv!==r.dataset.it&&TM){T.hv=r.dataset.it;TM.pulse(T.hv)}};
  if($('#t-note'))$('#t-note').oninput=e=>{d.note=e.target.value;save();$('#n-st').textContent='저장됨'};
}
function gmap(d){const p=[];if(hotelP()&&spots(d.items[0]).i!=='airport')p.push(hotelP());d.items.forEach(i=>{const s=at(spots(i).pin);if(s&&p.at(-1)!==s.p)p.push(s.p)});const q=p.map(x=>toLL(x).join(','));
  return 'https://www.google.com/maps/dir/?api=1&origin='+q[0]+'&destination='+q.at(-1)+(q.length>2?'&waypoints='+encodeURIComponent(q.slice(1,-1).slice(0,9).join('|')):'')}

/* ───────── 담기, 옮기기 ───────── */
function addPlace(pid,di=S.day,idx=null){
  const t=S.trip,d=t.days[di],x=PL[pid],it={id:uid(),pid,title:x.n,time:'09:30',memo:'',cost:0};
  mut(()=>{
    if(idx===null){idx=d.items.length;if(idx&&(bookingOf(d.items.at(-1).bid)?.pid==='sending'||d.items.at(-1).pid==='airport'))idx--;
      const e={l:'12:00',d:'18:00',e:'19:30'}[x.m]||(d.items.length?0:di===0&&t.days.length>1?'17:00':x.at||'09:30'),p=d.items[idx-1];
      it.time=e||'09:30';d.items.splice(idx,0,it);
      if(p){const tr=travel(spots(p).o||spots(p).i,spots(it).i),need=mins(p.time)+stayOf(p)+(tr?.m||0);it.time=hm(Math.max(e?mins(e):0,Math.ceil(need/10)*10))}
      retime(d);
    }else place(d,it,idx);
    S.day=di;T.all=false},[it.id]);
  toast(`${di+1}일차에 붙였습니다`);return it}
function place(d,it,idx){const first=d.items[0]?.time;d.items.splice(idx,0,it);delete it.fix;
  if(idx===0&&d.items.length>1){it.time=first;}
  const L=legsOf(d),p=d.items[idx-1];if(p&&!it.bid)it.time=hm(Math.ceil((mins(p.time)+stayOf(p)+(L[idx].t?.m||0))/10)*10);
  retime(d)}
function moveTo(id,di,idx=null){const t=S.trip,s=t.days.find(d=>d.items.some(i=>i.id===id)),it=s.items.find(i=>i.id===id);if(it.bid)return;
  mut(()=>{const k=s.items.indexOf(it),f0=s.items[0].time;s.items.splice(k,1);const d=t.days[di];
    if(s===d){if(idx!==null&&idx>k)idx--;if(k===0&&d.items[0]&&!d.items[0].bid&&idx!==0)d.items[0].time=f0}
    else{if(k===0&&s.items[0]&&!s.items[0].bid)retime(s);if(idx===null)idx=d.items.length}
    if(!d.items.length)d.items.push(it);else place(d,it,idx);S.day=di;T.all=false},[id]);
  if(s!==t.days[di])toast(`${di+1}일차로 옮겼습니다`)}

/* ───────── 스티커 판 ───────── */
const stickerBox=()=>`<div class="stk"><div class="stk-h"><label class="sch">${ic(I.find,18,2.2)}<input type="search" placeholder="장소 이름" aria-label="장소 찾기" value="${esc(T.q)}"></label><div class="stk-c">${[['all','모두'],...Object.entries(PC).filter(x=>x[0]!=='move'),['wish','찜']].map(([k,n])=>`<button data-c="${k}">${n}</button>`).join('')}</div></div><div class="stk-g"></div></div>`;
function paintStk(b){
  const g=b.querySelector('.stk-g'),q=T.q.trim(),w=S.wish||[];
  const ks=Object.keys(PL).filter(k=>PL[k].c!=='move'&&!PL[k].off&&(T.cat==='all'||(T.cat==='wish'?w.includes(k):PL[k].c===T.cat))&&(!q||(PL[k].n+PL[k].d).includes(q)));
  b.querySelectorAll('.stk-c button').forEach(x=>{x.classList.toggle('on',x.dataset.c===T.cat);if(x.dataset.c==='wish')x.textContent='찜'+(w.length?' '+w.length:'')});
  g.innerHTML=ks.length?ks.map(k=>{const i=PL[k].free?-1:plannedDay(k);return `<div class="sk ${i>=0?'used':''}" data-sk="${k}"><button class="sk-o" data-o="${k}"><span class="sk-i">${stk(PL[k].s)}</span><b>${PL[k].n}</b><small>${PC[PL[k].c]}${PL[k].free?'':PL[k].far?', 시내 밖':''}</small></button>${i>=0?`<em>${i+1}일차</em>`:`<button class="sk-p" data-p="${k}" aria-label="${PL[k].n} 담기">${ic(I.plus,17,3)}</button>`}${w.includes(k)?`<i class="hr">${ic(I.heart,14,2).replace('fill="none"','fill="currentColor"')}</i>`:''}</div>`}).join('')
    :`<p class="nil2">${T.cat==='wish'&&!q?'스티커를 눌러 찜해 두면 여기에 모입니다.':`찾는 장소가 없습니다. <button class="tlink" data-own>직접 적어 넣기</button>`}</p>`;
  b.onclick=e=>{const c=e.target.closest('[data-c]'),o=e.target.closest('[data-o]'),p=e.target.closest('[data-p]');
    if(c){T.cat=c.dataset.c;$$('.stk').forEach(paintStk)}else if(p)addPlace(p.dataset.p);else if(o)placeSheet(o.dataset.o);else if(e.target.closest('[data-own]'))editItem(S.trip.days[S.day],null,q)};
  b.querySelector('input').oninput=e=>{T.q=e.target.value;$$('.stk').forEach(paintStk)};
}
const paintSheetStickers=()=>$$('#sheet .stk').forEach(paintStk);
/* 지도에 적힌 가게나 장소를 눌러 일정에 담는다 */
function spotSheet(s){const t=S.trip,d=t.days[S.day];
  openSheet(esc(s.name),`<p class="mute" style="margin-bottom:16px">지도에 있는 장소입니다. 이름과 위치를 그대로 일정에 담을 수 있습니다.</p><button class="btn full" id="sp-go">${S.day+1}일차에 붙이기</button>${/lodging|hotel|hostel|resort|khách sạn|citadines|호텔/i.test(s.kind+' '+s.name)?'<button class="btn w full" id="sp-h" style="margin-top:10px">내 숙소로 정하기</button>':''}<p style="text-align:center;margin-top:14px"><a class="tlink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name+' '+toLL(s.p).join(','))}">구글 지도에서 사진과 평점 보기</a></p>`);
  if($('#sp-h'))$('#sp-h').onclick=()=>{closeSheet();mut(()=>{t.hp=s.p;t.hotel=s.name.slice(0,40);t.days.forEach(retime)});toast('숙소를 표시했습니다. 이동 시간을 다시 계산했습니다')};
  $('#sp-go').onclick=()=>{closeSheet();let k=d.items.length;const z=d.items.at(-1);if(z&&(bookingOf(z.bid)?.pid==='sending'||z.pid==='airport'))k--;const l=d.items[k-1],it={id:uid(),title:s.name.slice(0,40),time:'10:00',memo:'',cost:0,pos:s.p};
    mut(()=>{if(l){const tr=travel(spots(l).o||spots(l).i,s.p);it.time=hm(Math.ceil((mins(l.time)+stayOf(l)+(tr?.m||0))/10)*10)}d.items.splice(k,0,it);retime(d)},[it.id]);toast(`${S.day+1}일차에 붙였습니다`)}}
function openItem(id){const d=S.trip.days.find(d=>d.items.some(i=>i.id===id)),it=d?.items.find(i=>i.id===id);if(!it)return;if(it.bid&&bookingOf(it.bid))go('#/b/'+it.bid);else editItem(d,it)}
function editItem(day,it,title=''){
  const x=it&&PL[it.pid],k=it?day.items.indexOf(it):0,di=S.trip.days.indexOf(day),last=day.items.at(-1),loc=it&&spots(it).pin;
  openSheet(it?esc(it.title):`${di+1}일차에 직접 적기`,`${x?`<div class="ps sm"><span class="ps-i">${stk(x.s)}</span><div><p>${x.d}</p>${x.free?'':'<button class="tlink" id="e-pl">사진, 팁, 후기 보기</button>'}</div></div>`:`<div class="f" id="f-title"><label for="e-title">할 일</label><input class="in" id="e-title" value="${esc(it?.title||title)}" placeholder="예: 저녁 식사" maxlength="40"><em>할 일을 적어 주세요.</em></div>`}
    <div class="g3"><div class="f"><label for="e-time">시작</label><input class="in" type="time" id="e-time" value="${it?.time||(last?hm(Math.ceil((mins(last.time)+stayOf(last))/10)*10):'12:00')}"></div><div class="f"><label for="e-stay">머무는 시간</label><select class="in" id="e-stay">${[...new Set([15,20,30,40,45,50,60,70,80,90,120,150,180,240,300,360,480,it?stayOf(it):60])].sort((a,b)=>a-b).map(m=>`<option value="${m}" ${m===(it?stayOf(it):60)?'selected':''}>${dur(m)}</option>`).join('')}</select></div><div class="f"><label for="e-cost">비용 (원)</label><input class="in" id="e-cost" inputmode="numeric" value="${it?.cost||''}" placeholder="선택"></div></div>
    <div class="f"><label for="e-memo">메모</label><textarea class="in" id="e-memo" placeholder="예약 번호, 먹을 것, 준비물" maxlength="200">${esc(it?.memo||'')}</textarea></div>
    <button class="btn full" id="e-save">저장</button>
    ${it?`<div class="mv"><button id="e-up" ${k===0?'disabled':''}>위로</button><button id="e-dn" ${k===day.items.length-1?'disabled':''}>아래로</button>${x?'':`<button id="e-pin">${loc?'위치 다시 찍기':'지도에 표시'}</button>`}${loc?`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${toLL(at(loc).p).join(',')}">구글 지도</a>`:''}</div>
    ${S.trip.days.length>1?`<div class="f"><span>다른 날로 옮기기</span><div class="seg" id="e-day">${S.trip.days.map((d,j)=>j===di?'':`<button type="button" data-j="${j}">${j+1}일차</button>`).join('')}</div></div>`:''}
    <p style="text-align:center;margin-top:14px"><button class="tlink bad" id="e-del">일정에서 떼기</button></p>`:''}`);
  $('#e-save').onclick=()=>{let ti=it?.title;if(!x){ti=$('#e-title').value.trim();$('#f-title').classList.toggle('err',!ti);if(!ti)return}
    const v={time:$('#e-time').value||'12:00',title:ti,memo:$('#e-memo').value.trim(),cost:+$('#e-cost').value.replace(/[^0-9]/g,'')||0,stay:+$('#e-stay').value};
    closeSheet();mut(()=>{if(it){if(it.time!==v.time)v.fix=1;Object.assign(it,v)}else day.items.push(it={id:uid(),fix:1,...v});sortDay(day)},[it?.id])};
  if(!it)return;if($('#e-pl'))$('#e-pl').onclick=()=>placeSheet(it.pid);
  $('#e-up').onclick=()=>{closeSheet();moveTo(it.id,di,k-1)};$('#e-dn').onclick=()=>{closeSheet();moveTo(it.id,di,k+2)};
  if($('#e-pin'))$('#e-pin').onclick=()=>{closeSheet();pickOn(`${esc(it.title)} 자리를 누르세요`,p=>{mut(()=>{it.pos=p});toast('지도에 표시했습니다')})};
  if($('#e-day'))$('#e-day').onclick=e=>{const b=e.target.closest('button');if(b){closeSheet();T.fit=1;moveTo(it.id,+b.dataset.j)}};
  $('#e-del').onclick=()=>{closeSheet();mut(()=>{day.items=day.items.filter(y=>y!==it)});toast('일정에서 뗐습니다')};
}
function autoSheet(){
  const t=S.trip,o=T.auto=T.auto||{taste:['sight','sea','shop'],pace:'mid',all:false};
  openSheet('알아서 채우기',`<div class="f"><span>좋아하는 것</span><div class="seg" id="au-t">${[['sight','명소'],['sea','바다'],['shop','쇼핑'],['rest','휴식'],['kid','아이와 함께']].map(([k,n])=>`<button type="button" data-k="${k}" class="${o.taste.includes(k)?'on':''}">${n}</button>`).join('')}</div></div>
    <div class="f"><span>하루 빠르기</span><div class="opt" id="au-p">${[['slow','느긋하게','볼거리 2곳과 식사','coffee'],['mid','적당히','볼거리 3곳과 식사','beach'],['full','꽉 차게','볼거리 5곳과 식사','camera']].map(([k,n,s,i])=>`<button type="button" data-k="${k}" class="${o.pace===k?'on':''}"><span><b>${n}</b><small>${s}</small></span><span class="au-i">${stk(i)}</span></button>`).join('')}</div></div>
    <div class="f"><span>채울 날</span><div class="seg" id="au-a"><button type="button" data-k="0" class="${o.all?'':'on'}">${S.day+1}일차만</button><button type="button" data-k="1" class="${o.all?'on':''}">비어 있는 날 모두</button></div></div>
    <button class="btn full" id="au-go">채우기</button><p class="xs mute" style="text-align:center;margin-top:10px">이미 넣은 일정과 예약은 그대로 둡니다.</p>`);
  $('#au-t').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;o.taste=o.taste.includes(k)?o.taste.filter(x=>x!==k):[...o.taste,k];b.classList.toggle('on')};
  $('#au-p').onclick=e=>{const b=e.target.closest('button');if(b){o.pace=b.dataset.k;$$('#au-p button').forEach(y=>y.classList.toggle('on',y===b))}};
  $('#au-a').onclick=e=>{const b=e.target.closest('button');if(b){o.all=b.dataset.k==='1';$$('#au-a button').forEach(y=>y.classList.toggle('on',y===b))}};
  $('#au-go').onclick=()=>{if(!o.taste.length){toast('좋아하는 것을 하나 이상 골라 주세요');return}closeSheet();let add=[];const days=o.all?t.days.map((d,i)=>i).filter(i=>!t.days[i].items.length):[S.day];
    if(!days.length){toast('비어 있는 날이 없습니다');return}
    HIST.push(JSON.stringify(t));
    /* 바다를 좋아하면 파도가 가장 낮은 온전한 날에 호핑을 놓는다 */
    if(o.all&&o.taste.includes('sea')&&plannedDay('honmun')<0){const c=days.filter(i=>i>0&&i<t.days.length-1);if(c.length){const s=i=>FC.find(f=>f.date===t.days[i].date)?.s??5,b=c.reduce((a,i)=>s(i)>s(a)?i:a);if(s(b)>=3)t.days[b].items.push({id:uid(),pid:'honmun',title:PL.honmun.n,time:'09:30',memo:'',cost:0})}}
    days.forEach(i=>{const a=fillDay(t,i,o);if(i===S.day)add=a});T.pop=t.days[S.day].items.map(i=>i.id);T.fit=1;save();vTrip(route().arg);
    const n=days.length;toast(add.length||n>1?(n>1?`${n}일을 채웠습니다`:`${add.length}곳을 채웠습니다`):'이 날에는 더 넣을 시간이 없습니다')};
}

/* ───────── 끌어 놓기 ───────── */
(function(){
  let g=null;
  const src=e=>{const a=e.target.closest('[data-grip]');if(a)return {id:a.dataset.grip,el:a.closest('.sp'),img:a.closest('.sp').querySelector('.pk'),grip:1};const b=e.target.closest('[data-sk]');if(b&&!e.target.closest('.sk-p'))return {pid:b.dataset.sk,el:b,img:b.querySelector('.sk-i'),grip:0}};
  addEventListener('pointerdown',e=>{if(e.button||!S.trip)return;const s=src(e);if(!s)return;g={...s,x:e.clientX,y:e.clientY,on:false,touch:e.pointerType!=='mouse',pid0:e.pointerId};
    if(g.touch&&!g.grip)g.tm=setTimeout(()=>{if(g){start();if(navigator.vibrate)navigator.vibrate(12)}},260)});
  function start(){g.on=true;document.body.classList.add('dragging');const n=document.createElement('div');n.className='ghost';n.innerHTML=g.img.innerHTML;document.body.append(n);g.n=n;g.el.classList.add('lift');if(g.pid&&$('#sheet').classList.contains('on'))closeSheet();move(g.x,g.y);loop()}
  function move(x,y){g.x=x;g.y=y;g.n.style.transform=`translate(${x}px,${y}px) translate(-50%,-60%) rotate(-7deg)`;
    const u=document.elementFromPoint(x,y),dz=u?.closest('.dz'),tk=u?.closest('#tkt'),mp=u?.closest('#mp');
    $$('.dz').forEach(d=>d.classList.toggle('over',d===dz));$('#mapc')?.classList.toggle('over',!!mp&&!!g.pid);
    $$('.ins').forEach(i=>i.remove());g.to=null;
    if(dz)g.to={di:+dz.dataset.i};
    else if(tk){const R=$$('#tl .sp').filter(r=>r!==g.el);let k=R.findIndex(r=>{const b=r.getBoundingClientRect();return y<b.top+b.height/2});if(k<0)k=R.length;
      const all=$$('#tl .sp'),idx=k<R.length?all.indexOf(R[k]):all.length;g.to={di:S.day,idx};const m=document.createElement('div');m.className='ins';const ref=k<R.length?R[k]:null;const tl=$('#tl');ref?tl.insertBefore(m,ref):tl.append(m)}
    else if(mp&&g.pid)g.to={di:S.day}}
  function loop(){if(!g||!g.on)return;const d=g.y<90?-9:g.y>innerHeight-70?9:0;if(d){scrollBy(0,d);move(g.x,g.y)}requestAnimationFrame(loop)}
  addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.pid0)return;if(!g.on){const L=Math.hypot(e.clientX-g.x,e.clientY-g.y);if(g.touch&&!g.grip){if(L>9){clearTimeout(g.tm);g=null}return}if(L<6)return;start()}move(e.clientX,e.clientY)});
  addEventListener('touchmove',e=>{if(g&&g.on)e.preventDefault()},{passive:false});
  const end=ok=>{if(!g)return;const s=g;clearTimeout(s.tm);g=null;if(!s.on)return;s.n.remove();s.el.classList.remove('lift');document.body.classList.remove('dragging');$$('.ins').forEach(i=>i.remove());$$('.dz.over').forEach(i=>i.classList.remove('over'));$('#mapc')?.classList.remove('over');
    const eat=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',eat,true);setTimeout(()=>removeEventListener('click',eat,true),30);
    if(ok&&s.to){if(s.pid)addPlace(s.pid,s.to.di,s.to.idx??null);else if(s.to.idx!==undefined||s.to.di!==S.day)moveTo(s.id,s.to.di,s.to.idx??null)}};
  addEventListener('pointerup',e=>{if(g&&e.pointerId===g.pid0)end(true)});addEventListener('pointercancel',e=>{if(g&&e.pointerId===g.pid0)end(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&g?.on)end(false)});
  addEventListener('contextmenu',e=>{if(e.target.closest?.('[data-sk],[data-grip]')&&matchMedia('(pointer:coarse)').matches)e.preventDefault()});
})();

/* ───────── 준비물 ───────── */
const PACK=[['서류와 돈','passport',['여권 (만료일 확인)','항공권 저장 또는 출력','숙소 예약 확인서','여행자 보험 증서','달러 현금','해외 결제 카드']],['입을 것','luggage',['얇은 옷','얇은 겉옷 (실내 냉방)','편한 신발','속옷과 잠옷']],['챙길 것','sunscreen',['자외선 차단제','모자와 선글라스','모기 기피제','소화제와 상비약','세면도구']],['전자기기','camera',['충전기와 보조 배터리','현지 유심 또는 이심','멀티 어댑터','이어폰']]];
function packList(){const t=S.trip;
  if(!t.pack)t.pack=PACK.flatMap(([g,,a])=>a.map(n=>({id:uid(),g,n,on:false})));
  const has=f=>t.days.some(d=>d.items.some(f)),auto=[];
  if(has(i=>PL[i.pid]?.c==='sea'||bookingOf(i.bid)?.pid==='hop'))auto.push('수영복과 여벌 옷','방수팩','물놀이 신발');
  if(has(i=>['ponagar','longson'].includes(i.pid)||bookingOf(i.bid)?.pid==='city'))auto.push('어깨와 무릎을 가리는 옷 (사원)');
  if(has(i=>i.pid==='mud'))auto.push('젖어도 되는 수영복 (머드 온천)');
  if(has(i=>['baho','yangbay'].includes(i.pid)))auto.push('미끄럽지 않은 운동화 (폭포)');
  t.packA=t.packA||{};return [...auto.map(n=>({id:'a:'+n,g:'일정에 맞춰',n,on:!!t.packA[n],auto:1})),...t.pack]}
function paintPack(){
  const t=S.trip,L=packList(),on=L.filter(x=>x.on).length,pc=Math.round(on/L.length*100),G=[...new Set(L.map(x=>x.g))];
  $('#tp').innerHTML=`<div class="pk-t ${pc===100?'full':''}"><div class="pk-b">${stk(pc===100?'luggage2':'luggage')}</div><div><h2>${pc===100?'가방을 닫아도 됩니다':`${L.length-on}개 남았습니다`}</h2><div class="gauge" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><i style="width:${T.pc??0}%"></i></div><p class="sm mute">${L.length}개 가운데 ${on}개 챙김</p></div></div>
    <div class="pk-g">${G.map(g=>`<section><h3>${stk(g==='일정에 맞춰'?'honmun':PACK.find(p=>p[0]===g)?.[1]||'shop')}${g}</h3>${g==='일정에 맞춰'?'<p class="xs mute">붙여 둔 장소에 필요한 것만 골랐습니다.</p>':''}<ul>${L.filter(x=>x.g===g).map(x=>`<li class="${x.on?'on':''}"><button data-k="${esc(x.id)}" aria-pressed="${x.on}"><i>${ic(I.check,16,3.4)}</i><span>${esc(x.n)}</span></button>${x.auto?'':`<button class="rm" data-rm="${x.id}" aria-label="${esc(x.n)} 빼기">${ic('<path d="M6 6l12 12M18 6L6 18"/>',14,2.4)}</button>`}</li>`).join('')}</ul></section>`).join('')}<section class="pk-a"><h3>${stk('shop')}더 챙길 것</h3><form class="pk-f" id="pk-f"><input class="in" id="pk-n" placeholder="예: 수영 모자" maxlength="30" aria-label="더 챙길 것"><button class="btn">넣기</button></form></section></div>`;
  requestAnimationFrame(()=>{const b=$('.gauge i');if(b)b.style.width=pc+'%'});T.pc=pc;
  $('.pk-g').onclick=e=>{const k=e.target.closest('[data-k]'),r=e.target.closest('[data-rm]');
    if(r)mut(()=>{t.pack=t.pack.filter(x=>x.id!==r.dataset.rm)});
    else if(k){const id=k.dataset.k;if(id.startsWith('a:'))t.packA[id.slice(2)]=!t.packA[id.slice(2)];else{const x=t.pack.find(x=>x.id===id);x.on=!x.on}save();vTrip('pack');const b=$(`[data-k="${CSS.escape(id)}"]`);b?.focus({preventScroll:true});b?.classList.add('tick')}};
  $('#pk-f').onsubmit=e=>{e.preventDefault();const n=$('#pk-n').value.trim();if(!n)return;mut(()=>{t.pack.push({id:uid(),g:'더 넣은 것',n,on:false})});$('#pk-n').focus()};
}

/* ───────── 비용 ───────── */
const EC=[['food','먹거리','pho'],['car','교통','van'],['fun','관광','camera'],['shop','쇼핑','shop'],['stay','숙소','hotel'],['etc','기타','money']];
const mates=t=>{const m=(t.mates||[]).slice(0,t.people);while(m.length<t.people)m.push(m.length?'일행 '+m.length:'나');return m};
function settle(t){const M=mates(t),bal=M.map(()=>0);(t.exp||[]).forEach(e=>{const by=Math.min(e.by||0,M.length-1),w=(e.who||M.map((_,i)=>i)).filter(i=>i<M.length);if(!w.length)return;bal[by]+=e.won;w.forEach(i=>bal[i]-=e.won/w.length)});
  const out=[],b=bal.map((v,i)=>[i,v]);for(let g=0;g<60;g++){b.sort((x,y)=>x[1]-y[1]);const lo=b[0],hi=b.at(-1),v=Math.min(-lo[1],hi[1]);if(v<100)break;out.push([M[lo[0]],M[hi[0]],Math.round(v/10)*10]);lo[1]+=v;hi[1]-=v}return out}
function paintCost(){
  const t=S.trip,E=t.exp||[],M=mates(t),spent=E.reduce((a,e)=>a+e.won,0),plan=t.days.map(d=>d.items.reduce((a,i)=>a+itemCost(i),0)),sum=plan.reduce((a,b)=>a+b,0),bg=t.budget||0,use=Math.max(spent,0),pc=bg?Math.min(100,use/bg*100):0,R=settle(t),by=EC.map(c=>[c,E.filter(e=>e.cat===c[0]).reduce((a,e)=>a+e.won,0)]).filter(x=>x[1]);
  $('#tp').innerHTML=`<div class="cs-g"><div>
      <div class="wal"><div class="wal-h"><div><small>쓴 돈</small><b id="c-sum">${won(spent)}</b></div><button class="chip" id="c-bg">${bg?'예산 '+won(bg):'예산 정하기'}</button></div>
        ${bg?`<div class="gauge ${use>bg?'over':''}"><i style="width:0"></i></div><p class="sm">${use>bg?`예산을 ${won(use-bg)} 넘었습니다`:`${won(bg-use)} 남았습니다`}, 한 사람 ${won(use/t.people)}</p>`:`<p class="sm">한 사람 ${won(spent/t.people)}</p>`}
        ${by.length?`<div class="cbar">${by.map(([c,v])=>`<i class="c-${c[0]}" style="flex:${v}" title="${c[1]} ${won(v)}"></i>`).join('')}</div><ul class="cleg">${by.map(([c,v])=>`<li><i class="c-${c[0]}"></i>${c[1]} <b>${won(v)}</b></li>`).join('')}</ul>`:''}</div>
      <div class="sec-h" style="margin-top:34px"><h2>쓴 내역</h2><button class="btn s" id="c-add">쓴 돈 적기</button></div>
      <div class="rows">${E.length?E.slice().reverse().map(e=>{const c=EC.find(x=>x[0]===e.cat)||EC[5];return `<button class="row" data-e="${e.id}"><span class="pic">${stk(c[2])}</span><span class="tx"><b>${esc(e.t)}</b><span>${M[Math.min(e.by||0,M.length-1)]&&t.people>1?esc(M[Math.min(e.by||0,M.length-1)])+' 냄, ':''}${e.vnd?`${e.vnd.toLocaleString('ko-KR')}동`:c[1]}</span></span><strong>${won(e.won)}</strong></button>`}).join(''):`<div class="ec0"><p class="mute">무엇에 썼는지 골라 적어 보세요. 동으로 적으면 원으로 계산합니다.</p><div>${EC.map(c=>`<button data-ec="${c[0]}">${stk(c[2])}<b>${c[1]}</b></button>`).join('')}</div></div>`}</div>
    </div><aside>
      ${t.people>1?`<div class="rcpt sum"><h3>정산</h3>${R.length?R.map(([a,b,v])=>`<div class="stl"><span>${esc(a)}</span><i>${ic('<path d="M4 12h15M14 7l5 5-5 5"/>',18,2.4)}</i><span>${esc(b)}</span><b>${won(v)}</b></div>`).join(''):`<p class="mute sm">${E.length?'주고받을 돈이 없습니다.':'쓴 돈을 적으면 누가 누구에게 얼마를 주면 되는지 나옵니다.'}</p>`}<p style="margin-top:14px"><button class="tlink" id="c-m">일행 이름 바꾸기</button></p></div>`:''}
      <div class="side-box"><h3>일정에 적힌 예상 비용</h3>${plan.map((v,i)=>v?`<div class="kv"><span>${i+1}일차 ${mdw(t.days[i].date)}</span><b>${won(v)}</b></div>`:'').join('')||'<p class="mute sm">일정에 비용을 적거나 차량·투어를 예약하면 여기에 모입니다.</p>'}${sum?`<div class="kv big"><span>모두</span><b>${won(sum)}</b></div>`:''}</div>
    </aside></div>`;
  requestAnimationFrame(()=>{const b=$('.wal .gauge i');if(b)b.style.width=pc+'%'});
  $('#c-add').onclick=()=>expSheet();
  $('#tp .rows').onclick=e=>{const b=e.target.closest('[data-e]'),c=e.target.closest('[data-ec]');if(b)expSheet(E.find(x=>x.id===b.dataset.e));else if(c)expSheet(null,c.dataset.ec)};
  $('#c-bg').onclick=()=>{openSheet('예산 정하기',`<div class="f"><label for="b-v">여행 전체 예산 (원)</label><input class="in" id="b-v" inputmode="numeric" value="${bg||''}" placeholder="예: 1500000"></div><button class="btn full" id="b-go">저장</button>`);$('#b-go').onclick=()=>{const v=+$('#b-v').value.replace(/\D/g,'')||0;closeSheet();mut(()=>{t.budget=v})}};
  if($('#c-m'))$('#c-m').onclick=()=>{openSheet('일행 이름',M.map((n,i)=>`<div class="f"><label for="mt-${i}">${i+1}번째</label><input class="in" id="mt-${i}" value="${esc(n)}" maxlength="10"></div>`).join('')+'<button class="btn full" id="mt-go" style="margin-top:4px">저장</button>');$('#mt-go').onclick=()=>{const v=M.map((n,i)=>$('#mt-'+i).value.trim()||n);closeSheet();mut(()=>{t.mates=v})}};
}
function expSheet(e,cat){
  const t=S.trip,M=mates(t),o={cur:e?.vnd?'VND':e?'KRW':'VND',cat:e?.cat||cat||'food',by:e?.by||0,who:e?.who||M.map((_,i)=>i)};
  openSheet(e?'쓴 돈 고치기':'쓴 돈 적기',`<div class="fxc" id="x-cur"><button type="button" data-c="VND">동</button><button type="button" data-c="KRW">원</button></div>
    <div class="fx-in"><input id="x-v" inputmode="numeric" value="${e?(e.vnd||e.won).toLocaleString('ko-KR'):''}" placeholder="0" aria-label="금액"><span id="x-u"></span></div><p class="sm mute" id="x-k" style="margin:-4px 0 14px;min-height:21px"></p>
    <div class="f" id="x-ft"><label for="x-t">어디에 썼나요</label><input class="in" id="x-t" value="${esc(e?.t||'')}" placeholder="예: 점심 국수" maxlength="30"></div>
    <div class="f"><span>갈래</span><div class="ecs" id="x-cat">${EC.map(c=>`<button type="button" data-c="${c[0]}">${stk(c[2])}${c[1]}</button>`).join('')}</div></div>
    ${M.length>1?`<div class="f"><span>낸 사람</span><div class="seg" id="x-by">${M.map((n,i)=>`<button type="button" data-i="${i}">${esc(n)}</button>`).join('')}</div></div><div class="f"><span>나눌 사람</span><div class="seg" id="x-who">${M.map((n,i)=>`<button type="button" data-i="${i}">${esc(n)}</button>`).join('')}</div></div>`:''}
    <button class="btn full" id="x-go">저장</button>${e?'<p style="text-align:center;margin-top:14px"><button class="tlink bad" id="x-del">이 내역 지우기</button></p>':''}`);
  const val=()=>+$('#x-v').value.replace(/\D/g,'')||0,krw=()=>o.cur==='VND'?Math.round(val()*RATE.KRW/RATE.VND/10)*10:val();
  const paint=()=>{$$('#x-cur button').forEach(b=>b.classList.toggle('on',b.dataset.c===o.cur));$$('#x-cat button').forEach(b=>b.classList.toggle('on',b.dataset.c===o.cat));$$('#x-by button').forEach(b=>b.classList.toggle('on',+b.dataset.i===o.by));$$('#x-who button').forEach(b=>b.classList.toggle('on',o.who.includes(+b.dataset.i)));
    $('#x-u').textContent=o.cur==='VND'?'동':'원';$('#x-k').textContent=o.cur==='VND'&&val()?`약 ${won(krw())} (${RATE_AT||'최근 환율'})`:''};
  $('#x-v').oninput=()=>{const v=val();$('#x-v').value=v?v.toLocaleString('ko-KR'):'';paint()};
  $('#sheet').querySelector('#x-cur').onclick=ev=>{const b=ev.target.closest('button');if(b){o.cur=b.dataset.c;paint()}};
  $('#x-cat').onclick=ev=>{const b=ev.target.closest('button');if(b){o.cat=b.dataset.c;paint()}};
  if($('#x-by'))$('#x-by').onclick=ev=>{const b=ev.target.closest('button');if(b){o.by=+b.dataset.i;paint()}};
  if($('#x-who'))$('#x-who').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const i=+b.dataset.i;if(o.who.includes(i)){if(o.who.length>1)o.who=o.who.filter(x=>x!==i)}else o.who=[...o.who,i];paint()};
  $('#x-go').onclick=()=>{const v=val();if(!v){toast('금액을 적어 주세요');$('#x-v').focus();return}
    const n={t:$('#x-t').value.trim()||EC.find(c=>c[0]===o.cat)[1],won:krw(),vnd:o.cur==='VND'?v:0,cat:o.cat,by:o.by,who:o.who.length===M.length?undefined:o.who};closeSheet();mut(()=>{t.exp=t.exp||[];if(e)Object.assign(e,n);else t.exp.push({id:uid(),...n})})};
  if(e)$('#x-del').onclick=()=>{closeSheet();mut(()=>{t.exp=t.exp.filter(x=>x!==e)})};
  paint();
}

/* ───────── 공유, 저장 ───────── */
const b64e=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
const tripUrl=t=>location.origin+location.pathname+'#/share/'+b64e({s:t.start,e:t.end,p:t.people,d:t.days.map(d=>d.items.map(i=>[i.time,i.title,i.memo||'',itemCost(i),i.pid||(i.bid&&spots(i).pin)||'',i.bid?stayOf(i):i.stay||0,i.pos||0]))});
function shareSheet(){const t=S.trip;
  openSheet('공유·저장',`<div class="rows"><button class="row" id="sh-a"><span class="pic">${stk('camera')}</span><span class="tx"><b>주소로 보내기</b><span>받은 사람이 일정을 보고 가져갈 수 있습니다</span></span>${chev}</button>
    <button class="row" id="sh-b"><span class="pic">${stk('passport')}</span><span class="tx"><b>종이로 뽑기</b><span>인쇄 창에서 PDF로도 저장합니다</span></span>${chev}</button>
    <button class="row" id="sh-c"><span class="pic">${stk('luggage2')}</span><span class="tx"><b>휴대전화 달력에 넣기</b><span>일정마다 시간과 장소가 들어갑니다</span></span>${chev}</button>
    <button class="row" id="sh-d"><span class="pic">${stk('beach')}</span><span class="tx"><b>일정 구경에 올리기</b><span>다음 여행자가 보고 따라올 수 있습니다</span></span>${chev}</button></div><p class="xs mute" style="margin-top:14px">예약자 이름, 연락처, 기록, 쓴 돈은 공유되지 않습니다.</p>`);
  $('#sh-a').onclick=()=>{closeSheet();shareTrip()};$('#sh-b').onclick=()=>{closeSheet();printTrip()};$('#sh-c').onclick=()=>{closeSheet();icsTrip()};$('#sh-d').onclick=routeForm}
function shareTrip(){const t=S.trip,url=tripUrl(t);
  if(navigator.share&&!wide())navigator.share({title:`나트랑 ${t.days.length-1}박 ${t.days.length}일 일정`,url}).catch(()=>{});
  else copy(url).then(ok=>{if(ok){toast('일정 주소를 복사했습니다');return}
    openSheet('일정 주소',`<p class="mute sm" style="margin-bottom:12px">아래 주소를 길게 눌러 복사한 뒤 동행에게 보내 주세요.</p><textarea class="in" id="sh-url" readonly style="height:120px;font-size:13px;word-break:break-all">${esc(url)}</textarea>`);
    const u=$('#sh-url');u.onfocus=()=>u.select();u.focus()});
}
function printTrip(){const t=S.trip;$('#pr')?.remove();const e=document.createElement('div');e.id='pr';
  e.innerHTML=`<h1>나트랑 ${t.days.length-1}박 ${t.days.length}일</h1><p>${full(t.start)} ~ ${mdw(t.end)}, ${t.people}명${t.hotel?', '+esc(t.hotel):''}</p>${t.days.map((d,i)=>{const L=legsOf(d);return `<section><h2>${i+1}일차 ${mdw(d.date)}</h2>${d.items.length?`<table>${d.items.map((it,k)=>`<tr><td>${it.time}</td><td><b>${esc(it.title)}</b>${it.memo?'<br>'+esc(it.memo):''}</td><td>${L[k].t&&L[k].t.m?`${L[k].t.how} 약 ${dur(L[k].t.m)}`:''}</td></tr>`).join('')}</table>`:'<p>일정 없음</p>'}</section>`}).join('')}<p>이동 시간은 도로 자료로 계산한 어림값입니다. TOVI 나트랑</p>`;
  document.body.append(e);setTimeout(()=>window.print(),60)}
function icsText(t){const z=(d,m)=>{const x=new Date(Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8),0,m-420));return x.toISOString().replace(/[-:]|\.\d+/g,'')},q=s=>String(s).replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TOVI//KO','CALSCALE:GREGORIAN',...t.days.flatMap(d=>d.items.flatMap(it=>{const p=at(spots(it).pin),m=mins(it.time);return ['BEGIN:VEVENT',`UID:${it.id}@tovi`,`DTSTAMP:${z(today(),420)}`,`DTSTART:${z(d.date,m)}`,`DTEND:${z(d.date,m+stayOf(it))}`,`SUMMARY:${q(it.title)}`,it.memo?`DESCRIPTION:${q(it.memo)}`:'',p?`GEO:${toLL(p.p).join(';')}`:'','END:VEVENT'].filter(Boolean)})),'END:VCALENDAR'].join('\r\n')}
function icsTrip(){if(!S.trip.days.some(d=>d.items.length)){toast('넣을 일정이 없습니다');return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([icsText(S.trip)],{type:'text/calendar'}));a.download='nhatrang-trip.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('달력 파일을 만들었습니다')}

/* 여러 날을 한 지도와 목록으로 (공유받은 일정, 일정 구경) */
function dayList(days,head){return days.map((d,i)=>`<h2 class="sh-d"><i style="background:${DCOL[i%DCOL.length]}"></i>${head(i,d)}</h2><div class="its">${d.items.length?d.items.map(it=>{const x=PL[it.pid],k=x&&!x.free;return `<${k?`button data-pl="${it.pid}"`:'div'} class="it2"><time>${it.time}</time><span class="it2-i">${stk(x?.s||'camera')}</span><span><b>${esc(it.title)}</b>${it.memo?`<p>${esc(it.memo)}</p>`:k?`<p>${x.d}</p>`:''}${it.cost?`<em>${won(it.cost)}</em>`:''}</span></${k?'button':'div'}>`}).join(''):'<p class="mute sm" style="padding:12px 0">일정 없음</p>'}</div>`).join('')}
function routeMap(days){const stops=[],legs=[];
  days.forEach((d,i)=>{let pv=null,k=0;d.items.forEach(it=>{const p=it.pos||(it.pid&&!PL[it.pid].free&&MAPD.pos[it.pid]);if(!p)return;k++;stops.push({id:it.id,p,n:k,col:DCOL[i%DCOL.length],st:PL[it.pid]?.s||'camera',name:it.title});if(pv)legs.push({a:pv.p,b:p,from:pv.id,to:it.id,col:DCOL[i%DCOL.length]});pv={p,id:it.id}})});
  const m=mountMap($('#mp'),{refit:true});m.set({stops,legs,fit:'now'});
  $('#mp').onclick=e=>{const b=e.target.closest('[data-stop]'),it=b&&days.flatMap(d=>d.items).find(x=>x.id===b.dataset.stop);if(it?.pid)placeSheet(it.pid)};return m}
/* 가져온 일정에 내 예약을 다시 붙인다. 같은 날 같은 상품이 글로만 들어 있으면 내 예약으로 바꾼다 */
function attachBookings(days){S.bookings.filter(live).forEach(b=>{const d=days.find(d=>d.date===b.date);if(!d)return;const n=P(b.pid).name;d.items=d.items.filter(i=>i.bid||i.title!==n);d.items.push({id:uid(),time:b.time,title:n,memo:b.hotel||'',bid:b.id});sortDay(d)})}
function vShare(code){
  let t;try{const o=b64d(code);if(!/^\d{4}-\d\d-\d\d$/.test(o.s)||!/^\d{4}-\d\d-\d\d$/.test(o.e)||!Array.isArray(o.d))throw 0;
    const xy=v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<20000)?v:null;
    t={start:o.s,end:o.e,people:Math.max(1,Math.min(20,+o.p||1)),days:makeDays(o.s,o.e).map((d,i)=>({...d,items:(o.d[i]||[]).slice(0,40).map(x=>{const it={id:uid(),time:/^\d\d:\d\d$/.test(x[0])?x[0]:'12:00',title:String(x[1]||'').slice(0,40),memo:String(x[2]||'').slice(0,200),cost:Math.max(0,+x[3]||0)};if(Object.hasOwn(PL,x[4]))it.pid=x[4];if(+x[5]>0)it.stay=Math.min(720,+x[5]);if(xy(x[6]))it.pos=xy(x[6]);return it})}))};if(!t.days.length)throw 0}catch(e){t=null}
  if(!t){$('#main').innerHTML=`${band('일정을 열 수 없습니다','주소가 잘렸거나 잘못됐습니다. 보낸 분께 다시 받아 주세요.')}<div class="wrap"><div class="narrow slim" style="padding-top:30px"><a class="btn full" href="#/">처음으로</a></div></div>`;return}
  const n=t.days.length,has=t.days.some(d=>d.items.some(i=>i.pos||(i.pid&&!PL[i.pid].free)));
  $('#main').innerHTML=`${band(`나트랑 ${n-1}박 ${n}일`,`${full(t.start)} ~ ${mdw(t.end)}, ${t.people}명`,'<span class="dday">공유받은 일정</span>')}
    <div class="wrap"><div class="narrow">${has?'<div class="mapc sh-m"><div class="mp" id="mp"></div></div>':''}
    <div id="sh-l">${dayList(t.days,(i,d)=>`${i+1}일차 <small>${mdw(d.date)}</small>`)}</div>
    <button class="btn full" id="sh-get" style="margin-top:28px">내 일정으로 가져오기</button></div></div>`;
  if(has)routeMap(t.days);
  $('#sh-l').onclick=e=>{const b=e.target.closest('[data-pl]');if(b)placeSheet(b.dataset.pl)};
  $('#sh-get').onclick=()=>{const put=()=>{attachBookings(t.days);S.trip=t;S.day=0;HIST.length=0;save();go('#/trip');toast('일정을 가져왔습니다')};
    S.trip?ask('지금 일정을 바꿀까요?','내 여행에 넣어 둔 일정과 날마다 적은 기록, 준비물, 비용 기록이 지워지고 공유받은 일정으로 바뀝니다. 예약은 그대로 남습니다.','가져오기',put):put()};
}
