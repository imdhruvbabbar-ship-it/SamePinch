const POS={"Kalkaji":[200,165],"Nehru Place":[245,128],"Greater Kailash":[185,85],"CR Park":[165,170],"Govindpuri":[240,210],"Okhla":[325,235],"Saket":[55,220],"South Extension":[125,35],"Lajpat Nagar":[250,45]};
const km=p=>Math.hypot(POS[p][0]-200,POS[p][1]-165);
function match(u,pool=PROFILES){
 const places=u.places.includes("Anywhere in South Delhi")?[]:u.places;
 const all=pool.map(p=>{
  const shared=p.interests.filter(x=>u.interests.includes(x)),goals=p.goals.filter(x=>u.goals.includes(x));
  // [weight, chosen count, hits, max a profile can hit]
  const parts=[[50,u.interests.length,shared.length,p.interests.length],[30,u.goals.length,goals.length,2],[20,places.length,+places.includes(p.location),1]].filter(x=>x[1]);
  const close=(Math.max(0,1-Math.abs(p.age-u.age)/20)+Math.max(0,1-km(p.location)/220))/2;
  const fit=parts.length?parts.reduce((s,[w,n,h,m])=>s+w*h/Math.min(n,m),0)/parts.reduce((s,x)=>s+x[0],0):0;
  const hits=parts.filter(x=>x[2]).length;
  return{...p,shared,goalHits:goals,hits,strong:parts.length>0&&hits===parts.length,score:Math.round(hits?fit*90+close*10:35+close*24)}
 }).sort((a,b)=>b.strong-a.strong||b.score-a.score||km(a.location)-km(b.location)||a.id-b.id);
 let out=all.filter(p=>p.hits).slice(0,4);
 if(!u.interests.length&&!u.goals.length&&!places.length){
  out=[];for(const g of["Female","Male","Female","Male"]){const p=all.find(x=>x.gender===g&&!out.includes(x)&&!out.some(o=>o.location===x.location));if(p)out.push({...p,fallback:true}),all.splice(all.indexOf(p),1)}
 }
 for(const p of all){if(out.length>=2)break;if(!out.some(o=>o.id===p.id))out.push({...p,fallback:true})}
 // keep displayed scores distinct
 let last=101;return out.sort((a,b)=>b.score-a.score).map(p=>({...p,score:last=Math.min(p.score,last-1)}))
}
