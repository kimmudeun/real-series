/* 동선 계산. 화면과 무관한 함수만 모았습니다. */
const BY=Object.fromEntries(PLACES.map(p=>[p.id,p]));
const STATION={area:"city",at:[24.1371,120.6853]};
const mins=t=>{const[h,m]=t.split(":");return h*60+ +m};
const clock=m=>String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const r5=m=>Math.ceil(m/5)*5;
const distKm=(a,b)=>Math.hypot((a[0]-b[0])*111,(a[1]-b[1])*101.3);
/* 두 장소 사이 이동: {how, min} */
function move(a,b){
 const d=distKm(a.at,b.at);
 if((a.area==="lake")!==(b.area==="lake"))return{how:"버스",min:110};
 if(d<1)return{how:"걸어서",min:Math.max(5,r5(d*1.3/4.5*60))};
 if(a.area==="lake")return{how:"배나 버스로",min:25};
 const road=d*1.35;
 return{how:"택시로",min:r5(8+road/(road>14?45:26)*60)};
}
const dayStart=ids=>ids.some(i=>BY[i].area==="lake")?510:600;
/* 하루 시간표: 추천 시간대보다 일찍 닿으면 기다리고, 늦으면 late로 표시 */
function schedule(ids,start){
 let t=start,prev=STATION;const rows=[];
 ids.forEach((id,i)=>{
  const p=BY[id],m=move(prev,p),far=i||m.min>25;
  if(far)t+=m.min;
  const arrive=t,open=mins(p.best[0]),close=mins(p.best[1]);
  t=Math.max(t,open);
  rows.push({p,move:far?m:null,at:t,wait:t-arrive,late:t+Math.min(p.stay,30)>close});
  t=r5(t+p.stay);prev=p;
 });
 const back=ids.length&&move(prev,STATION).min>25?move(prev,STATION):null;
 return{rows,end:t,back};
}
function cost(ids,start){
 const s=schedule(ids,start);let c=0,meal=-999;
 s.rows.forEach((r,i)=>{
  c+=(r.move?r.move.min:0)*1.5+r.wait;
  if(r.late)c+=120+Math.max(0,r.at+30-mins(r.p.best[1]))*2;
  if(r.p.cat==="food"){if(r.at-meal<150)c+=50;meal=r.at+r.p.stay}
  if(i&&r.p.cat==="cafe"&&s.rows[i-1].p.cat==="cafe")c+=30;
 });
 return c+(s.back?s.back.min:0)+Math.max(0,s.end-1290)*2;
}
/* 순서 정하기: 하나씩 가장 좋은 자리에 끼워 넣은 뒤, 옮기기·뒤집기로 다듬는다 */
function order(ids,start=dayStart(ids),polish=true){
 let best=[],bc=0;
 for(const id of [...ids].sort((a,b)=>mins(BY[a].best[1])-mins(BY[b].best[1]))){
  let pick=null;
  for(let i=0;i<=best.length;i++){const t=[...best.slice(0,i),id,...best.slice(i)],c=cost(t,start);if(!pick||c<pick[1])pick=[t,c]}
  [best,bc]=pick;
 }
 for(let go=polish,n=0;go&&n<(best.length>14?2:8);n++){go=false;
  for(let i=0;i<best.length;i++)for(let j=0;j<best.length;j++){if(i===j)continue;
   const a=best.slice();a.splice(j,0,a.splice(i,1)[0]);
   const lo=Math.min(i,j),hi=Math.max(i,j),b=[...best.slice(0,lo),...best.slice(lo,hi+1).reverse(),...best.slice(hi+1)];
   for(const t of[a,b]){const c=cost(t,start);if(c<bc-.01){best=t;bc=c;go=true}}
  }}
 return best;
}
/* 고른 장소를 날짜로 나누기: 일월담은 하루로 묶고, 나머지는 동쪽에서 서쪽으로 이어진 덩어리로 자른다 */
function build(ids,n){
 const lake=n>1?ids.filter(i=>BY[i].area==="lake"):[];
 const rest=ids.filter(i=>!lake.includes(i)).sort((a,b)=>BY[b].at[1]-BY[a].at[1]);
 const k=lake.length&&rest.length?n-1:n;
 let days=[];
 if(rest.length){
  const memo={},load=(i,j)=>memo[i+","+j]??=(()=>{const o=rest.slice(i,j),st=dayStart(o);o.splice(0,o.length,...order(o,st,false));const s=schedule(o,st);
   const busy=o.reduce((x,id)=>x+BY[id].stay,0)+s.rows.reduce((x,r)=>x+(r.move?r.move.min:0),0);
   return{o,c:cost(o,st)+(busy/60)**2*12}})();
  const N=rest.length,m=Math.min(k,N),T=Array.from({length:m+1},()=>Array(N+1).fill(null));T[0][0]={c:0,d:[]};
  for(let q=1;q<=m;q++)for(let j=q;j<=N;j++)for(let i=q-1;i<j;i++){if(!T[q-1][i])continue;
   const l=load(i,j),c=T[q-1][i].c+l.c;if(!T[q][j]||c<T[q][j].c)T[q][j]={c,d:[...T[q-1][i].d,l.o]}}
  days=T[m][N].d.map(d=>order(d));
 }
 if(lake.length)days.splice(Math.min(1,days.length),0,order(lake));
 while(days.length<n)days.push([]);
 return days.map(d=>({ids:d,start:dayStart(d)}));
}
/* 이미 짠 코스에 장소 하나를 가장 덜 돌아가는 자리에 더하기 */
function insert(days,id){
 let b=null;
 days.forEach((d,i)=>{const has=d.ids.some(x=>BY[x].area==="lake"),st=d.ids.length?d.start:dayStart([id]);
  for(let j=0;j<=d.ids.length;j++){const t=[...d.ids.slice(0,j),id,...d.ids.slice(j)];
   const c=cost(t,st)-cost(d.ids,d.start)+(d.ids.length&&has!==(BY[id].area==="lake")?400:0)+d.ids.length*12;
   if(!b||c<b.c)b={c,i,t,st}}});
 days[b.i]={ids:b.t,start:b.st};
}
