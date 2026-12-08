"use strict";
/* ===== tips (1600 = 200 hand-written cores x 8 situations) ===== */
const CATS=window.TIP_CATS,LENSES=window.TIP_LENSES;
const ALL=[];
LENSES.forEach(l=>{const mx=Math.max(...CATS.map(c=>c.cores.length));for(let i=0;i<mx;i++)CATS.forEach(c=>{if(c.cores[i]){const [t,b]=c.cores[i].split("::");ALL.push({id:c.id+"-"+i+"-"+l.id,cat:c.id,core:i,t:t,b:b,lens:l.id})}})});
const CATBY={};CATS.forEach(c=>CATBY[c.id]=c);
const LENSBY={};LENSES.forEach(l=>LENSBY[l.id]=l);
const TIPBY={};ALL.forEach(t=>TIPBY[t.id]=t);

/* ===== decks ===== */
const DECKS=[];
const DBG={study:"#1e3a8a",focus:"#581c87",time:"#9a3412",confidence:"#14532d",stress:"#115e59",exams:"#7f1d1d",friends:"#831843",family:"#44403c",health:"#312e81",motivation:"#9a3412"};
CATS.forEach(c=>{
  for(let k=0;k<c.cores.length;k+=5){
    const chunk=c.cores.slice(k,k+5).map((r,j)=>{const [t,b]=r.split("::");return {t,b,i:k+j}});
    const n=k/5+1,slides=[{type:"title",e:c.icon,h:c.name+" · الجزء "+AR(n),p:"٥ نصايح قصيرة، اقرأها واحدة واحدة وطبّق واحدة منهم النهارده."}];
    chunk.forEach((q,j)=>slides.push({type:"tip",n:j+1,of:chunk.length,h:q.t,p:q.b,e:c.icon}));
    chunk.slice(0,3).forEach(q=>{const others=pickMany(c.cores.map(r=>r.split("::")[0]).filter(t=>t!==q.t),q.t,2);slides.push({type:"quiz",q:"أنهي نصيحة بتقول: «"+q.b+"»؟",opts:shuffleSeed([q.t].concat(others),q.t),ans:q.t})});
    slides.push({type:"reflect",h:"فكّر واكتب",p:"أنهي نصيحة هتطبّقها النهارده؟ اكتب جملة واحدة.",tag:c.name});
    slides.push({type:"end",h:"خلّصت العرض",p:"برافو! كل عرض بتخلّصه بيزوّد نقاطك."});
    DECKS.push({id:c.id+"-"+n,title:c.name+" · الجزء "+AR(n),cat:c.id,icon:c.icon,bg:DBG[c.id],slides,kind:"tips"});
  }
});
function pickMany(arr,seed,n){const a=arr.slice().sort((x,y)=>hash(seed+x)-hash(seed+y));return a.slice(0,n)}
function shuffleSeed(arr,seed){return arr.slice().sort((x,y)=>hash(seed+x)-hash(seed+y))}
DECKS.push({id:"breathe",title:"دقيقة تنفّس وهدوء",cat:"stress",icon:"🌬️",bg:"#115e59",kind:"special",slides:[
 {type:"title",e:"🌬️",h:"دقيقة تنفّس",p:"اقعد مرتاح، وسيب كتفك ينزل. هنتنفس سوا."},
 {type:"text",h:"قبل ما نبدأ",p:"شهيق من الأنف 4 ثواني، احبس 4، وزفير من الفم 6 ثواني. لو حسيت بدوخة رجع تنفسك عادي."},
 {type:"breathe",rounds:5},
 {type:"text",h:"لاحظ إحساسك",p:"إيه اللي اتغيّر في جسمك؟ كتفك؟ قلبك؟ مجرد ملاحظتك دي بتهدّي."},
 {type:"end",h:"أحسنت",p:"ارجع للمذاكرة بخطوة صغيرة، أو خد استراحة لو محتاج."}]});
DECKS.push({id:"examday",title:"يوم الامتحان خطوة بخطوة",cat:"exams",icon:"🎓",bg:"#7f1d1d",kind:"special",slides:[
 {type:"title",e:"🎓",h:"يوم الامتحان",p:"من الليلة اللي قبله لحد ما تسلّم الورقة."},
 {type:"tip",n:1,of:6,h:"الليلة اللي قبله",p:"راجع الملخصات بس، جهّز أدواتك، ونام بدري.",e:"🌙"},
 {type:"tip",n:2,of:6,h:"الصبح",p:"فطار خفيف، مياه، وطلعة هادية من غير استعجال.",e:"🍳"},
 {type:"tip",n:3,of:6,h:"قبل ما تبدأ",p:"3 أنفاس عميقة، واقرأ الورقة كلها بسرعة.",e:"🌬️"},
 {type:"tip",n:4,of:6,h:"أثناء الحل",p:"ابدأ بالسهل، علّم الصعب وارجع له، وحافظ على الوقت.",e:"⏱️"},
 {type:"tip",n:5,of:6,h:"لو اتوترت",p:"حط القلم، نفّس 3 مرات، وارجع لأقرب سؤال تعرفه.",e:"🤍"},
 {type:"tip",n:6,of:6,h:"آخر 5 دقايق",p:"راجع اسمك ورقم الجلوس وإجاباتك، وسلّم وانت مطمّن.",e:"✅"},
 {type:"quiz",q:"لو نسيت إجابة سؤال، تعمل إيه؟",opts:["أفضل متوتر عليه","أعلّم وأكمّل وأرجع له","أسلّم الورقة"],ans:"أعلّم وأكمّل وأرجع له"},
 {type:"reflect",h:"خطتك",p:"اكتب أول حاجة هتعملها ليلة الامتحان.",tag:"الامتحانات"},
 {type:"end",h:"بالتوفيق",p:"انت عملت اللي عليك."}]});
DECKS.push({id:"goalsguide",title:"إزاي تحط هدف تقدر تحققه",cat:"motivation",icon:"🎯",bg:"#9a3412",kind:"special",slides:[
 {type:"title",e:"🎯",h:"هدف واضح",p:"الهدف الكويس صغير وواضح وله ميعاد."},
 {type:"tip",n:1,of:4,h:"حدد المطلوب",p:"بدل: هذاكر كتير. قول: هحل 10 مسائل رياضيات.",e:"✍️"},
 {type:"tip",n:2,of:4,h:"حدد الميعاد",p:"النهارده بعد العصر؟ ولا الجمعة؟ الميعاد بيحوّل الحلم لخطة.",e:"📅"},
 {type:"tip",n:3,of:4,h:"خليه صغير",p:"لو الهدف كبير قسّمه لخطوات، وكل خطوة هدف.",e:"🧩"},
 {type:"tip",n:4,of:4,h:"تابع وكافئ نفسك",p:"علّم كل هدف تخلّصه، وافرح بيه.",e:"🎉"},
 {type:"reflect",h:"اكتب هدفك",p:"اكتب هدف واحد لهذا الأسبوع، وبعدين ضيفه في أهدافي.",tag:"أهداف"},
 {type:"end",h:"يلا نبدأ",p:"روح لصفحة أهدافي وضيف هدفك."}]});
function faithDecks(){
  const out=[];const F=window.FAITH;
  [["muslim","🕌","#064e3b"],["christian","✝️","#1e3a8a"]].forEach(([k,ic,bg])=>{
    F[k].sets.forEach(s=>{
      const sl=[{type:"title",e:s.icon,h:s.name,p:"اضغط على الدايرة للعدّ، واسحب للتالي."}];
      s.items.forEach(it=>sl.push({type:"dhikr",h:it.t,p:it.x,n:it.n,key:s.id+":"+it.t}));
      sl.push({type:"end",h:"تقبّل الله",p:"أتممت "+s.name+"."});
      out.push({id:s.id,title:s.name,cat:"faith",icon:s.icon,bg,slides:sl,kind:"faith",faith:k});
    });
    const vs=[{type:"title",e:ic,h:k==="muslim"?"آيات تطمّن القلب":"آيات وتأمّلات",p:"اقرأ واحدة واحدة بهدوء."}];
    F[k].verses.forEach(v=>vs.push({type:"verse",p:v[0],ref:v[1]}));
    if(F[k].reflections)F[k].reflections.forEach(r=>vs.push({type:"text",h:"تأمّل",p:r}));
    vs.push({type:"end",h:"سلام",p:"خد معاك آية واحدة اليوم."});
    out.push({id:k+"-verses",title:k==="muslim"?"آيات تطمّن القلب":"آيات وتأمّلات",cat:"faith",icon:ic,bg,slides:vs,kind:"faith",faith:k});
  });
  return out;
}
DECKS.push(...faithDecks());
const DECKBY={};DECKS.forEach(d=>DECKBY[d.id]=d);

/* ===== presentation viewer ===== */
function openDeck(id,start){
  const d=DECKBY[id];if(!d)return;
  const sl=d.slides;let i=Math.min(start!=null?start:((S.decks[id]&&S.decks[id].pos)||0),sl.length-1);if(S.decks[id]&&S.decks[id].done&&start==null)i=0;
  const root=document.createElement("div");root.className="deck";root.style.setProperty("--dbg",d.bg||"#1e1b4b");
  root.innerHTML='<div class="bar"><button class="dib" data-x aria-label="إغلاق">✕</button><b>'+E(d.title)+'</b><button class="dib" data-fav aria-label="مفضلة">☆</button><button class="dib" data-ol aria-label="القائمة">☰</button></div><div class="credit-top" style="position:static;background:transparent;color:#fff;opacity:.75;padding:2px 12px 4px">من تطوير محمد إبراهيم عبدالخالق عبد الغني</div><div class="dprog"><i></i></div><div class="stage"></div><div class="foot"><button class="btn" data-prev>▶ السابق</button><span class="mut" style="color:#fff;min-width:56px;text-align:center" data-pg></span><button class="btn main" data-next>التالي ◀</button></div>';
  document.body.appendChild(root);document.body.style.overflow="hidden";
  const stage=$(".stage",root);let dir=1,timers=[],busy=0;
  const clearT=()=>{timers.forEach(clearTimeout);timers=[]};
  function close(){clearT();root.remove();document.body.style.overflow="";document.removeEventListener("keydown",key);const back=d.kind==="faith"?"#/faith":"#/decks";if(location.hash!==back)location.hash=back;else route()}
  function render(){
    clearT();const s=sl[i];stage.innerHTML="";const el=document.createElement("div");el.className="slide "+(dir>0?"in":"inb");el.innerHTML=slideHTML(s);stage.appendChild(el);
    $(".dprog i",root).style.width=((i+1)/sl.length*100)+"%";$("[data-pg]",root).textContent=AR(i+1)+" / "+AR(sl.length);
    $("[data-prev]",root).style.visibility=i?"visible":"hidden";
    const last=i===sl.length-1;$("[data-next]",root).textContent=last?"تمّ ✓":"التالي ◀";
    S.decks[id]=Object.assign(S.decks[id]||{},{pos:i});save();
    bindSlide(el,s);
    const fv=$("[data-fav]",root);fv.textContent=S.fav.includes("deck:"+id)?"★":"☆";
  }
  function slideHTML(s){
    switch(s.type){
      case "title":return '<div class="big">'+s.e+'</div><h2>'+E(s.h)+'</h2><p>'+E(s.p)+'</p>';
      case "tip":return '<div class="mut" style="color:#fff;opacity:.8">'+AR(s.n)+" من "+AR(s.of)+'</div><div class="big">'+(s.e||"💡")+'</div><h2>'+E(s.h)+'</h2><div class="box"><p>'+E(s.p)+'</p></div>';
      case "text":return '<h2>'+E(s.h)+'</h2><div class="box"><p>'+E(s.p)+'</p></div>';
      case "verse":return '<div class="big">📖</div><div class="box"><p class="dh" style="color:#fff">'+E(s.p)+'</p></div><p style="opacity:.85">'+E(s.ref)+'</p>';
      case "quiz":return '<h2 style="font-size:1.2rem">'+E(s.q)+'</h2><div>'+s.opts.map(o=>'<button class="opt" data-o="'+E(o)+'">'+E(o)+'</button>').join("")+'</div><p data-fb style="min-height:1.6em"></p>';
      case "reflect":return '<h2>'+E(s.h)+'</h2><p>'+E(s.p)+'</p><textarea placeholder="اكتب هنا..." data-rf></textarea><button class="btn" data-sv>احفظ في ملاحظاتي</button>';
      case "breathe":return '<h2>تنفّس معايا</h2><div class="breath" data-b>ابدأ</div><p data-bt>اضغط على الدايرة</p>';
      case "dhikr":{const c=(S.dhikr[today()]||{})[s.key]||0;return '<h2 style="font-size:1.25rem">'+E(s.h)+'</h2><div class="box"><p class="dh" style="color:#fff">'+E(s.p)+'</p></div><button class="cnt" data-c>'+AR(c)+'</button><p>المطلوب: '+AR(s.n)+' '+(s.n===1?"مرة":"مرات")+'</p>';}
      case "end":return '<div class="big">🎉</div><h2>'+E(s.h)+'</h2><p>'+E(s.p)+'</p>';
    }return "";
  }
  function bindSlide(el,s){
    if(s.type==="quiz"){el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(el.dataset.done)return;el.dataset.done=1;const ok=b.dataset.o===s.ans;b.classList.add(ok?"right":"wrong");if(!ok)el.querySelectorAll(".opt").forEach(x=>{if(x.dataset.o===s.ans)x.classList.add("right")});$("[data-fb]",el).textContent=ok?"صح! 👏":"الإجابة الصح باللون الأخضر";if(ok){addXP(2);save()}})}
    if(s.type==="reflect"){$("[data-sv]",el).onclick=()=>{const v=$("[data-rf]",el).value.trim();if(!v)return toast("اكتب حاجة الأول");S.notes.unshift({id:uid(),t:v,ts:Date.now(),tag:s.tag||"عرض"});addXP(3);save();toast("اتحفظت في ملاحظاتك ✓")}}
    if(s.type==="dhikr"){const b=$("[data-c]",el);b.onclick=()=>{const t=today();S.dhikr[t]=S.dhikr[t]||{};S.dhikr[t][s.key]=(S.dhikr[t][s.key]||0)+1;b.textContent=AR(S.dhikr[t][s.key]);if(navigator.vibrate)navigator.vibrate(12);if(S.dhikr[t][s.key]===s.n){addXP(1);toast("اكتمل العدّ ✓")}save()}}
    if(s.type==="breathe"){const b=$("[data-b]",el),tx=$("[data-bt]",el);let run=0;b.onclick=()=>{if(run)return;run=1;let r=0;const cycle=()=>{if(r>=s.rounds){b.className="breath";b.textContent="تمام";tx.textContent="أحسنت";run=0;return}
      r++;tx.textContent="جولة "+AR(r)+" من "+AR(s.rounds);b.textContent="شهيق";b.className="breath in";
      timers.push(setTimeout(()=>{b.textContent="احبس"},4000));
      timers.push(setTimeout(()=>{b.textContent="زفير";b.className="breath out"},8000));
      timers.push(setTimeout(cycle,14000))};cycle()}}
  }
  function go(n){if(n<0)return;if(n>=sl.length){finish();return}dir=n>=i?1:-1;i=n;render()}
  function finish(){const first=!(S.decks[id]&&S.decks[id].done);S.decks[id]=Object.assign(S.decks[id]||{},{done:1,pos:0});if(first){addXP(10);touchDay()}save();toast(first?"+١٠ نقاط 🎉":"تمّ");close()}
  const key=e=>{if(e.key==="ArrowLeft")go(i+1);else if(e.key==="ArrowRight")go(i-1);else if(e.key==="Escape")close()};
  document.addEventListener("keydown",key);
  root.addEventListener("click",e=>{
    if(e.target.closest("[data-x]"))close();
    else if(e.target.closest("[data-next]"))go(i+1);
    else if(e.target.closest("[data-prev]"))go(i-1);
    else if(e.target.closest("[data-fav]")){const k="deck:"+id;const ix=S.fav.indexOf(k);ix<0?S.fav.push(k):S.fav.splice(ix,1);save();render()}
    else if(e.target.closest("[data-ol]")){const o=document.createElement("div");o.className="outline";o.innerHTML='<div class="row" style="margin-bottom:8px"><b style="flex:1">قائمة الشرائح</b><button class="dib" data-oc>✕</button></div>'+sl.map((s,k)=>'<button data-k="'+k+'" class="'+(k===i?"cur":"")+'"><span>'+AR(k+1)+'</span><span>'+E(s.h||s.q||s.p||"").slice(0,60)+'</span></button>').join("");$(".stage",root).appendChild(o);o.onclick=ev=>{if(ev.target.closest("[data-oc]"))o.remove();const b=ev.target.closest("[data-k]");if(b){o.remove();go(+b.dataset.k)}}}
  });
  let sx=0,sy=0,st=0;
  stage.addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now()},{passive:true});
  stage.addEventListener("touchend",e=>{const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5&&Date.now()-st<700){dx<0?go(i+1):go(i-1)}},{passive:true});
  render();
}
