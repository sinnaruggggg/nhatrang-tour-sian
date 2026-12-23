/* 장소 창: 사진, 가기 좋은 때, 어울리는 날, 후기 */

/* ───────── 후기와 공유 일정을 담는 곳 ─────────
   지금은 이 기기에만 저장한다. 서버가 정해지면 이 묶음의 함수 속만 바꾸면 된다. */
const Talk={
  box(){return S.talk=S.talk||{revs:[],routes:[],likes:[]}},
  async revs(k){return this.box().revs.filter(r=>r.k===k).sort((a,b)=>b.at-a.at).map(r=>({...r,mine:true}))},
  async saveRev(r){const b=this.box(),i=b.revs.findIndex(x=>x.id===r.id);if(i<0)b.revs.push({...r,id:uid(),at:Date.now()});else b.revs[i]={...b.revs[i],...r};save()},
  async dropRev(id){const b=this.box();b.revs=b.revs.filter(x=>x.id!==id);save()},
  async routes(){return this.box().routes.slice().sort((a,b)=>b.at-a.at).map(r=>({...r,mine:true}))},
  async saveRoute(r){const x={...r,id:uid(),at:Date.now()};this.box().routes.push(x);save();return x},
  async dropRoute(id){const b=this.box();b.routes=b.routes.filter(x=>x.id!==id);b.likes=b.likes.filter(x=>x!==id);save()},
  liked(id){return this.box().likes.includes(id)},
  async like(id){const b=this.box(),on=!b.likes.includes(id);b.likes=on?[...b.likes,id]:b.likes.filter(x=>x!==id);save();return on}
};
const TALK_NOTE='시험 운영 중이라 지금 쓴 글은 이 기기에서만 보입니다. 정식으로 열면 모두가 함께 봅니다.';
const REV_RULES=['다녀온 사람은 누구나 쓸 수 있습니다. 예약하지 않았어도 됩니다.','쓴 사람이 지울 때까지 보이며, 최근에 쓴 후기부터 나옵니다.','별점은 쓴 사람이 고른 1개부터 5개까지의 평균입니다. 별점에 따라 순서나 혜택이 달라지지 않으며, 우수 후기를 따로 뽑거나 앞에 올리지 않습니다.','별점이 낮거나 불만이라는 이유로 지우지 않습니다. 개인정보, 욕설, 광고, 장소와 관계없는 글, 거짓으로 확인된 글만 지웁니다.','권리를 침해했다는 신고가 들어오면 확인하는 동안 길게는 30일까지 가릴 수 있습니다.','지운 이유는 쓴 사람에게 알리며, 이의는 상담으로 받습니다.'];
/* 연락처나 주소가 섞인 글은 받지 않는다 */
const leaks=s=>/(01[016789][-. ]?\d{3,4}[-. ]?\d{4})|([\w.+-]+@[\w-]+\.\w+)|(https?:\/\/|www\.)/i.test(s);

const SLOT=[['am','아침','5시~10시','<path d="M3 18h18M7 18a5 5 0 0110 0M12 5v4M4.6 9.6l2 2M19.4 9.6l-2 2"/>'],['day','낮','10시~16시','<circle cx="12" cy="12" r="4.4"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7"/>'],['eve','해 질 녘','16시~19시','<path d="M3 18h18M7 18a5 5 0 0110 0M12 4v6M9.4 7.6L12 10.2l2.6-2.6"/>'],['night','밤','19시 이후','<path d="M19.5 14.2A8 8 0 119.8 4.5a6.4 6.4 0 009.7 9.7z"/>']];
const WHO=[['solo','혼자'],['two','둘이'],['kid','아이와'],['parent','부모님과'],['friend','친구와']];
const slotOf=t=>{const m=mins(t);return m<600?'am':m<960?'day':m<1140?'eve':'night'};
const STAR='<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1-5.4-3-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z"/>';
const stars=(n,s=16)=>`<span class="sta" role="img" aria-label="별 ${n}개">${[1,2,3,4,5].map(i=>`<svg class="${i<=Math.round(n)?'on':''}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg>`).join('')}</span>`;
const infoOf=k=>(typeof INFO==='object'&&INFO[k])||{};
const HEART='<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.2a4.3 4.3 0 017.5 2.6C19.5 15.4 12 20 12 20z"/>';

/* 어느 날에 넣으면 좋은지: 남은 시간이 되는 날 가운데 거리와 날씨로 고른다. 넣을 자리가 없으면 추천하지 않는다 */
function fitDay(k){
  const t=S.trip,x=PL[k];if(!t||x.free||t.days.length<2||plannedDay(k)>=0)return null;
  const R=t.days.map((d,i)=>{
    if(d.date<today())return null;
    const edge=i===0||i===t.days.length-1,f=FC.find(f=>f.date===d.date),near=d.items.map(it=>({it,s:spots(it).pin})).filter(o=>o.s).map(o=>({t:o.it.title,r:travel(o.s,k)})).filter(o=>o.r).sort((a,b)=>a.r.m-b.r.m)[0];
    const farDay=d.items.some(it=>PL[it.pid]?.far||bookingOf(it.bid)?.pid==='hop'),used=d.items.reduce((a,it)=>a+stayOf(it),0)+dayStat(d).m,go=near?near.r.m:20;let room=(edge?300:660)-used-go;
    if(d.date===today()){const n=new Date();room=Math.min(room,21*60-n.getHours()*60-n.getMinutes()-go)}if(room<x.stay)return null;
    const rough=x.c==='sea'&&f&&f.wave>=1.2,wet=f&&f.rain>=70&&!['shop','food','rest'].includes(x.c);
    return {i,near,room,s:(near?near.r.m:18)+used/22+(edge?(x.far?90:16):0)+(x.far&&farDay?80:0)+(rough?45:0)+(wet?14:0),f,rough,wet}}).filter(Boolean).sort((a,b)=>a.s-b.s);
  const b=R[0];if(!b)return null;
  const why=b.near&&b.near.r.m<=20?`같은 날 가는 ${b.near.t}에서 ${b.near.r.how?b.near.r.how+' ':''}약 ${dur(b.near.r.m)}입니다.`:!t.days[b.i].items.length?'아직 비어 있는 날이라 여유롭게 다녀올 수 있습니다.':!b.near?'그날 일정 사이에 다녀올 시간이 남아 있습니다.':b.room>=Math.max(...R.map(r=>r.room))?'하루 일정 가운데 남은 시간이 가장 넉넉한 날입니다.':'그날 가는 곳들과 이동이 짧게 이어집니다.';
  return {i:b.i,why:why+(x.c==='sea'&&b.f&&!b.rough&&R.some(r=>r.rough)?' 바다도 이날이 더 잔잔합니다.':'')}}

const lightbox=(k,n)=>{const P=infoOf(k).ph||[];let i=n;const from=document.activeElement,e=document.createElement('div');e.className='lb';e.setAttribute('role','dialog');e.setAttribute('aria-label','사진 크게 보기');e.setAttribute('aria-modal','true');
  const paint=()=>{const p=P[i],was=e.contains(document.activeElement)&&['a','b'].find(c=>document.activeElement.matches('.lb-n.'+c));e.innerHTML=`<button class="lb-x" aria-label="닫기">${ic('<path d="M5 5l14 14M19 5L5 19"/>',22,2.4)}</button><img src="img/p/${p.f}" alt="${esc(p.c)}">${P.length>1?`<button class="lb-n a" aria-label="앞 사진">${ic('<path d="M15 5l-7 7 7 7"/>',22,2.6)}</button><button class="lb-n b" aria-label="다음 사진">${ic('<path d="M9 5l7 7-7 7"/>',22,2.6)}</button>`:''}<p><b>${esc(p.c)}</b><a href="${p.src}" target="_blank" rel="noopener">사진 ${esc(p.by)}, ${p.lic}</a><span>${i+1} / ${P.length}</span></p>`;(e.querySelector('.lb-n.'+was)||e.querySelector('.lb-x')).focus()};
  const shut=()=>{removeEventListener('keydown',key,true);removeEventListener('hashchange',shut);e.remove();$('#sheet').inert=false;if(from?.isConnected)from.focus({preventScroll:true})},mv=d=>{i=(i+d+P.length)%P.length;paint()};
  const key=v=>{if(v.key==='Escape'){v.stopPropagation();shut()}if(v.key==='ArrowRight')mv(1);if(v.key==='ArrowLeft')mv(-1)};
  e.onclick=v=>{if(v.target.closest('a'))return;if(v.target.closest('.a'))mv(-1);else if(v.target.closest('.b'))mv(1);else if(v.target.tagName!=='IMG')shut()};
  let x0=null;e.onpointerdown=v=>x0=v.clientX;e.onpointerup=v=>{if(x0!==null&&Math.abs(v.clientX-x0)>50)mv(v.clientX<x0?1:-1);x0=null};
  addEventListener('keydown',key,true);addEventListener('hashchange',shut);document.body.append(e);$('#sheet').inert=true;paint()};

function gallery(k){const x=PL[k],P=infoOf(k).ph||[];
  if(!P.length)return `<div class="pg none"><span>${stk(x.s)}</span></div>`;
  return `<div class="pg"><div class="pg-s" tabindex="0" aria-label="${x.n} 사진 ${P.length}장">${P.map((p,i)=>`<button data-ph="${i}" aria-label="${esc(p.c)} 크게 보기"><img src="img/p/${p.f}" alt="${esc(p.c)}" style="object-position:${p.pos||'50% 50%'}" ${i?'loading="lazy"':''} draggable="false"></button>`).join('')}</div>
    <span class="pg-k">${stk(x.s)}</span>${P.length>1?`<button class="pg-n a" aria-label="앞 사진">${ic('<path d="M15 5l-7 7 7 7"/>',18,2.8)}</button><button class="pg-n b" aria-label="다음 사진">${ic('<path d="M9 5l7 7-7 7"/>',18,2.8)}</button>`:''}
    <p class="pg-c"><b></b><a target="_blank" rel="noopener"></a><i></i></p></div>${P.length>1?`<div class="pg-t">${P.map((p,i)=>`<button data-th="${i}" aria-label="${i+1}번째 사진 보기"><img src="img/p/${p.f}" alt="" loading="lazy" draggable="false"></button>`).join('')}</div>`:''}`}
/* 여는 시간과 요금은 사진 바로 아래에 둔다. 사진이 적은 곳은 알아 둘 점도 함께 두어 자리가 비지 않게 한다 */
const fewPh=k=>(infoOf(k).ph||[]).length<2;
const facts=k=>{const f=infoOf(k),r=[['여는 시간',f.hours],['요금',f.fee],...(fewPh(k)?[['알아 둘 점',f.warn],['잘 맞는 여행',f.good]]:[])].filter(x=>x[1]);return r.length?`<dl class="fac">${r.map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`:''};
function bindGallery(root,k){const P=infoOf(k).ph||[],s=root.querySelector('.pg-s');if(!s)return;const c=root.querySelector('.pg-c');let at=-1;
  const show=()=>{const i=Math.max(0,Math.min(P.length-1,Math.round(s.scrollLeft/(s.clientWidth||1))));if(i===at)return;at=i;root.querySelectorAll('.pg-t button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-current',j===i)});c.children[0].textContent=P[i].c;c.children[1].textContent=`사진 ${P[i].by}, ${P[i].lic}`;c.children[1].href=P[i].src;c.children[2].textContent=`${i+1} / ${P.length}`};
  s.onscroll=show;show();const mv=d=>s.scrollTo({left:((at+d+P.length)%P.length)*s.clientWidth,behavior:calm()?'auto':'smooth'});
  root.querySelectorAll('.pg-t button').forEach(b=>b.onclick=()=>s.scrollTo({left:+b.dataset.th*s.clientWidth,behavior:calm()?'auto':'smooth'}));
  if(P.length>1){root.querySelector('.pg-n.a').onclick=()=>mv(-1);root.querySelector('.pg-n.b').onclick=()=>mv(1)}
  s.onclick=e=>{const b=e.target.closest('[data-ph]');if(b)lightbox(k,+b.dataset.ph)};
  s.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();mv(1)}if(e.key==='ArrowLeft'){e.preventDefault();mv(-1)}}}

function tipsBlock(k){const f=infoOf(k);if(!f.best&&!f.pair)return '';
  const row=(t,b,extra='')=>b||extra?`<div><dt>${t}</dt><dd>${b||''}${extra}</dd></div>`:'';
  return `<section class="tps"><h3>가기 전에</h3>
    ${f.slot?.length?`<div class="slot" role="img" aria-label="가기 좋은 때: ${SLOT.filter(s=>f.slot.includes(s[0])).map(s=>s[1]).join(', ')}">${SLOT.map(([s,n,h,p])=>`<span class="${f.slot.includes(s)?'on':''}">${ic(p,24,2)}<b>${n}</b><small>${h}</small></span>`).join('')}</div>`:''}
    <dl>${row('좋은 때',f.best)}${row('같은 날 묶기',f.pair,f.pk?.length?`<span class="pk-c">${f.pk.filter(p=>PL[p]).slice(0,4).map(p=>`<button data-go="${p}">${stk(PL[p].s)}${PL[p].n}</button>`).join('')}</span>`:'')}${row('준비물',f.prep)}${fewPh(k)?'':row('잘 맞는 여행',f.good)+row('알아 둘 점',f.warn)}</dl></section>`}

function placeSheet(k){
  const x=PL[k],t=S.trip,w=S.wish=S.wish||[],i=t?plannedDay(k):-1,p=MAPD.pos[k],pr=x.buy&&P(x.buy),r=!x.free&&hotelP()&&travel(hotelP(),k),bd=fitDay(k);let day=bd?bd.i:S.day;
  const past=t&&i>=0&&!x.free;
  openSheet(x.n,`<div class="pv ${x.free?'solo':''}">
    ${x.free?'':`<div class="pv-g">${gallery(k)}${facts(k)}</div>`}
    <div class="pv-i">
      ${x.free?`<div class="ps"><span class="ps-i">${stk(x.s)}</span><p>${x.d}</p></div>`:`<p class="pv-d"><span class="cat">${PC[x.c]}</span>${x.d}</p><p class="sm mute">보통 ${dur(x.stay)} 머뭅니다${r?`, 숙소에서 ${r.how} 약 ${dur(r.m)}`:''}</p>`}
      ${past?`<p class="notice pv-n">${i+1}일차에 이미 붙어 있습니다.</p>`:''}
      ${bd?`<p class="bday"><b>${bd.i+1}일차 추천</b>${esc(bd.why)}</p>`:''}
      ${t?`<div class="f pv-f"><span>며칠째에 갈까요</span><div class="seg" id="ps-d">${t.days.map((d,j)=>`<button type="button" data-j="${j}" class="${j===day?'on':''}" aria-pressed="${j===day}">${j+1}일차 <small>${dow(d.date)}</small></button>`).join('')}</div></div>`:''}
      <div class="pv-go"><button class="btn" id="ps-go">${t?'':'여행 날짜부터 정하기'}</button><button class="ib ${w.includes(k)?'on':''}" id="ps-w" aria-pressed="${w.includes(k)}" aria-label="찜">${ic(HEART,22,2.2)}</button>${p?`<a class="ib" target="_blank" rel="noopener" aria-label="구글 지도에서 열기" title="구글 지도에서 열기" href="https://www.google.com/maps/search/?api=1&query=${toLL(p).join(',')}">${ic('<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',22,2.2)}</a>`:''}</div>
      ${pr?`<a class="row pv-b" href="#/p/${pr.id}"><span class="pic">${art(pr.id)}</span><span class="tx"><b>${pr.name}</b><span>${won(pr.from)}부터</span></span>${chev}</a>`:''}
      ${x.free?'':tipsBlock(k)+'<p class="xs mute pv-w">2026년 12월에 찾아본 내용입니다. 여는 시간과 요금은 바뀔 수 있으니 가기 전에 확인하세요.</p>'}
    </div>
    ${x.free?'':'<section class="pv-r" id="rv"></section>'}</div>`,x.free?'':'wide');
  const root=$('#sheet'),label=()=>{if(t)$('#ps-go').textContent=`${day+1}일차에 붙이기`};label();
  if(!x.free){bindGallery(root,k);paintRevs(k)}
  if(t)$('#ps-d').onclick=e=>{const b=e.target.closest('button');if(!b)return;day=+b.dataset.j;$$('#ps-d button').forEach(y=>{y.classList.toggle('on',y===b);y.setAttribute('aria-pressed',y===b)});label()};
  $('#ps-go').onclick=()=>{closeSheet();if(!t)return go('#/trip');
    if(route().name!=='trip'){S.day=day;save();location.hash='#/trip';setTimeout(()=>addPlace(k,day),60)}else{T.fit=1;addPlace(k,day)}};
  $('#ps-w').onclick=()=>{const h=S.wish.includes(k);S.wish=h?S.wish.filter(y=>y!==k):[...S.wish,k];save();$('#ps-w').classList.toggle('on',!h);$('#ps-w').setAttribute('aria-pressed',!h);$$('.stk').forEach(paintStk);toast(h?'찜을 풀었습니다':'찜했습니다')};
  root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>placeSheet(b.dataset.go));
}

/* ───────── 후기 ───────── */
async function paintRevs(k){
  const L=await Talk.revs(k),el=$('#rv');if(!el)return;
  const avg=L.length?L.reduce((a,r)=>a+r.star,0)/L.length:0,cnt=SLOT.map(s=>L.filter(r=>r.slot===s[0]).length),mx=Math.max(...cnt);
  el.innerHTML=`<div class="rv-h"><h3>다녀온 사람 후기</h3><button class="btn s" id="rv-a">후기 쓰기</button></div>
    ${L.length?`<div class="rv-s"><b>${avg.toFixed(1)}</b><span>${stars(avg,18)}<small>후기 ${L.length}개</small></span>${L.length>2&&mx>1&&cnt.filter(c=>c===mx).length===1?`<p>${SLOT[cnt.indexOf(mx)][1]}에 다녀온 사람이 가장 많습니다</p>`:''}</div>
    <ul class="rv-l">${L.map(r=>`<li><div class="rv-t">${stars(r.star)}<b>${esc(r.name)}</b><small>${[r.ym?esc(r.ym.replace(/^(\d+)-0?(\d+)$/,'$1년 $2월')):'',SLOT.find(s=>s[0]===r.slot)?.[1],WHO.find(s=>s[0]===r.who)?.[1]].filter(Boolean).join(', ')}</small></div><p>${esc(r.text)}</p>${r.mine?`<div class="rv-m"><button class="tlink soft" data-ed="${r.id}">고치기</button><button class="tlink soft" data-rm="${r.id}">지우기</button></div>`:''}</li>`).join('')}</ul>`
    :`<p class="rv-0">아직 후기가 없습니다. 다녀오셨다면 언제 가는 게 좋았는지 첫 후기를 남겨 주세요.</p>`}<details class="rv-g"><summary>후기 운영 기준</summary><ul>${REV_RULES.map(x=>`<li>${x}</li>`).join('')}</ul></details><p class="xs mute rv-n">${TALK_NOTE}</p>`;
  $('#rv-a').onclick=()=>revForm(k);
  el.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>revForm(k,L.find(r=>r.id===b.dataset.ed)));
  el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{if(b.dataset.sure){await Talk.dropRev(b.dataset.rm);paintRevs(k);toast('후기를 지웠습니다')}else{b.dataset.sure=1;b.textContent='한 번 더 누르면 지웁니다';b.classList.add('bad')}});
}
function revForm(k,r){
  const el=$('#rv'),o={star:r?.star||0,slot:r?.slot||'',who:r?.who||''},pick=(id,A)=>`<div class="seg sm" id="${id}">${A.map(a=>`<button type="button" data-v="${a[0]}" class="${o[id.slice(3)]===a[0]?'on':''}">${a[1]}</button>`).join('')}</div>`;
  el.innerHTML=`<form class="rv-f" id="rv-f"><h3>${PL[k].n} ${r?'후기 고치기':'후기 쓰기'}</h3>
    <div class="f" id="rf-star"><span>얼마나 좋았나요</span><div class="sta-i" role="radiogroup" aria-label="별점">${[1,2,3,4,5].map(i=>`<button type="button" role="radio" data-n="${i}" aria-label="별 ${i}개"><svg width="38" height="38" viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg></button>`).join('')}</div><em>별을 골라 주세요.</em></div>
    <div class="f"><span>언제 갔나요</span>${pick('rv-slot',SLOT)}</div>
    <div class="f"><span>누구와 갔나요</span>${pick('rv-who',WHO)}</div>
    <div class="f" id="rf-text"><label for="rv-x">어땠나요</label><textarea class="in" id="rv-x" maxlength="500" placeholder="예: 8시쯤 가니 사람이 적었어요. 계단이 많아 운동화가 편했습니다.">${esc(r?.text||'')}</textarea><em id="rv-e">10자 이상 적어 주세요.</em></div>
    <div class="g2"><div class="f" id="rf-name"><label for="rv-nm">별명</label><input class="in" id="rv-nm" maxlength="10" value="${esc(r?.name||S.me.nick||'')}" placeholder="실명 말고 별명" autocomplete="off"><em>두 글자 이상 적어 주세요.</em></div>
    <div class="f" id="rf-ym"><label for="rv-ym">다녀온 달</label><input class="in" type="month" id="rv-ym" max="${today().slice(0,7)}" value="${esc(r?.ym||today().slice(0,7))}" placeholder="예: 2026-12"><em>이번 달까지, 2026-12처럼 적어 주세요.</em></div></div>
    <div class="g2"><button type="button" class="btn w" id="rv-c">그만두기</button><button class="btn">${r?'고친 후기 저장':'후기 올리기'}</button></div></form>`;
  const st=()=>$$('#rv-f .sta-i button').forEach(b=>{b.classList.toggle('on',+b.dataset.n<=o.star);b.setAttribute('aria-checked',+b.dataset.n===o.star)});st();
  $('.sta-i').onclick=e=>{const b=e.target.closest('button');if(b){o.star=+b.dataset.n;st();$('#rf-star').classList.remove('err')}};
  ['slot','who'].forEach(n=>$('#rv-'+n).onclick=e=>{const b=e.target.closest('button');if(!b)return;o[n]=o[n]===b.dataset.v?'':b.dataset.v;$$(`#rv-${n} button`).forEach(y=>y.classList.toggle('on',y.dataset.v===o[n]))});
  $('#rv-c').onclick=()=>paintRevs(k);
  $('#rv-f').onsubmit=async e=>{e.preventDefault();const text=$('#rv-x').value.trim(),name=$('#rv-nm').value.trim(),ym=$('#rv-ym').value.trim(),lk=leaks(text+' '+name);
    $('#rf-star').classList.toggle('err',!o.star);$('#rv-e').textContent=lk?'전화번호, 이메일, 인터넷 주소는 적을 수 없습니다.':'10자 이상 적어 주세요.';$('#rf-text').classList.toggle('err',text.length<10||lk);$('#rf-name').classList.toggle('err',name.length<2);$('#rf-ym').classList.toggle('err',!!ym&&(!/^\d{4}-(0[1-9]|1[0-2])$/.test(ym)||ym>today().slice(0,7)));
    const bad=$('#rv-f .err');if(bad){bad.scrollIntoView({block:'center',behavior:'smooth'});return}
    S.me.nick=name;await Talk.saveRev({...(r?{id:r.id}:{}),k,star:o.star,slot:o.slot,who:o.who,text,name,ym});paintRevs(k);toast(r?'후기를 고쳤습니다':'후기를 올렸습니다')};
  el.scrollIntoView({block:'start',behavior:'smooth'});
}
