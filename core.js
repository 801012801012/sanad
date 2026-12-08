"use strict";
/* ===== helpers ===== */
const $=(s,r)=> (r||document).querySelector(s);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const dkey=(d)=>{d=d||new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
const today=()=>dkey();
const addDays=(k,n)=>{const [y,m,d]=k.split("-").map(Number);const t=new Date(y,m-1,d+n);return dkey(t)};
const daysBetween=(a,b)=>{const f=k=>{const [y,m,d]=k.split("-").map(Number);return Date.UTC(y,m-1,d)};return Math.round((f(b)-f(a))/864e5)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function pick(arr,seed){return arr[hash(String(seed))%arr.length]}
function toast(m,ms){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),ms||2200)}
function modal(html,onclose){const m=document.createElement("div");m.className="modal";m.innerHTML='<div class="sheet">'+html+'</div>';m.addEventListener("click",e=>{if(e.target===m){m.remove();onclose&&onclose()}});document.body.appendChild(m);m.close=()=>{m.remove();onclose&&onclose()};return m}
function u8b64(str){const b=new TextEncoder().encode(str);let s="";b.forEach(x=>s+=String.fromCharCode(x));return btoa(s)}
function b64u8(b){const s=atob(b);const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new TextDecoder().decode(a)}

/* ===== state ===== */
const SUPA={url:"https://krqhpqbhhmjalzryfhva.supabase.co",key:"sb_publishable_-UVPiMl-iJkPgH-r9JEw8Q_UW6is-vO",enabled:true};
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function blank(){return {v:1,profile:{nick:"",faith:"",theme:"light",fs:0,lite:false,onboarded:false},goals:[],notes:[],gratitude:{},mood:{},fav:[],read:{},decks:{},dhikr:{},challenge:{},pomo:{},cards:[],exams:[],xp:0,streak:{last:"",count:0,best:0},days:{},meta:{u:0}}}
let S=blank();
let ACCT=LS.get("sanad_acct",null); // {user,token}
const dataKey=()=>"sanad_data_"+(ACCT?ACCT.user:"guest");
function load(){const d=LS.get(dataKey(),null);S=Object.assign(blank(),d||{});S.profile=Object.assign(blank().profile,S.profile||{});applyTheme()}
let saveT=null,cloudT=null;
function save(){S.meta.u=Date.now();LS.set(dataKey(),S);if(ACCT&&SUPA.enabled){clearTimeout(cloudT);cloudT=setTimeout(pushCloud,2500)}setSync(ACCT?"wait":"local")}
function applyTheme(){const r=document.documentElement;r.dataset.theme=S.profile.theme||"light";r.dataset.fs=S.profile.fs||0;document.body.classList.toggle("lite",!!S.profile.lite)}
function addXP(n){S.xp+=n}
function touchDay(){const t=today();if(S.streak.last===t)return;if(S.streak.last===addDays(t,-1))S.streak.count++;else S.streak.count=1;S.streak.last=t;S.streak.best=Math.max(S.streak.best,S.streak.count);S.days[t]=1;addXP(5);save()}
function level(){return Math.floor(S.xp/100)+1}

/* ===== cloud ===== */
async function rpc(fn,args){const r=await fetch(SUPA.url+"/rest/v1/rpc/"+fn,{method:"POST",headers:{apikey:SUPA.key,Authorization:"Bearer "+SUPA.key,"Content-Type":"application/json"},body:JSON.stringify(args)});if(!r.ok)throw new Error("net "+r.status);return r.json()}
let syncState="local";
function setSync(s){syncState=s;const el=$("#syncdot");if(el){el.textContent={local:"💾",wait:"⏳",ok:"☁️",off:"📴",err:"⚠️"}[s]||"";el.title={local:"محفوظ على الجهاز",wait:"جاري الحفظ…",ok:"متزامن مع حسابك",off:"بدون إنترنت، هيتزامن بعدين",err:"مشكلة في المزامنة"}[s]||""}}
async function pushCloud(){if(!ACCT)return;if(!navigator.onLine){setSync("off");return}try{const r=await rpc("sanad_save",{p_user:ACCT.user,p_token:ACCT.token,p_data:S});if(r.ok)setSync("ok");else if(r.err==="auth"){setSync("err");toast("سجّل دخولك تاني عشان المزامنة تكمل")}else setSync("err")}catch(e){setSync("off")}}
async function pullCloud(){if(!ACCT||!navigator.onLine)return;try{const r=await rpc("sanad_load",{p_user:ACCT.user,p_token:ACCT.token});if(!r.ok){setSync("err");return}const c=r.data||{};if(c.meta&&c.meta.u>(S.meta.u||0)){S=Object.assign(blank(),c);S.profile=Object.assign(blank().profile,S.profile||{});LS.set(dataKey(),S);applyTheme();setSync("ok");route()}else{await pushCloud()}}catch(e){setSync("off")}}
async function signup(user,pass){const r=await rpc("sanad_signup",{p_user:user,p_pass:pass,p_data:S});return r}
async function login(user,pass){return rpc("sanad_login",{p_user:user,p_pass:pass})}
window.addEventListener("online",()=>{if(ACCT)pushCloud()});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&ACCT&&syncState==="wait")pushCloud()});
function backupCode(){return "SND1."+u8b64(JSON.stringify(S))}
function restoreCode(code){code=(code||"").trim();if(!code.startsWith("SND1."))throw new Error("bad");const d=JSON.parse(b64u8(code.slice(5)));if(!d||d.v!==1)throw new Error("bad");S=Object.assign(blank(),d);S.profile=Object.assign(blank().profile,S.profile||{});save();applyTheme()}

/* ===== characters (light inline SVG, CSS-only motion) ===== */
const CH={
nori:{name:"نوري",job:"مدرّب المذاكرة",col:"#6366f1",svg:'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="48" rx="26" ry="26" fill="#6366f1"/><ellipse cx="40" cy="54" rx="15" ry="15" fill="#a5b4fc"/><path d="M14 30 40 18l26 12-26 12z" fill="#1e1b4b"/><rect x="62" y="30" width="3" height="14" fill="#fbbf24"/><circle cx="30" cy="44" r="9" fill="#fff"/><circle cx="50" cy="44" r="9" fill="#fff"/><g class="eye"><circle cx="31" cy="45" r="4.5" fill="#1e1b4b"/><circle cx="49" cy="45" r="4.5" fill="#1e1b4b"/></g><path d="M37 52h6l-3 5z" fill="#f59e0b"/></svg>'},
sakun:{name:"سكون",job:"صاحب الهدوء",col:"#14b8a6",svg:'<svg viewBox="0 0 80 80"><path d="M22 58a14 14 0 0 1 2-28 18 18 0 0 1 34-2 15 15 0 0 1 2 30z" fill="#2dd4bf"/><path d="M22 58a14 14 0 0 1 2-28 18 18 0 0 1 34-2 15 15 0 0 1 2 30z" fill="none" stroke="#0f766e" stroke-width="2"/><g class="eye"><path d="M29 44q4 4 8 0M43 44q4 4 8 0" stroke="#134e4a" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M34 52q6 6 12 0" stroke="#134e4a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="26" cy="50" r="4" fill="#fda4af" opacity=".7"/><circle cx="54" cy="50" r="4" fill="#fda4af" opacity=".7"/></svg>'},
himma:{name:"همّة",job:"صانع الحماس",col:"#f97316",svg:'<svg viewBox="0 0 80 80"><path d="M40 8c4 12 20 16 20 36a20 20 0 0 1-40 0c0-8 4-12 8-16 0 6 4 8 6 8-2-10 2-20 6-28z" fill="#fb923c"/><path d="M40 34c2 7 11 9 11 19a11 11 0 0 1-22 0c0-5 3-7 5-9 0 3 2 4 3 4-1-5 1-10 3-14z" fill="#fde047"/><g class="eye"><circle cx="34" cy="52" r="3" fill="#7c2d12"/><circle cx="46" cy="52" r="3" fill="#7c2d12"/></g><path d="M35 58q5 4 10 0" stroke="#7c2d12" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>'}
};
function charSay(id){
  const t=today(),fa=S.profile.faith;
  if(id==="nori"){
    const open=S.goals.filter(g=>!goalDone(g,t));const pm=S.pomo[t]||0;const ex=S.exams.map(e=>({e,d:daysBetween(t,e.date)})).filter(x=>x.d>=0).sort((a,b)=>a.d-b.d)[0];
    if(ex&&ex.d<=7)return {msg:"فاضل "+AR(ex.d)+" يوم على "+ex.e.name+". خلّينا نقسم المراجعة على الأيام.",acts:[["خطة المراجعة","#/exams"],["جلسة تركيز","#/focus"]]};
    if(open.length)return {msg:"عندك "+AR(open.length)+" هدف لسه النهارده. ابدأ بأسهلهم وخلّص جلسة تركيز واحدة.",acts:[["أهدافي","#/goals"],["ابدأ تركيز","#/focus"]]};
    if(!pm)return {msg:"يلا نبدأ جلسة تركيز 25 دقيقة؟ أنا معاك.",acts:[["ابدأ تركيز","#/focus"]]};
    return {msg:"عملت "+AR(pm)+" جلسة النهارده، برافو! كمّل بخطوة صغيرة كمان.",acts:[["كروت المراجعة","#/cards"],["نصيحة مذاكرة","#/tips/study"]]};
  }
  if(id==="sakun"){
    const m=S.mood[t];const acts=[["تنفّس معايا","#/deck/breathe"]];
    if(fa==="muslim"||fa==="both")acts.push(["أذكار","#/faith"]);else if(fa==="christian")acts.push(["صلاة وآيات","#/faith"]);
    if(!m)return {msg:"إزاي حالك النهارده؟ اختار الوجه اللي قريب منك.",acts:[["سجّل حالتي","#/calm"]]};
    if(m<=2)return {msg:"عادي إنك تتضايق أحيانًا. خد نفس عميق وخلّينا نهدّي سوا.",acts:acts};
    return {msg:"جميل إنك مرتاح. استمر وخد دقيقة تشكر فيها على حاجة حلوة.",acts:[["يوميات الامتنان","#/gratitude"]]};
  }
  const c=S.streak.count,ch=S.challenge[t];
  if(!ch)return {msg:"تحدّي النهارده جاهز وبياخد 5 دقايق بس. تقدر عليه!",acts:[["التحدّي","#/challenge"]]};
  return {msg:c>1?"سلسلتك "+AR(c)+" يوم متتالي! ما تكسرهاش.":"أول يوم في السلسلة. بكرة نكمّل سوا.",acts:[["نصيحة اليوم","#/tips"]]};
}
function charBubble(id){const c=CH[id],s=charSay(id);const m=modal('<div class="bubble">'+c.svg+'<div class="say"><b>'+c.name+" · "+c.job+"</b><div>"+E(s.msg)+"</div></div></div><div class='row' style='margin-top:14px'>"+s.acts.map(a=>'<a class="btn" href="'+a[1]+'" data-close>'+E(a[0])+"</a>").join("")+"</div>");m.addEventListener("click",e=>{if(e.target.closest("[data-close]"))m.close()})}
function goalDone(g,t){return g.type==="once"?!!g.doneAt:!!(g.done&&g.done[g.type==="weekly"?weekKey(t):t])}
function weekKey(t){const [y,m,d]=t.split("-").map(Number);const dt=new Date(y,m-1,d);const w=(dt.getDay()+1)%7;return addDays(t,-w)}
