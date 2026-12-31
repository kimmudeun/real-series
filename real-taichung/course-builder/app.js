{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const CATS=[["spot","명소"],["food","식당"],["cafe","카페"],["shop","숍"]];
const NAME=Object.fromEntries(CATS),AREA={city:"시내",west:"서쪽",lake:"일월담"},PIN={spot:"#1f5fa8",food:"#c62a1f",cafe:"#8a5312",shop:"#7a357f"};
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 사진이 없는 장소의 그림 */
const bowl='<path d="M30 78H130A50 40 0 0 1 30 78Z" fill="#fff"/><rect x="26" y="73" width="108" height="8" rx="4" fill="#ffc42e"/>';
const cup='<path d="M42 56H108V80A28 28 0 0 1 80 104H70A28 28 0 0 1 42 80Z" fill="#fff"/><path d="M108 64H118A11 11 0 0 1 118 86H106" fill="none" stroke="#fff" stroke-width="7"/><ellipse cx="75" cy="57" rx="33" ry="7" fill="#7b3f16"/><ellipse cx="76" cy="109" rx="46" ry="5" fill="#ffc42e"/>';
const steam='<path d="M62 44q-6-8 0-16t0-14M84 44q-6-8 0-16t0-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
const ART={
 museum:'<path d="M20 52L80 20L140 52Z" fill="#ffc42e"/><path d="M28 56H132V64H28ZM34 68H46V98H34ZM60 68H72V98H60ZM88 68H100V98H88ZM114 68H126V98H114ZM22 101H138V110H22Z" fill="#fff"/>',
 dino:'<path d="M18 92Q46 92 58 72Q66 48 90 50Q98 50 102 34Q106 18 126 20Q144 22 142 34L122 38Q118 62 110 74L112 106H100L96 84H78L74 106H62L60 88Q42 102 18 92Z" fill="#fff"/><circle cx="124" cy="28" r="3" fill="#1d1412"/><path d="M60 68L64 54L72 58L78 44L86 51" fill="#ffc42e"/>',
 book:'<path d="M80 34Q56 20 24 30V96Q56 86 80 100Q104 86 136 96V30Q104 20 80 34Z" fill="#fff"/><path d="M80 34V100M34 44H68V62H34ZM34 70H48V84H34ZM56 70H68V88H56ZM92 44H104V64H92ZM112 40H126V64H112ZM92 72H126V86L92 88Z" fill="#ffc42e" stroke="#1d1412" stroke-width="2.5"/>',
 rainbow:'<g fill="none" stroke-width="10"><path d="M26 98A54 54 0 0 1 134 98" stroke="#ff5a3c"/><path d="M36 98A44 44 0 0 1 124 98" stroke="#ffc42e"/><path d="M46 98A34 34 0 0 1 114 98" stroke="#7ed08a"/><path d="M56 98A24 24 0 0 1 104 98" stroke="#8fc1ff"/></g><path d="M12 98H148V106H12Z" fill="#fff"/>',
 temple:'<path d="M14 58Q36 56 48 38H112Q124 56 146 58Q136 68 118 66H42Q24 68 14 58Z" fill="#ffc42e"/><path d="M56 36Q66 32 70 20H90Q94 32 104 36Z" fill="#ffc42e"/><path d="M34 68H126V100H34Z" fill="#ff7a5c"/><path d="M42 68H50V100H42ZM110 68H118V100H110ZM68 76H92V100H68ZM24 101H136V109H24Z" fill="#fff"/>',
 bowl:bowl+'<circle cx="62" cy="64" r="16" fill="#f3d3b0"/><circle cx="96" cy="62" r="18" fill="#f3d3b0"/><path d="M50 58Q80 44 112 56Q100 70 80 62Q64 72 50 58Z" fill="#e3522a"/>',
 hotpot:steam+'<path d="M28 58H132V78A26 26 0 0 1 106 104H54A26 26 0 0 1 28 78Z" fill="#fff"/><path d="M28 58A52 12 0 0 1 80 46V70A52 12 0 0 1 28 58Z" fill="#ff5a3c"/><path d="M132 58A52 12 0 0 0 80 46V70A52 12 0 0 0 132 58Z" fill="#ffe3a0"/><path d="M14 64H28V74H14ZM132 64H146V74H132Z" fill="#ffc42e"/>',
 icecream:'<path d="M56 62H104L80 114Z" fill="#ffc42e"/><path d="M64 64L88 98M96 64L72 98" stroke="#b9780a" stroke-width="2.5"/><circle cx="64" cy="50" r="18" fill="#f8b7c0"/><circle cx="96" cy="50" r="18" fill="#7b3f16"/><circle cx="80" cy="32" r="18" fill="#fff"/>',
 coffee:steam+cup,
 tea:steam+cup.replace("#7b3f16","#d2451e"),
 teapot:'<path d="M46 62Q22 54 20 42L30 38Q36 52 52 52Z" fill="#fff"/><ellipse cx="80" cy="72" rx="42" ry="32" fill="#fff"/><path d="M118 56Q146 54 140 76Q136 92 114 88" fill="none" stroke="#fff" stroke-width="8"/><path d="M54 48Q80 34 106 48Z" fill="#ffc42e"/><circle cx="80" cy="34" r="6" fill="#ffc42e"/><rect x="54" y="102" width="52" height="7" rx="3" fill="#ffc42e"/>',
 ice:'<path d="M34 72Q42 26 80 22Q118 26 126 72Z" fill="#dff1ff"/><path d="M50 52Q60 28 80 24Q100 28 110 52Q96 62 88 48Q78 66 68 48Q60 62 50 52Z" fill="#8c2f39"/>'+bowl,
 milk:'<path d="M66 18H94V34L106 52V108H54V52L66 34Z" fill="#fff"/><rect x="63" y="12" width="34" height="10" rx="3" fill="#ffc42e"/><path d="M54 66H106V92H54Z" fill="#8fc1ff"/><path d="M80 70Q72 80 80 88Q88 80 80 70Z" fill="#fff"/>',
 house:'<path d="M16 58L48 32L80 58ZM80 58L112 32L144 58Z" fill="#ffc42e"/><path d="M22 60H138V106H22Z" fill="#fff"/><path d="M34 70H56V84H34ZM104 70H126V84H104Z" fill="#8fc1ff"/><path d="M68 72H92V106H68Z" fill="#7a357f"/><path d="M28 94Q40 84 50 94Q58 86 62 106H24Z" fill="#4b9b57"/>',
 bag:'<path d="M38 46H122L128 110H32Z" fill="#fff"/><path d="M60 58V38A20 20 0 0 1 100 38V58" fill="none" stroke="#ffc42e" stroke-width="7" stroke-linecap="round"/><path d="M80 98Q56 86 62 72Q80 74 80 98Q82 70 100 70Q104 88 80 98Z" fill="#4b9b57"/>',
 pineapple:'<path d="M80 44Q60 34 58 14Q72 20 76 30Q76 16 84 8Q90 18 86 30Q94 18 106 16Q102 34 80 44Z" fill="#7ed08a"/><ellipse cx="80" cy="76" rx="28" ry="34" fill="#ffc42e"/><path d="M58 58L98 100M54 74L82 106M72 46L106 82M102 58L62 100M106 74L78 106M88 46L54 82" stroke="#b9780a" stroke-width="2.5"/>',
 lemon:'<path d="M18 68Q28 62 34 50Q56 24 92 34Q118 40 126 60Q132 68 142 70Q134 80 126 82Q112 106 76 102Q42 98 34 80Q28 72 18 68Z" fill="#ffd84d"/><path d="M50 58Q62 42 84 44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M92 34Q98 14 122 14Q120 34 92 34Z" fill="#7ed08a"/>',
 cookie:'<ellipse cx="80" cy="86" rx="50" ry="20" fill="#b9780a"/><ellipse cx="80" cy="76" rx="50" ry="22" fill="#f0b968"/><ellipse cx="80" cy="62" rx="42" ry="18" fill="#ffd998"/><g fill="#fff"><ellipse cx="62" cy="60" rx="7" ry="4"/><ellipse cx="82" cy="54" rx="7" ry="4"/><ellipse cx="98" cy="62" rx="7" ry="4"/><ellipse cx="78" cy="68" rx="7" ry="4"/></g>'};
const pic=p=>p.img?`<img class="pic" src="images/${p.img}.jpg" alt="" loading="lazy" decoding="async" width="640" height="480">`:`<svg class="pic" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="120" fill="${PIN[p.cat]}"/>${ART[p.art]}</svg>`;

/* 상태: 고른 장소, 여행 일수, 코스 */
const KEY="taichung-course-v1";
const fresh=()=>({picks:[],n:3,days:null,ct:0,trip:newTrip()});
let S=fresh(),cat="spot",day=0,past=null;
const ok=a=>Array.isArray(a)?[...new Set(a.filter(i=>Object.hasOwn(BY,i)))]:[];
/* 저장값과 공유 링크를 검사해 쓸 수 있는 상태로 바꾼다 */
function clean(o){
 const s=fresh();if(!o||typeof o!=="object")return s;
 s.trip=cleanTrip(o.trip);s.ct=num(o.ct,0,9e15,0);
 s.n=Math.min(4,Math.max(1,o.n|0||3));s.picks=ok(o.picks);
 if(Array.isArray(o.days)&&o.days.length){
  const seen=new Set();
  s.days=o.days.slice(0,4).map(d=>({ids:ok(d&&d.ids).filter(i=>!seen.has(i)&&seen.add(i)),start:Math.min(840,Math.max(420,d&&d.start|0||600))}));
  s.n=s.days.length;seen.forEach(i=>s.picks.includes(i)||s.picks.push(i));
  if(!seen.size)s.days=null;
 }
 return s;
}
try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let tt=0;
function toast(msg,undo){$("toast").hidden=false;$("toast").firstElementChild.textContent=msg;$("undo").hidden=!undo;clearTimeout(tt);tt=setTimeout(()=>$("toast").hidden=true,undo?7000:3000)}
/* 코스를 바꾸는 일은 모두 여기를 거쳐 되돌릴 수 있게 한다 */
function change(msg,fn,money){past=JSON.stringify(S);fn();if(!money)S.ct=Date.now();save();draw();if(msg)toast(msg,true)}
$("undo").onclick=()=>{if(!past)return;S=JSON.parse(past);past=null;save();$("toast").hidden=true;draw()};

/* 고르기 */
const mark=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on?"M5 12.5L10 17.5L19 7":"M12 5V19M5 12H19"}"/></svg>`;
function drawCards(){
 $("cards").innerHTML=PLACES.filter(p=>p.cat===cat).map(p=>{const on=S.picks.includes(p.id);
  return `<button type="button" class="pc" data-id="${p.id}" aria-pressed="${on}">${pic(p)}<span class="tick">${mark(on)}</span><span class="tx"><b>${esc(p.n)}</b><small lang="zh-Hant">${esc(p.zh)}</small><span class="ds">${esc(p.d)}</span>${p.price?`<span class="pr">${esc(p.price)}</span>`:""}<small>${AREA[p.area]} · 약 ${p.stay}분${p.tip?" · "+esc(p.tip):""}</small></span></button>`}).join("");
}
function drawCount(){
 const c=k=>S.picks.filter(i=>BY[i].cat===k).length;
 $("tabs").innerHTML=CATS.map(([k,n])=>`<button type="button" role="tab" data-cat="${k}" aria-selected="${k===cat}" tabindex="${k===cat?0:-1}">${n}${c(k)?`<i>${c(k)}</i>`:""}</button>`).join("");
 $("cnt").textContent=S.picks.length?`${S.picks.length}곳 골랐어요`:"마음에 드는 곳을 눌러 보세요";
 const stay=S.picks.reduce((x,i)=>x+BY[i].stay,0)/60;
 $("cntBy").textContent=S.picks.length?(stay/S.n>8?"하루에 다니기엔 많아요. 기간을 늘려 보세요":`하루 평균 ${Math.round(S.picks.length/S.n*10)/10}곳`):"";
 $("make").disabled=!S.picks.length;$("make").textContent=S.days?"내 코스에 반영하기":"코스 만들기";$("days").value=S.n;
}
$("cards").onclick=e=>{const b=e.target.closest(".pc");if(!b)return;
 const id=b.dataset.id,on=!S.picks.includes(id);
 S.picks=on?[...S.picks,id]:S.picks.filter(i=>i!==id);S.ct=Date.now();save();
 b.setAttribute("aria-pressed",on);b.querySelector(".tick").innerHTML=mark(on);drawCount()};
$("days").onchange=e=>{S.n=+e.target.value;S.ct=Date.now();save();drawCount()};
$("make").onclick=()=>{
 change("",()=>{
  const had=S.days;
  if(!had||had.length!==S.n){S.days=build(S.picks,S.n);day=0;return}
  had.forEach(d=>d.ids=d.ids.filter(i=>S.picks.includes(i)));
  const inn=had.flatMap(d=>d.ids);
  S.picks.filter(i=>!inn.includes(i)).forEach(i=>insert(had,i));
 });
 location.hash="course"};
/* 탭: 누르기와 좌우 화살표 */
function tabs(el,go){
 el.onclick=e=>{const b=e.target.closest("[role=tab]");if(b)go([...el.children].indexOf(b))};
 el.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const a=[...el.children],i=(a.findIndex(b=>b.tabIndex===0)+k+a.length)%a.length;go(i);el.children[i].focus()}}
const toTop=v=>{const y=v.querySelector(".tabs").getBoundingClientRect().top+scrollY,h=v.querySelector(".top").offsetHeight;if(y>h||scrollY>h)scrollTo(0,h)};
tabs($("tabs"),i=>{cat=CATS[i][0];drawCount();drawCards();toTop($("pick"))});
tabs($("dtabs"),i=>{day=i;drawCourse();toTop($("course"))});

/* 내 코스 */
const LEN=["당일치기","1박 2일","2박 3일","3박 4일"];
const q=p=>(p.area==="lake"?"日月潭 ":"台中 ")+p.zh.replace(/^(日月潭|台中) /,"");
const gmap=p=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q(p));
const gdir=ids=>{const a=ids.map(i=>q(BY[i]));return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a[0])+"&destination="+encodeURIComponent(a.at(-1))+(a.length>2?"&waypoints="+encodeURIComponent(a.slice(1,-1).slice(0,9).join("|")):"")};
const dur=m=>m<60?m+"분":Math.floor(m/60)+"시간"+(m%60?" "+m%60+"분":"");
const arrow=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?"M12 20V5M5 12L12 5L19 12":"M12 4V19M5 12L12 19L19 12"}"/></svg>`;
function drawCourse(){
 if(!S.days)return;
 day=Math.min(day,S.days.length-1);
 $("ctitle").textContent=`내 타이중 ${LEN[S.days.length-1]} 코스`;
 $("dtabs").innerHTML=S.days.map((d,i)=>`<button type="button" role="tab" aria-selected="${i===day}" tabindex="${i===day?0:-1}">Day ${i+1}${d.ids.length?`<i>${d.ids.length}</i>`:""}</button>`).join("");
 const D=S.days[day],s=schedule(D.ids,D.start),n=D.ids.length;
 const areas=new Set(D.ids.map(i=>BY[i].area==="lake"));
 $("plan").innerHTML=!n?`<div class="empty"><p>아직 비어 있는 날이에요.</p><a href="#pick">장소 고르러 가기</a></div>`:
 `<div class="dh"><h2>Day ${day+1}</h2><label>출발<select id="from">${Array.from({length:15},(_,i)=>420+i*30).map(m=>`<option value="${m}"${m===D.start?" selected":""}>${clock(m)}</option>`).join("")}</select></label><p>${n}곳 · ${clock(s.end)}쯤 마무리</p></div>
 ${areas.size>1?`<p class="note">일월담은 시내에서 편도 2시간쯤 걸려요. 다른 날로 나누면 훨씬 여유로워요.</p>`:""}${s.end>1350?`<p class="note">밤늦게 끝나는 일정이에요. 몇 곳을 빼거나 다른 날로 옮겨 보세요.</p>`:""}
 <ol class="tl">${s.rows.map((r,i)=>{const p=r.p;return `${r.move?`<li class="mv">${i?"":"타이중역에서 "}${r.move.how} 약 ${dur(r.move.min)}${r.wait>=20?` · 여유 시간 ${dur(r.wait)}`:""}</li>`:r.wait>=20?`<li class="mv">여유 시간 ${dur(r.wait)}</li>`:i?`<li class="mv"></li>`:""}
 <li class="st" data-i="${i}" style="--c:var(--${p.cat})"><div class="no"><i>${i+1}</i>${clock(r.at)}</div><div><h3>${esc(p.n)}<small lang="zh-Hant">${esc(p.zh)}</small></h3><p>${NAME[p.cat]} · 약 ${dur(p.stay)}${p.price?" · "+esc(p.price):""}</p>${p.tip?`<p>${esc(p.tip)}</p>`:""}${r.late?`<p class="late">추천 시간(${p.best.join("~")})을 벗어나요</p>`:""}</div>${pic(p)}
 <div class="tools"><button type="button" data-a="up" aria-label="${esc(p.n)} 앞으로"${i?"":" disabled"}>${arrow(-1)}</button><button type="button" data-a="down" aria-label="${esc(p.n)} 뒤로"${i<n-1?"":" disabled"}>${arrow(1)}</button>${S.days.length>1?`<select data-a="day" aria-label="${esc(p.n)} 날짜 옮기기">${S.days.map((_,k)=>`<option value="${k}"${k===day?" selected":""}>Day ${k+1}</option>`).join("")}</select>`:""}<button type="button" data-a="del" aria-label="${esc(p.n)} 빼기">빼기</button><a href="${gmap(p)}" target="_blank" rel="noopener">지도</a></div></li>`}).join("")}${s.back?`<li class="mv">타이중역으로 ${s.back.how} 약 ${dur(s.back.min)}</li>`:""}</ol>
 ${n>1?`<a class="route" href="${gdir(D.ids)}" target="_blank" rel="noopener">구글 지도에서 Day ${day+1} 길찾기</a>`:""}`;
 drawMap();
}
$("plan").onclick=e=>{const b=e.target.closest("button[data-a]");if(!b)return;
 const i=+b.closest(".st").dataset.i,a=b.dataset.a,ids=S.days[day].ids,p=BY[ids[i]];
 if(a==="del")return change(`${p.n}: 코스에서 뺐어요`,()=>{ids.splice(i,1);S.picks=S.picks.filter(x=>x!==p.id)});
 const j=i+(a==="up"?-1:1);
 change("",()=>{[ids[i],ids[j]]=[ids[j],ids[i]]});
 const row=$("plan").querySelector(`[data-i="${j}"]`),t=row.querySelector(`[data-a=${a}]`);(t.disabled?row.querySelector("[data-a]:not(:disabled)"):t).focus()};
$("plan").onchange=e=>{
 if(e.target.id==="from"){const v=+e.target.value;change("",()=>S.days[day].start=v);$("from").focus();return}
 if(e.target.dataset.a!=="day")return;
 const i=+e.target.closest(".st").dataset.i,k=+e.target.value,id=S.days[day].ids[i];
 change(`${BY[id].n}: Day ${k+1}로 옮겼어요`,()=>{S.days[day].ids.splice(i,1);const one=[S.days[k]];insert(one,id);S.days[k]=one[0]})};
$("auto").onclick=()=>change("동선을 다시 정리했어요",()=>{S.days=build(S.picks,S.days.length);day=0});
$("reset").onclick=()=>{change("고른 장소를 모두 비웠어요",()=>{S={...fresh(),trip:S.trip};day=0});location.hash="pick"};

/* 내보내기 */
const copy=async(t,msg)=>{try{await navigator.clipboard.writeText(t);toast(msg)}catch(e){toast("복사하지 못했어요. 브라우저의 복사 권한을 확인해 주세요")}};
$("copy").onclick=()=>copy($("ctitle").textContent+"\n\n"+S.days.map((d,i)=>`Day ${i+1}\n`+(schedule(d.ids,d.start).rows.map(r=>`${clock(r.at)} ${r.p.n} (${r.p.zh})`).join("\n")||"자유 일정")).join("\n\n"),"일정을 복사했어요");
/* 함께 쓰기: 링크의 # 뒤에 여행 전체를 담는다. # 뒤는 서버로 전송되지 않는다. */
const canShare=self===top;
document.querySelectorAll(".share").forEach(b=>{b.hidden=!canShare;b.onclick=()=>copy(location.origin+location.pathname+"#t="+pack({n:S.n,picks:S.picks,days:S.days,ct:S.ct,trip:S.trip}),"링크를 복사했어요. 친구에게 붙여 넣어 보내세요")});
const busy=()=>S.picks.length||S.trip.m.length||S.trip.e.length;
const goto=v=>{try{history.replaceState(null,"",location.pathname+"#"+v)}catch(e){location.hash=v}route()};
const landing=()=>S.days?"course":S.trip.m.length?"money":S.picks.length?"pick":"start";
function receive(s){
 const take=()=>{past=null;S=s;day=0;save();goto(landing());toast("친구가 보낸 여행을 열었어요")};
 if(s.trip.id===S.trip.id){
  past=JSON.stringify(S);const trip=mergeTrip(S.trip,s.trip);S=s.ct>S.ct?{...s,trip}:{...S,trip};save();goto(landing());toast("친구가 고친 내용을 합쳤어요",true)
 }else if(!busy())take();
 else{goto(landing());$("takeit").onclick=()=>{$("ask").close();take()};$("keepit").onclick=()=>$("ask").close();$("ask").showModal()}
}
function incoming(){
 if(location.hash.startsWith("#t=")){const o=unpack(location.hash.slice(3)),s=clean(o);if(o&&o.trip&&(s.picks.length||s.trip.m.length))receive(s);else{goto(landing());toast("링크가 잘려서 열 수 없어요. 전체 주소를 다시 받아 주세요")}return true}
 /* 예전 방식 링크: ?c=600.park.market2_510.xuanguang */
 const c=new URLSearchParams(location.search).get("c");if(!c)return false;
 const s=clean({days:c.split("_").map(d=>{const[t,...ids]=d.split(".");return{start:+t,ids}})});
 if(s.days)receive(s);else goto(landing());return true;
}

/* 예산·정산 */
const nt=v=>"NT$"+Math.round(v).toLocaleString("ko-KR"),won=v=>Math.round(v*S.trip.r).toLocaleString("ko-KR")+"원";
const both=v=>`${nt(v)} <small>약 ${won(v)}</small>`;
/* 쓰던 지출 양식: 새로 고쳐도 남도록 이 탭에 보관 */
let F={t:"",a:"",k:"T",c:0,by:"",w:null,edit:""};
try{const f=JSON.parse(sessionStorage.getItem(KEY+"-form"));if(f&&typeof f==="object")F={...F,...f}}catch(e){}
const keepF=()=>{try{sessionStorage.setItem(KEY+"-form",JSON.stringify(F))}catch(e){}};
const people=()=>S.trip.m.filter(p=>!p.x),spent=()=>S.trip.e.filter(e=>!e.x);
$("ec").innerHTML=KINDS.map((k,i)=>`<option value="${i}">${k}</option>`).join("");
function drawMoney(){
 const T=S.trip,P=people(),E=spent(),name=i=>(T.m.find(p=>p.i===i)||{}).n||"";
 $("ppl").innerHTML=P.map(p=>`<li>${esc(p.n)}<button type="button" data-p="${p.i}" aria-label="${esc(p.n)} 빼기">×</button></li>`).join("");
 if(document.activeElement!==$("bud"))$("bud").value=T.b||"";
 if(document.activeElement!==$("rate"))$("rate").value=T.r;
 const sum=E.reduce((x,e)=>x+twd(T,e),0),cap=T.b*P.length,left=cap-sum;
 const ps=S.picks.map(i=>BY[i]).filter(priceOf),guess=ps.reduce((x,p)=>x+priceOf(p),0);
 $("budget").innerHTML=(cap?`<div class="meter${left<0?" over":""}"><i style="width:${Math.min(100,sum/cap*100)}%"></i></div>
 <dl><dt>전체 예산 (${P.length}명)</dt><dd>${both(cap)}</dd><dt>지금까지 쓴 돈</dt><dd>${both(sum)}</dd><dt>${left<0?"예산을 넘은 돈":"남은 돈"}</dt><dd class="${left<0?"late":""}">${both(Math.abs(left))}</dd></dl>`:sum?`<dl><dt>지금까지 쓴 돈</dt><dd>${both(sum)}</dd></dl>`:"")
 +(guess?`<p class="fine">고른 곳 가운데 가격이 적힌 ${ps.length}곳을 한 번씩 들르면 1인 약 ${nt(guess)}(${won(guess)})이에요. 숙박과 교통비는 들어 있지 않아요.</p>`:"");
 /* 지출 양식 */
 $("need").hidden=!!P.length;$("exp").hidden=!P.length;
 const old=F.edit&&E.find(e=>e.i===F.edit);if(!old)F.edit="";
 if(!P.some(p=>p.i===F.by))F.by=P.length?P[0].i:"";
 const W=F.w?F.w.filter(i=>P.some(p=>p.i===i)):P.map(p=>p.i);
 $("ftitle").textContent=F.edit?"지출 고치기":"지출 적기";$("esave").textContent=F.edit?"고친 내용 저장":"지출 추가";$("ecancel").hidden=!F.edit;
 $("eb").innerHTML=P.map(p=>`<option value="${p.i}">${esc(p.n)}</option>`).join("");
 $("ew").innerHTML=P.map(p=>`<label><input type="checkbox" id="w-${p.i}" value="${p.i}"${W.includes(p.i)?" checked":""}>${esc(p.n)}</label>`).join("");
 $("et").value=F.t;$("ea").value=F.a;$("ek").value=F.k;$("ec").value=F.c;$("eb").value=F.by;
 $("el").innerHTML=E.length?[...E].reverse().map(e=>`<li><div><b>${esc(e.t||KINDS[e.c])}</b><small>${KINDS[e.c]} · ${esc(name(e.by))} 결제 · ${e.w.length===P.length?"모두":e.w.map(i=>esc(name(i))).join(", ")} 나눔</small></div><strong>${e.k==="W"?e.a.toLocaleString("ko-KR")+"원":nt(e.a)}</strong><span><button type="button" data-e="${e.i}">고치기</button><button type="button" data-x="${e.i}">지우기</button></span></li>`).join(""):`<li class="none">아직 적은 지출이 없어요.</li>`;
 /* 정산 */
 const G=settle(T);
 $("result").innerHTML=E.length&&P.length>1?`<h2>정산</h2>${G.length?`<ul class="pay">${G.map(g=>`<li><span><b>${esc(g.from)}</b> → <b>${esc(g.to)}</b></span><strong>${both(g.v)}</strong></li>`).join("")}</ul>`:"<p>서로 주고받을 돈이 없어요.</p>"}
 <ul class="bal">${balance(T).map(r=>`<li><b>${esc(r.n)}</b><span>낸 돈 ${nt(r.paid)}</span><span>쓴 돈 ${nt(r.used)}</span></li>`).join("")}</ul><button type="button" id="copyM" class="plain">정산 내용 복사</button>`:"";
}
$("addP").onsubmit=e=>{e.preventDefault();const n=$("pname").value.trim();if(!n)return;
 if(people().some(p=>p.n===n))return toast("이미 있는 이름이에요");
 if(S.trip.m.length>=30)return toast("30명까지 넣을 수 있어요");
 change("",()=>S.trip.m.push({i:uid(),n,x:0}),1);$("pname").value="";$("pname").focus()};
$("ppl").onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;const id=b.dataset.p,p=S.trip.m.find(m=>m.i===id);
 if(spent().some(x=>x.by===id||x.w.includes(id)))return toast(`${p.n}: 지출에 들어 있어서 뺄 수 없어요`);
 change(`${p.n}: 일행에서 뺐어요`,()=>p.x=1,1)};
$("bud").onchange=e=>{const v=num(e.target.value,0,1e7,0);change("",()=>{S.trip.b=v;S.trip.bu=Date.now()},1)};
$("rate").onchange=e=>{const v=num(e.target.value,1,1000,S.trip.r);change("",()=>{S.trip.r=v;S.trip.bu=Date.now()},1);e.target.value=v};
$("exp").oninput=()=>{const w=[...$("ew").querySelectorAll(":checked")].map(x=>x.value);
 F={t:$("et").value,a:$("ea").value,k:$("ek").value,c:+$("ec").value,by:$("eb").value,w:w.length===people().length?null:w,edit:F.edit};keepF()};
const emptyF=()=>{F={...F,t:"",a:"",w:null,edit:""};keepF()};
$("exp").onsubmit=e=>{e.preventDefault();$("exp").oninput();
 const w=F.w||people().map(p=>p.i),a=num(F.a,.01,1e9,0);
 if(!a)return toast("금액을 확인해 주세요");if(!w.length)return toast("나눌 사람을 한 명 이상 골라 주세요");
 if(S.trip.e.length>=500&&!F.edit)return toast("지출은 500개까지 적을 수 있어요");
 const x={i:F.edit||uid(),t:F.t.trim(),a,k:F.k,c:F.c,by:F.by,w,u:Date.now(),x:0},ed=F.edit;emptyF();
 change(ed?"지출을 고쳤어요":"지출을 추가했어요",()=>{const k=S.trip.e.findIndex(v=>v.i===x.i);k<0?S.trip.e.push(x):S.trip.e[k]=x},1)};
$("ecancel").onclick=()=>{emptyF();drawMoney()};
$("el").onclick=e=>{const b=e.target.closest("button");if(!b)return;const x=S.trip.e.find(v=>v.i===(b.dataset.e||b.dataset.x));
 if(b.dataset.x)return change("지출을 지웠어요",()=>{x.x=1;x.u=Date.now()},1);
 F={t:x.t,a:x.a,k:x.k,c:x.c,by:x.by,w:x.w,edit:x.i};keepF();drawMoney();$("ftitle").scrollIntoView({block:"center"});$("et").focus({preventScroll:true})};
$("clearM").onclick=()=>{if(!spent().length)return toast("지울 지출이 없어요");change("지출을 모두 지웠어요",()=>S.trip.e.forEach(x=>{if(!x.x){x.x=1;x.u=Date.now()}}),1)};
$("result").onclick=e=>{if(e.target.id!=="copyM")return;const T=S.trip,G=settle(T);
 copy(`타이중 여행 정산\n총 지출 ${nt(spent().reduce((x,v)=>x+twd(T,v),0))} (NT$1 = ${T.r}원)\n\n`+(G.map(g=>`${g.from} → ${g.to}: ${nt(g.v)} (약 ${won(g.v)})`).join("\n")||"주고받을 돈이 없어요"),"정산 내용을 복사했어요")};

/* 지도 */
let map=null,layer=null;
function drawMap(){
 if(!window.L){$("map").hidden=true;$("mnote").hidden=false;$("mnote").textContent="지도를 불러오지 못했어요. 장소마다 있는 지도 버튼을 이용하세요.";return}
 const ps=S.days[day].ids.map(i=>BY[i]);
 if(!map){map=L.map("map",{scrollWheelZoom:false}).setView([24.147,120.665],12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 기여자'}).addTo(map).on("tileerror",()=>$("mnote").hidden=false).on("tileload",()=>$("mnote").hidden=true);
  layer=L.layerGroup().addTo(map);const mo=new ResizeObserver(()=>map.invalidateSize());mo.observe($("map"))}
 layer.clearLayers();map.invalidateSize();if(!ps.length)return;
 L.polyline(ps.map(p=>p.at),{color:"#c62a1f",weight:4,opacity:.75,dashArray:"7 8"}).addTo(layer);
 ps.forEach((p,i)=>L.marker(p.at,{title:p.n,icon:L.divIcon({className:"pin",iconSize:[30,30],html:`<span style="background:${PIN[p.cat]}">${i+1}</span>`})}).addTo(layer).on("click",()=>$("plan").querySelector(`[data-i="${i}"]`).scrollIntoView({block:"center",behavior:calm?"auto":"smooth"})));
 map.fitBounds(L.latLngBounds(ps.map(p=>p.at)),{padding:[34,34],maxZoom:16,animate:false});
}

/* 화면 전환 */
let view="";
function draw(){if(view==="course"){if(S.days)drawCourse();else location.hash="pick"}if(view==="money")drawMoney();if(view==="pick"){drawCount();drawCards()}$("resume").hidden=!S.days}
function route(){
 if(location.hash.startsWith("#t="))return incoming();
 let v=location.hash.slice(1);if(!["pick","course","money"].includes(v)||(v==="course"&&!S.days))v=v==="course"?"pick":"start";
 const moved=view&&view!==v;view=v;
 for(const k of["start","pick","course","money"])$(k).hidden=k!==v;
 draw();if(moved){scrollTo(0,0);$(v).querySelector("h1").focus({preventScroll:true})}
}
addEventListener("hashchange",route);

$("credit").innerHTML=Object.entries(PHOTOS).filter(([k])=>PLACES.some(p=>p.img===k)).map(([k,c])=>`<li>${esc(PLACES.find(p=>p.img===k).n)}${c[4]?" (음식 예시 사진)":""}: ${esc(c[0])}, <a href="${c[2].startsWith("..")?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/"+c[2]+"/"}" target="_blank" rel="noopener">${esc(c[1])}</a>, <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c[3])}" target="_blank" rel="noopener">위키미디어 공용</a> (크기와 비율 조정)</li>`).join("");

/* 시작 화면 그림 */
const lan=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="42" cy="26" fill="url(#gl)"/><path d="M0-14V0" stroke="#2b0a07" stroke-width="2"/><ellipse cy="26" rx="23" ry="21" fill="url(#la)"/><path d="M-8 6Q-15 26-8 46M8 6Q15 26 8 46M0 5V47" stroke="#8f1a14" stroke-width="1.5" fill="none" opacity=".6"/><path d="M-10 0H10V6H-10ZM-10 45H10V51H-10ZM-4 51H-2V66H-4ZM-1 51H1V69H-1ZM2 51H4V66H2Z" fill="#ffc42e"/></g>`;
const stall=(x,c)=>`<g transform="translate(${x} 176)"><path d="M4 14H72V54H4Z" fill="#4a0d08"/><path d="M8 18H68V38H8Z" fill="#ffc42e" opacity=".85"/><path d="M0 0H76L80 16H-4Z" fill="${c}"/><path d="M12 0H25L25 16H9ZM38 0H51L54 16H38ZM64 0H76L80 16H67Z" fill="#fff"/><path d="M2 38H74V54H2Z" fill="#8f1a14"/></g>`;
const roof=(x,y,w)=>`<path d="M${x-w} ${y}Q${x-w*.45} ${y-4} ${x} ${y-w*.7}Q${x+w*.45} ${y-4} ${x+w} ${y}Q${x} ${y-7} ${x-w} ${y}Z" fill="#ffc42e"/>`;
$("scene").innerHTML=`<defs><radialGradient id="gl"><stop stop-color="#ffc42e" stop-opacity=".6"/><stop offset="1" stop-color="#ffc42e" stop-opacity="0"/></radialGradient><linearGradient id="la"><stop stop-color="#ff6a45"/><stop offset=".55" stop-color="#e3321f"/><stop offset="1" stop-color="#a5180f"/></linearGradient><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#a81f16"/><stop offset="1" stop-color="#ee6a35"/></linearGradient></defs>
<rect x="-400" width="1200" height="230" fill="url(#sk)"/><circle cx="200" cy="128" r="54" fill="#ffd98a" opacity=".55"/>
<path d="M-400 178V140H-330V124H-260V146H-190V118H-140V138H-70V126H-20V150H30V132H70V156H110V142H140V168H262V140H300V156H336V126H380V146H430V120H490V142H560V126H630V150H700V134H800V230H-400Z" fill="#b9331f"/>
<path d="M-400 190Q-100 168 200 178T800 186V230H-400Z" fill="#96211a"/>
<g><path d="M158 150H242V180H158Z" fill="#5c0f0b"/><path d="M162 150H167V180H162ZM184 150H189V180H184ZM211 150H216V180H211ZM233 150H238V180H233Z" fill="#fff"/><path d="M160 170H240V173H160Z" fill="#fff"/>${roof(180,152,30)}${roof(220,152,30)}<path d="M178 135H182V124H178ZM218 135H222V124H218Z" fill="#ffc42e"/><path d="M148 180H252V188H148Z" fill="#f3dfd6"/></g>
${[-380,-290,-200,-110,-14,74,250,338,426,514,602,690].map((x,i)=>stall(x,["#e3321f","#1f5fa8","#d9772b"][i%3])).join("")}
<rect x="-400" y="228" width="1200" height="4" fill="#7a150f"/>
<path d="M-400 30Q-200 72 0 30T400 30T800 30" fill="none" stroke="#2b0a07" stroke-width="2"/>
${[[-340,58,.8],[-250,62,1],[-160,62,.8],[-60,56,1],[34,54,.9],[108,30,.75],[200,42,1.05],[292,30,.75],[366,54,.9],[460,40,1],[560,30,.8],[650,34,1],[740,42,.8]].map(a=>lan(...a)).join("")}`;
if(!incoming())route();
}
