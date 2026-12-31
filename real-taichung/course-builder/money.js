/* 예산·정산과 함께 쓰기(링크로 합치기). 화면과 무관한 함수만 모았습니다.
   여행 T = {id, m:[사람 {i,n,x}], e:[지출 {i,t,a,k,c,by,w,u,x}], b 1인 예산(NT$), r 환율(원/NT$), bu 예산을 고친 시각}
   지출: t 내용, a 금액, k 통화(T·W), c 분류, by 낸 사람, w 나눌 사람들, u 고친 시각, x 지움 */
const KINDS=["식비","교통","숙소","입장료","쇼핑","기타"];
const uid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const newTrip=()=>({id:uid(),m:[],e:[],b:0,r:45,bu:0});
const num=(v,lo,hi,or)=>Number.isFinite(+v)&&+v>=lo&&+v<=hi?+v:or;
const isId=v=>typeof v==="string"&&/^[a-z0-9]{4,12}$/.test(v);
/* 저장값과 링크에서 온 값을 검사한다 */
function cleanTrip(o){
 const t=newTrip();if(!o||typeof o!=="object")return t;
 if(isId(o.id))t.id=o.id;
 t.b=num(o.b,0,1e7,0);t.r=num(o.r,1,1000,45);t.bu=num(o.bu,0,9e15,0);
 const M=new Set(),E=new Set();
 for(const p of Array.isArray(o.m)?o.m.slice(0,30):[])if(p&&isId(p.i)&&!M.has(p.i)&&typeof p.n==="string"&&p.n.trim()){M.add(p.i);t.m.push({i:p.i,n:p.n.trim().slice(0,12),x:p.x?1:0})}
 for(const e of Array.isArray(o.e)?o.e.slice(0,500):[]){
  if(!e||!isId(e.i)||E.has(e.i)||!M.has(e.by)||!Array.isArray(e.w))continue;
  const w=[...new Set(e.w)].filter(i=>M.has(i)),a=num(e.a,.01,1e9,0);if(!w.length||!a)continue;
  E.add(e.i);t.e.push({i:e.i,t:String(e.t||"").slice(0,40),a,k:e.k==="W"?"W":"T",c:num(e.c,0,KINDS.length-1,5)|0,by:e.by,w,u:num(e.u,0,9e15,0),x:e.x?1:0});
 }
 return t;
}
/* 같은 여행의 두 사본 합치기: 지출은 하나씩 비교해 나중에 고친 쪽을 남긴다 */
function mergeTrip(a,b){
 const o={...(b.bu>a.bu?b:a),id:a.id},pick=(x,y,f)=>{const m=new Map(x.map(v=>[v.i,v]));y.forEach(v=>m.set(v.i,m.has(v.i)?f(m.get(v.i),v):v));return[...m.values()]};
 o.e=pick(a.e,b.e,(p,q)=>q.u>p.u?q:p);
 const used=new Set(o.e.filter(e=>!e.x).flatMap(e=>[e.by,...e.w]));
 o.m=pick(a.m,b.m,(p,q)=>({...p,x:p.x||q.x?1:0})).map(p=>used.has(p.i)?{...p,x:0}:p);
 return o;
}
const twd=(t,e)=>e.k==="W"?e.a/t.r:e.a;
/* 사람마다 낸 돈, 쓴 돈, 차액 */
function balance(t){
 const R=t.m.filter(p=>!p.x).map(p=>({i:p.i,n:p.n,paid:0,used:0})),B=Object.fromEntries(R.map(r=>[r.i,r]));
 for(const e of t.e){if(e.x)continue;const v=twd(t,e);B[e.by].paid+=v;e.w.forEach(i=>B[i].used+=v/e.w.length)}
 return R;
}
/* 누가 누구에게 얼마: 가장 많이 줄 사람과 가장 많이 받을 사람부터 짝짓는다 */
function settle(t){
 const L=balance(t).map(r=>({n:r.n,v:r.paid-r.used})),out=[];
 for(let k=0;k<100;k++){
  L.sort((a,b)=>a.v-b.v);const g=L[0],r=L.at(-1);if(!g||g.v>-.5||r.v<.5)break;
  const v=Math.min(-g.v,r.v);out.push({from:g.n,to:r.n,v});g.v+=v;r.v-=v;
 }
 return out;
}
const pack=o=>{let s="";new TextEncoder().encode(JSON.stringify(o)).forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const unpack=s=>{try{return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))))}catch(e){return null}};
/* 장소에 적힌 가격 중 큰 값 (1인 1개 기준 어림) */
const priceOf=p=>{const m=/NT\$[\d,~]*?([\d,]+)(?!.*NT\$)(?![\d,~])/.exec(p.price||"");return m?+m[1].replace(/,/g,""):0};
