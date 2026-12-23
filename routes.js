/* 일정 구경: 추천 일정과 여행자가 올린 일정, 이달의 일정 추첨 */

/* TOVI가 만든 추천 일정. [시각, 장소] 순서. 여행자가 쓴 글이 아니므로 추천 표시를 붙이고 추첨에서 뺀다 */
const PICKS=[
  {id:'first',title:'처음 가는 나트랑',say:'꼭 가 보는 곳만 골라 무리 없이 돕니다.',who:'two',d:[
    [['17:00','beach'],['18:40','laccanh'],['20:10','night']],
    [['08:30','ponagar'],['09:50','honchong'],['11:30','nem'],['13:00','longson'],['14:20','cong'],['16:00','spa'],['18:30','brew']],
    [['09:30','honmun'],['16:00','inn'],['18:30','eat'],['20:00','sky']],
    [['09:30','cathedral'],['10:20','lotte']]]},
  {id:'kids',title:'아이와 느긋하게',say:'하루에 큰 일정 하나, 낮에는 꼭 쉽니다.',who:'kid',d:[
    [['16:30','beach'],['18:30','eat']],
    [['09:30','vin'],['18:30','brew']],
    [['09:30','ocean'],['11:40','lanterns'],['13:30','inn'],['16:00','beach'],['18:40','laccanh']],
    [['09:20','mud'],['12:30','nem'],['14:00','inn'],['17:00','center'],['18:30','eat']],
    [['09:30','lotte']]]},
  {id:'parents',title:'부모님 모시고',say:'계단과 땡볕을 줄이고 차로 짧게 다닙니다.',who:'parent',d:[
    [['17:00','beach'],['18:40','brew']],
    [['08:30','ponagar'],['10:00','cong'],['11:30','lanterns'],['13:00','inn'],['16:00','spa'],['18:30','laccanh']],
    [['09:20','mud'],['12:30','bunca'],['14:00','inn'],['16:30','tower'],['18:30','eat']],
    [['09:30','dam'],['11:00','lotte']]]},
  {id:'sea',title:'바다만 실컷',say:'섬 하루, 해변 하루. 물놀이가 목적인 여행입니다.',who:'friend',d:[
    [['16:30','beach'],['18:30','brew'],['20:30','sky']],
    [['09:30','honmun'],['16:00','spa'],['18:30','laccanh'],['20:10','night']],
    [['09:50','baidai'],['12:50','nem'],['14:30','inn'],['16:40','honchong'],['18:30','eat']],
    [['09:00','beach']]]},
  {id:'short',title:'2박 3일 짧고 알차게',say:'하루 반 안에 시내와 바다를 모두 봅니다.',who:'solo',d:[
    [['16:30','tower'],['17:00','beach'],['18:40','laccanh'],['20:10','night']],
    [['08:30','longson'],['09:40','cathedral'],['10:30','ponagar'],['12:00','nem'],['13:30','honchong'],['15:00','cong'],['16:30','spa'],['18:40','brew'],['20:30','sky']],
    [['09:00','dam'],['10:20','lotte']]]}
].map(r=>({...r,pick:true,name:'TOVI',d:r.d.map(d=>d.map(([t,p])=>[t,p]))}));
const nights=n=>n===1?'당일':`${n-1}박 ${n}일`;
const routeDays=(r,start)=>makeDays(start,addDays(start,r.d.length-1)).map((d,i)=>({...d,items:(r.d[i]||[]).filter(x=>Object.hasOwn(PL,x[1])).map(x=>({id:uid(),time:x[0],pid:x[1],title:PL[x[1]].n,memo:'',cost:0,...(+x[2]>0?{stay:Math.min(720,+x[2])}:{})}))}));
const allRoutes=async()=>[...await Talk.routes(),...PICKS];
const whoN=w=>WHO.find(x=>x[0]===w)?.[1]||'';

function routeCard(r){
  return `<a class="rc ${r.pick?'pick':''}" href="#/routes/${r.id}"><span class="rc-t"><span class="cat">${r.pick?'TOVI 추천':esc(r.name)+' 님의 일정'}</span><b>${esc(r.title)}</b><small>${esc(r.say)}</small>${r.ev?'<span class="evt">추첨으로 경품을 받을 수 있는 이벤트에 응모한 글</span>':''}</span>
    <span class="rc-d">${r.d.map((d,i)=>`<span><em>${i+1}일차</em><i>${d.map(x=>PL[x[1]]).filter(x=>x&&!x.free).slice(0,5).map(x=>stk(x.s)).join('')}</i></span>`).join('')}</span>
    <span class="rc-f"><b>${nights(r.d.length)}</b><span>${whoN(r.who)}</span><span>${r.d.flat().length}곳</span>${Talk.liked(r.id)?`<span class="lk">${ic(HEART,16,2.2)}좋아요</span>`:''}</span></a>`}

let RF={who:'',n:''};
async function vRoutes(id){
  if(id)return vRoute(id);
  const A=await allRoutes();if(route().name!=='routes'||route().arg)return;
  $('#main').innerHTML=`${band('일정 구경','추천 일정이나 여행자가 올린 일정을 가져와 내 날짜에 맞춰 바꿔 쓰세요.','',`<div class="band-acts"><button class="chip k" id="rt-up">내 일정 올리기</button><a class="chip" href="#/event">이달의 일정 추첨</a></div>`)}
    <div class="wrap rt-w"><div class="rt-q"><div class="seg sm" id="rt-who"><button data-v="">모두</button>${WHO.map(w=>`<button data-v="${w[0]}">${w[1]}</button>`).join('')}</div><div class="seg sm" id="rt-n">${[['','며칠이든'],['3','2박 3일까지'],['4','3박 4일'],['5','4박 5일부터']].map(([v,n])=>`<button data-v="${v}">${n}</button>`).join('')}</div></div>
    <div class="rt-g" id="rt-g"></div><p class="xs mute" style="margin-top:22px">${TALK_NOTE}</p></div>`;
  const paint=()=>{['who','n'].forEach(k=>$$(`#rt-${k} button`).forEach(b=>{b.classList.toggle('on',b.dataset.v===RF[k]);b.setAttribute('aria-pressed',b.dataset.v===RF[k])}));
    const L=A.filter(r=>(!RF.who||r.who===RF.who)&&(!RF.n||(RF.n==='3'?r.d.length<=3:RF.n==='4'?r.d.length===4:r.d.length>=5)));
    $('#rt-g').innerHTML=L.length?L.map(routeCard).join(''):`<div class="empty box" style="grid-column:1/-1"><b>맞는 일정이 없습니다</b>고른 조건을 하나 풀어 보세요.<p style="margin-top:12px"><button class="btn w s" id="rt-x">조건 모두 풀기</button></p></div>`;if($('#rt-x'))$('#rt-x').onclick=()=>{RF={who:'',n:''};paint()}};
  ['who','n'].forEach(k=>$(`#rt-${k}`).onclick=e=>{const b=e.target.closest('button');if(b){RF[k]=b.dataset.v;paint()}});
  $('#rt-up').onclick=routeForm;paint();
}
async function vRoute(id){
  const r=(await allRoutes()).find(x=>x.id===id);if(route().name!=='routes'||route().arg!==id)return;
  if(!r){$('#main').innerHTML=`${band('일정을 찾을 수 없습니다','올린 사람이 내렸거나 주소가 잘못됐습니다.')}<div class="wrap"><div class="narrow slim" style="padding-top:30px"><a class="btn full" href="#/routes">일정 구경으로</a></div></div>`;return}
  const min=addDays(today(),1),days=routeDays(r,S.trip&&S.trip.days.length===r.d.length&&S.trip.start>=min?S.trip.start:addDays(today(),14)),mv=days.reduce((a,d)=>a+dayStat({items:d.items}).m,0);
  $('#main').innerHTML=`${band(esc(r.title),esc(r.say),`<span class="dday">${r.pick?'TOVI 추천':esc(r.name)+' 님의 일정'}</span>${r.ev?' <span class="dday">추첨으로 경품을 받을 수 있는 이벤트에 응모한 글</span>':''}`,`<p class="rt-m"><b>${nights(r.d.length)}</b><span>${whoN(r.who)}</span><span>${r.d.flat().length}곳</span><span>이동 모두 약 ${dur(mv)}</span></p>`)}
    <div class="wrap rt-v"><div class="rt-a"><div class="mapc sh-m"><div class="mp" id="mp"></div></div>
      <div class="rt-get"><label for="rt-s">가는 날</label><input class="in" type="date" id="rt-s" min="${min}" value="${days[0].date}"><button class="btn" id="rt-go">내 일정으로 가져오기</button>${r.mine?'':`<button class="ib ${Talk.liked(id)?'on':''}" id="rt-l" aria-label="좋아요" aria-pressed="${Talk.liked(id)}">${ic(HEART,22,2.2)}</button>`}</div>
      ${r.mine?'<p class="rt-mine"><button class="tlink bad" id="rt-d">내가 올린 일정 내리기</button></p>':''}</div>
      <div class="rt-b">${dayList(days,i=>`${i+1}일차`)}</div></div>`;
  routeMap(days);
  $('.rt-b').onclick=e=>{const b=e.target.closest('[data-pl]');if(b)placeSheet(b.dataset.pl)};
  if($('#rt-l'))$('#rt-l').onclick=async()=>{const on=await Talk.like(id);$('#rt-l').classList.toggle('on',on);$('#rt-l').setAttribute('aria-pressed',on);toast(on?'좋아요를 눌렀습니다':'좋아요를 취소했습니다')};
  $('#rt-go').onclick=()=>{const s=$('#rt-s').value;if(!s||s<min){toast('내일부터 고를 수 있습니다');$('#rt-s').focus();return}
    const put=()=>{const n=routeDays(r,s);S.trip={start:s,end:addDays(s,r.d.length-1),people:S.trip?.people||2,hotel:S.trip?.hotel||'',...(S.trip?.hp?{hp:S.trip.hp}:{}),days:n};S.day=0;HIST.length=0;
      attachBookings(n);
      save();go('#/trip');toast('일정을 가져왔습니다. 마음대로 바꿔 보세요')};
    S.trip?ask('지금 일정을 바꿀까요?','내 여행에 넣어 둔 일정과 날마다 적은 기록, 준비물, 비용 기록이 지워지고 이 일정으로 바뀝니다. 예약은 그대로 남습니다.','가져오기',()=>{closeSheet();put()}):put()};
  if($('#rt-d'))$('#rt-d').onclick=()=>ask('올린 일정을 내릴까요?','일정 구경에서 사라집니다. 내 여행의 일정은 그대로 남습니다.','내리기',async()=>{closeSheet();await Talk.dropRoute(id);go('#/routes');toast('일정을 내렸습니다')});
}
function routeForm(){
  const t=S.trip,D=t?t.days.map(d=>d.items.filter(i=>i.pid&&PL[i.pid]).map(i=>i.stay?[i.time,i.pid,i.stay]:[i.time,i.pid])):[],n=D.flat().length;
  if(n<4){openSheet('내 일정 올리기',`<p class="mute" style="margin-bottom:18px">${t?`장소 스티커로 붙인 곳이 4곳 이상이어야 올릴 수 있습니다. 지금은 ${n}곳입니다. 지도에서 고른 가게와 직접 적은 일정은 세지 않습니다.`:'먼저 내 여행에서 일정을 만들어 주세요.'}</p><a class="btn full" href="#/trip">내 여행으로</a>`);$('#sheet .btn.full').onclick=closeSheet;return}
  let who='';
  openSheet('내 일정 올리기',`<form id="rf"><div class="f" id="rf-t"><label for="rf-ti">제목</label><input class="in" id="rf-ti" maxlength="24" placeholder="예: 비 와도 괜찮은 3박 4일"><em>제목을 네 글자 이상 적어 주세요.</em></div>
    <div class="f" id="rf-s"><label for="rf-sa">어떤 점이 좋았나요</label><textarea class="in" id="rf-sa" maxlength="120" placeholder="따라올 사람에게 한마디"></textarea><em id="rf-se">10자 이상 적어 주세요.</em></div>
    <div class="f" id="rf-w"><span>누구와 갔나요</span><div class="seg sm" id="rf-wh">${WHO.map(w=>`<button type="button" data-v="${w[0]}">${w[1]}</button>`).join('')}</div><em>하나를 골라 주세요.</em></div>
    <div class="f" id="rf-n"><label for="rf-nm">별명</label><input class="in" id="rf-nm" maxlength="10" value="${esc(S.me.nick||'')}" placeholder="실명 말고 별명" autocomplete="off"><em>두 글자 이상 적어 주세요.</em></div>
    <p class="notice" style="margin-bottom:16px">장소와 시간만 올라갑니다. 날짜, 숙소, 메모, 비용, 예약, 지도에서 고른 가게, 직접 적은 일정은 빠집니다.</p>
    ${CONFIG.event.open?'<label class="chk" style="margin-bottom:16px"><input type="checkbox" id="rf-ev"><span>이달의 일정 추첨에 응모합니다. 만 19세 이상이며, 경품 이벤트에 응모한 글이라는 표시가 붙는 데 동의합니다. (선택)</span></label>':''}
    <button class="btn full">${nights(t.days.length)}, ${n}곳 올리기</button><p class="xs mute" style="margin-top:12px">${TALK_NOTE}</p></form>`);
  $('#rf-wh').onclick=e=>{const b=e.target.closest('button');if(b){who=b.dataset.v;$$('#rf-wh button').forEach(y=>y.classList.toggle('on',y===b));$('#rf-w').classList.remove('err')}};
  $('#rf').onsubmit=async e=>{e.preventDefault();const title=$('#rf-ti').value.trim(),say=$('#rf-sa').value.trim(),name=$('#rf-nm').value.trim(),lk=leaks([title,say,name].join(' '));
    $('#rf-se').textContent=lk?'전화번호, 이메일, 인터넷 주소는 적을 수 없습니다.':'10자 이상 적어 주세요.';
    $('#rf-t').classList.toggle('err',title.length<4);$('#rf-s').classList.toggle('err',say.length<10||lk);$('#rf-w').classList.toggle('err',!who);$('#rf-n').classList.toggle('err',name.length<2);
    const bad=$('#rf .err');if(bad){bad.scrollIntoView({block:'center',behavior:'smooth'});return}
    S.me.nick=name;const r=await Talk.saveRoute({title,say,who,name,d:D,...($('#rf-ev')?.checked?{ev:1}:{})});closeSheet();go('#/routes/'+r.id);toast('일정을 올렸습니다')};
}

/* ───────── 이달의 일정 추첨 ───────── */
async function vEvent(){
  const E=CONFIG.event,m=+today().slice(5,7),R=(await Talk.routes()).filter(r=>r.at>=new Date(today().slice(0,8)+'01T00:00').getTime()).map(r=>({...r,n:Talk.liked(r.id)?1:0})).sort((a,b)=>b.n-a.n||a.at-b.at);if(route().name!=='event')return;
  $('#main').innerHTML=`${band('이달의 일정 추첨','여행자가 올린 일정 가운데 매달 추첨해 선물을 드립니다.',`<span class="dday">${E.open?m+'월 진행 중':'준비 중'}</span>`)}
    <div class="wrap ev"><div>
      ${E.open?'':'<p class="notice ev-n"><b>아직 응모를 받지 않습니다.</b> 상품과 시작일이 정해지면 이곳에 알립니다. 일정 올리기는 지금도 할 수 있습니다.</p>'}
      <section><h2>이렇게 진행합니다</h2><ol class="how"><li><div><b>일정 올리기</b><span>다녀온 일정을 일정 구경에 올립니다. 올리는 데 돈이 들거나 예약이 필요하지 않습니다.</span></div></li><li><div><b>좋아요 받기</b><span>한 사람이 일정 하나에 한 번만 누를 수 있고 내 일정에는 누를 수 없습니다. 매달 1일부터 말일까지 셉니다.</span></div></li><li><div><b>추첨과 발표</b><span>좋아요를 ${E.likes}개 이상 받은 일정은 모두 같은 확률로 추첨합니다. 한 달에 ${E.winners}명을 뽑고, TOVI 추천 일정은 빠집니다.</span></div></li></ol></section>
      <section><h2>${m}월에 올라온 일정</h2>${R.length?`<ol class="ev-r">${R.map(r=>`<li><a href="#/routes/${r.id}"><span><b>${esc(r.title)}</b><small>${esc(r.name)}, ${nights(r.d.length)}</small></span><i>${ic(HEART,16,2.2)}${r.n}</i></a></li>`).join('')}</ol>`:'<div class="empty box"><b>이달에 올라온 일정이 없습니다</b>첫 일정을 올려 보세요.</div>'}<p style="margin-top:18px"><button class="btn" id="ev-up">내 일정 올리기</button></p></section></div>
    <aside><div class="rcpt sum"><h3>선물</h3>${E.prizes.length?`<dl>${E.prizes.map(p=>`<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join('')}</dl>`:'<p class="mute sm">상품을 정하고 있습니다.</p>'}</div>
      <div class="ev-t"><h3>참여 전에 읽어 주세요</h3><ul>${EVENT_RULES.map(x=>`<li>${x}</li>`).join('')}</ul></div></aside></div>`;
  $('#ev-up').onclick=routeForm;
}
