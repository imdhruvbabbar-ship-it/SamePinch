const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
let u,step,filter,shown=[];
const fresh=()=>{u={name:"",age:"",gender:"",goals:[],interests:[],places:[]};step=0;filter="All"};
const icons="⚽ 🎵 🎬 ☕ ✈️ 🎮 🏋️ 🎨 🚀 📷 🍜 📚".split(" "),goalIcons="🤝 🏙️ ☕ 📖 💃 🏃 💼 🏍️ 🍳 💪 ⚽ 🎤".split(" ");
const STEPS=[["Tell us about yourself"],["What are you looking for?","goals",GOALS.slice(0,12),3,"Pick up to 3, or skip.",goalIcons],["What are your interests?","interests",INTERESTS,8,"Pick up to 8, or skip.",icons],["Where do you prefer hanging out?","places",[...PLACES,"Anywhere in South Delhi"],10,"Choose your preferred meetup neighbourhoods.",[]]];
function view(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id===id));scrollTo(0,0)}
function render(){
 const[t,key,opts,,hint,ic]=STEPS[step];$("#count").textContent=`${step+1}/4`;$("#bar").style.width=25*(step+1)+"%";$("#err").textContent="";$("#next").textContent=step<3?"Next":"Discover My Circle";
 $("#step").innerHTML=`<h2>${t}</h2>`+(step?`<p>${hint}</p><div class="chips">${opts.map((o,i)=>`<button class="chip ${u[key].includes(o)?"sel":""}" aria-pressed="${u[key].includes(o)}" data-v="${o}">${ic[i]||"📍"} ${o}</button>`).join("")}</div>`:`<label>Full name<input id="name" value="${esc(u.name)}"></label><label>Age (18–45)<input id="age" type="number" min="18" max="45" value="${u.age}"></label><label>Gender<select id="gender"><option value="">Select</option>${["Male","Female","Prefer not to say"].map(g=>`<option ${u.gender===g?"selected":""}>${g}</option>`).join("")}</select></label>`);
}
$("#step").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const[,key,,max]=STEPS[step],v=b.dataset.v,a=u[key],i=a.indexOf(v);if(i>-1)a.splice(i,1);else if(a.length<max)a.push(v);else return $("#err").textContent=`You can pick up to ${max}.`;b.classList.toggle("sel",i<0);b.setAttribute("aria-pressed",i<0);$("#err").textContent=""};
function save(){if(step)return 1;u.name=$("#name").value.trim();u.age=+$("#age").value||"";u.gender=$("#gender").value;return u.name&&u.age>=18&&u.age<=45&&u.gender}
$("#back").onclick=()=>{save();if(step){step--;render()}else view("home")};
$("#next").onclick=()=>{if(!save())return $("#err").textContent="Enter your name, an age from 18 to 45, and a gender.";if(step<3){step++;render()}else discover()};
function discover(){
 const a=$("#anim"),m=match(u);view("none");a.querySelectorAll(".av").forEach((el,i)=>el.textContent=initials(m[i]));
 a.classList.add("on");$("#msg").textContent="Finding your kind of people...";
 setTimeout(()=>$("#msg").textContent="Your circle is taking shape...",2300);
 setTimeout(()=>{a.classList.remove("on");view("results");results()},3700);
}
const initials=p=>p.name.split(" ").map(w=>w[0]).join("");
const label=p=>p.fallback||p.score<60?"Potential Match":p.score<75?"Good Match":p.score<90?"Great Match":"Excellent Match";
function results(){
 const g=filter==="Male"||filter==="Female";shown=match(u,g?PROFILES.filter(p=>p.gender===filter):PROFILES);
 if(filter==="Best Match"){const best=shown.filter(p=>p.score>=75);shown=best.length>1?best:shown.slice(0,2)}
 $("#stats").innerHTML=`<b>${shown.length}</b> matches · <b>${Math.round(shown.reduce((s,p)=>s+p.score,0)/shown.length)}%</b> average · <b>${u.places.join(", ")||"Around Kalkaji"}</b>`;
 $("#filters").innerHTML=["All","Male","Female","Best Match"].map(f=>`<button class="chip ${f===filter?"sel":""}" data-f="${f}">${f}</button>`).join("");
 const two=shown.slice(0,2);
 $("#map").innerHTML=`<svg viewBox="0 0 400 280" role="img" aria-label="Stylised map of South Delhi"><g stroke="#dddbed" stroke-width="3" fill="none"><path d="M0 70Q200 40 400 90M20 280Q140 150 400 140M110 0Q180 140 300 280M0 190H400M250 0L200 280"/></g><circle cx="200" cy="165" r="80" fill="#8B5CF618" stroke="#8B5CF6" stroke-dasharray="5"/><circle class="ping" cx="200" cy="165" r="8" fill="#FF796C66"/><circle cx="200" cy="165" r="4" fill="#FF796C"/>${Object.entries(POS).filter(([n])=>n!=="South Extension").map(([n,[x,y]])=>`<text x="${x}" y="${y+14}" text-anchor="middle">${n==="Kalkaji"?"Kalkaji Mandir":n}</text>`).join("")}${two.map((p,i)=>{let[x,y]=POS[p.location];if(i&&p.location===two[0].location)x+=36;return`<g class="pin" tabindex="0" data-id="${p.id}" transform="translate(${x} ${y-14})"><circle r="15" fill="${i?"#FF796C":"#5146D8"}" stroke="#fff" stroke-width="3"/><text y="3" text-anchor="middle" style="fill:#fff">${initials(p)}</text></g>`}).join("")}</svg>`;
 $("#cards").innerHTML=shown.map(p=>`<article><span class="av">${initials(p)}</span><h3>${p.name}, ${p.age}</h3><p>${p.gender} · ${p.location}<br><b>${p.score}% · ${label(p)}</b><br>${p.shared.slice(0,3).join(", ")||"No shared interests yet"}</p><button data-id="${p.id}">View Profile</button></article>`).join("");
}
function open_(id){
 const p=shown.find(x=>x.id==id),list=(a,m)=>a.map(x=>m.includes(x)?`<mark>${x}</mark>`:x).join(", ");
 $("#modal").innerHTML=`<span class="av">${initials(p)}</span><h2>${p.name}, ${p.age}</h2><p>${p.location} · <b>${p.score}% ${label(p)}</b></p><p><b>Goals:</b> ${list(p.goals,p.goalHits)}</p><p><b>Interests:</b> ${list(p.interests,p.shared)}</p><div class="row"><button class="ghost" id="close">Close</button><button id="connect">Connect</button></div>`;$("#modal").showModal();
}
document.addEventListener("click",e=>{const t=e.target,go=t.closest("[data-go]"),id=t.closest("[data-id]"),f=t.closest("[data-f]");
 if(go){const v=go.dataset.go;if(v==="form"){e.preventDefault();fresh();render()}view(v);const h=go.getAttribute("href");if(v==="home"&&h)$(h)?.scrollIntoView()}
 if(id)open_(id.dataset.id);if(f){filter=f.dataset.f;results()}
 if(t.id==="close")$("#modal").close();
 if(t.id==="connect"){$("#modal").close();const s=$("#toast");s.textContent="Connection request sent! Imagine the possibilities.";s.style.display="block";setTimeout(()=>s.style.display="none",3000)}
 if(t.id==="restart"){fresh();render();view("form")}});
document.addEventListener("keydown",e=>{const p=e.target.closest(".pin");if(p&&e.key==="Enter")open_(p.dataset.id)});
fresh();render();
