{
const $=i=>document.getElementById(i),KEY="grcp-guide-v1";
let st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};

// فهرس كل المقالات: المفاهيم والعناصر
const ARTS=[...CON.map(c=>({id:c[0],m:0,t:c[1]})),...MODS.slice(1).flatMap((m,k)=>ELS[m.id].map(e=>({id:e.c.toLowerCase(),m:k+1,t:e.en,c:e.c})))];
const inMod=k=>ARTS.filter(a=>a.m===k),name=a=>(a.c?a.c+" ":"")+a.t;
if(!st.read){st.read={};for(const m in st.done||{})if(st.done[m])inMod(MODS.findIndex(x=>x.id===m)).forEach(a=>st.read[a.id]=1)}
const readIn=k=>inMod(k).filter(a=>st.read[a.id]).length,full=k=>readIn(k)===inMod(k).length;

// قوالب المحتوى
const trap=t=>`<div class="trap"><h4>انتبه</h4>${(Array.isArray(t)?t:[t]).map(x=>`<p>${x}</p>`).join("")}</div>`;
const rows=a=>`<div class="cols${a.some(x=>x[2])?"":" mini"}">${a.map(([h,p,n])=>`<div><h4>${h}</h4><p>${p}</p>${n?`<p class="note">${n}</p>`:""}</div>`).join("")}</div>`;
const steps=a=>`<ol class="stairs">${a.map(([h,p],i)=>`<li><b><i>${i+1}</i> <bdi>${h}</bdi></b><span>${p}</span></li>`).join("")}</ol>`;
const TOOL={late:`<div class="tool"><label for="late">التأخير بالأيام: <b id="lateN"></b></label><input id="late" type="range" min="0" max="90" value="34"><div class="zones"><i style="width:22.3%">Appetite</i><i style="width:44.4%">Tolerance</i><i style="width:33.3%">Capacity</i></div><output id="lateO" for="late"></output></div>`,
ctl:`<div class="tool"><div class="row" id="want"></div><div class="row" id="when" style="margin-top:10px"></div><output id="ctl"></output></div>`};
const block=b=>typeof b==="string"?`<p class="big">${b}</p>`:b.rows?rows(b.rows):b.steps?steps(b.steps):b.trap?trap(b.trap):b.ex?`<div class="cafe"><h4>في العيادة</h4><p>${b.ex}</p></div>`:TOOL[b.tool];
const foot=id=>{const n=QS.filter(q=>q[4]===id).length,k=CHECK[id];return `<details class="chk"><summary><span>تحقق من فهمك</span>${k[0]}</summary><p>${k[1]}</p></details><div class="row foot"><label class="tick"><input type="checkbox" id="r-${id}" data-read="${id}"> فهمته</label>${n?`<button data-art="${id}">اختبر نفسك في الموضوع (${n})</button>`:""}</div>`};
const title=a=>a.c?`<b>${a.c}</b> <bdi>${a.t}</bdi>`:`<bdi dir="rtl">${a.t}</bdi>`;
const elem=e=>{const id=e.c.toLowerCase(),t=TERMS.filter(t=>t[2]===id);
 return `<p class="big lead">${e.idea}</p><p class="big">${WHY[id]}</p>
 <ul class="more">${e.more.map(x=>`<li>${x}</li>`).join("")}</ul>
 ${[e.steps,e.steps2].filter(Boolean).map(([h,a])=>`<h2>${h}</h2>${steps(a)}`).join("")}
 <h2>الممارسات بالترتيب</h2>${steps(e.todo)}
 <h2>مثال وتنبيهات</h2><div class="cafe"><h4>في العيادة</h4><p>${e.ex}</p></div>${trap(e.traps)}
 ${t.length?`<h2>أهم المصطلحات</h2>${rows(t.map(x=>[x[0],x[1]]))}`:""}
 <h2>أدوات مساعدة</h2>${rows(e.tools)}`};
const srcOf=a=>a.c?ELS[MODS[a.m].id].find(e=>e.c===a.c):CON.find(c=>c[0]===a.id);
// كل موضوع في صفحة مستقلة
const artPage=(a,i)=>{const s=srcOf(a),m=MODS[a.m],p=ARTS[i-1],n=ARTS[i+1];
 return `<section class="view" id="v-${a.id}"><header class="hero th"><div class="read"><p class="crumb"><a href="#${m.id}"><bdi>${m.en}</bdi></a></p><h1>${title(a)}</h1>${a.c?`<p>${s.q}</p>`:""}</div></header>
 <article class="read" id="${a.id}">${a.c?elem(s):s[2].map(block).join("")}${foot(a.id)}
 <nav class="ends" aria-label="التنقل بين المواضيع">${p?`<a href="#${p.id}">السابق<span>${title(p)}</span></a>`:"<i></i>"}<a href="#${n?n.id:"quick"}">التالي<span>${n?title(n):"مراجعة سريعة"}</span></a></nav></article></section>`};

// دائرة مراحل المنهج في الصفحة الرئيسية
const node=(x,y,i)=>`<a href="#${MODS[i].id}"><circle cx="${x}" cy="${y}" r="55" class="n${i}"/><text x="${x}" y="${y}" class="nt">${MODS[i].en}</text><text x="${x}" y="${y+22}" class="np">${MODS[i].w}%</text></a>`;
$("loop").innerHTML=`<svg viewBox="0 0 440 440" direction="ltr" role="group" aria-label="دورة المنهج: LEARN ثم ALIGN ثم PERFORM ثم REVIEW، وغايتها Principled Performance"><defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 8 5 1 9" fill="none" stroke="#8fd3ff" stroke-width="1.6"/></marker></defs>
 <a href="#purpose"><circle cx="220" cy="220" r="86" class="mid"/><text x="220" y="215" class="ct">Principled</text><text x="220" y="240" class="ct">Performance</text></a>
 ${[0,90,180,270].map(a=>`<path d="M283 77 A156 156 0 0 1 363 157" transform="rotate(${a} 220 220)" class="arc" marker-end="url(#ar)"/>`).join("")}
 ${node(220,64,1)}${node(376,220,2)}${node(220,376,3)}${node(64,220,4)}</svg>`;
const list=k=>inMod(k).map(a=>`<a href="#${a.id}" data-link="${a.id}">${title(a)}</a>`).join("");
$("map").innerHTML=MODS.map((m,k)=>`<section><h3><a href="#${m.id}"><bdi>${m.en}</bdi></a><span>${m.w}%</span></h3><p>${m.q}</p>${list(k)}<p class="note" data-prog="${k}"></p></section>`).join("");
$("mods").innerHTML=MODS.map((m,k)=>`<section class="view" id="v-${m.id}"><header class="hero th"><div class="read"><p class="crumb">${m.w}% من أسئلة الاختبار</p><h1><bdi>${m.en}</bdi></h1><p>${m.q}</p></div></header>
 <div class="read"><p class="big lead">${m.intro}</p><h2>مواضيع الوحدة</h2><p class="note" data-prog="${k}"></p><div class="topics">${inMod(k).map(a=>`<a href="#${a.id}" data-link="${a.id}">${title(a)}${a.c?`<small>${srcOf(a).q}</small>`:""}</a>`).join("")}</div>
 <div class="row foot"><a class="btn" href="#${inMod(k)[0].id}">ابدأ الوحدة</a><button data-quiz="${k}">أسئلة الوحدة كاملة</button></div></div></section>`).join("")+ARTS.map(artPage).join("");
$("vs").innerHTML=VS.map(v=>`<a class="vs" href="#${v[3]}"><b><bdi>${v[0]}</bdi></b><b><bdi>${v[1]}</bdi></b><span>${v[2]}</span></a>`).join("");
$("nums").innerHTML=NUMS.map(n=>`<a class="num" href="#${n[3]}"><b>${n[0]}</b><span>${n[1]}</span><bdi>${n[2]}</bdi></a>`).join("");

// التنقل والتقدم
const PAGES=["home",...MODS.map(m=>m.id),"quick","terms","quiz"],NAMES={home:"الرئيسية",concepts:"المفاهيم",quick:"مراجعة سريعة",terms:"القاموس",quiz:"الأسئلة"};
let page="home";
const nav=()=>{$("nav").innerHTML=PAGES.map(p=>{const k=MODS.findIndex(m=>m.id===p);return `<a href="#${p}" ${p===page?'aria-current="page"':""}>${NAMES[p]||p.toUpperCase()}${k>=0&&full(k)?" ✓":""}</a>`}).join("")};
const marks=()=>{document.querySelectorAll("[data-read]").forEach(c=>c.checked=!!st.read[c.dataset.read]);
 document.querySelectorAll("[data-link]").forEach(a=>a.classList.toggle("did",!!st.read[a.dataset.link]));
 document.querySelectorAll("[data-prog]").forEach(p=>{const k=+p.dataset.prog;p.textContent=`أتممت ${readIn(k)} من ${inMod(k).length}`});
 const n=ARTS.filter(a=>st.read[a.id]).length;$("prog").textContent=n?`أتممت ${n} من ${ARTS.length} موضوعًا، ويُحفظ تقدمك في هذا المتصفح.`:"ضع علامة «فهمته» في نهاية كل موضوع لتتابع تقدمك.";nav()};
document.addEventListener("change",e=>{const i=e.target.dataset?.read;if(i){if(e.target.checked)st.read[i]=1;else delete st.read[i];save();marks()}});

// أداة النطاقات
const late=()=>{const v=+$("late").value,z=v<=20?["Appetite","التأخير ضمن النطاق المريح، ولا حاجة إلى أي تدخل."]:v<=60?["Tolerance","تجاوز التأخير النطاق المريح، لكنه ما زال ضمن ما خُطط له، فتعمل الضوابط المعدّة مسبقًا، مثل الاستعانة بمقاول بديل."]:["Capacity","تجاوز التأخير ما خُطط له واقترب من أقصى ما يمكن تحمّله، فتُفعَّل إجراءات الأزمات، مثل إعادة التفاوض على الإيجار وتوفير تمويل طارئ."];$("lateN").textContent=v;$("lateO").innerHTML=`<b>${z[0]}</b>${z[1]}`};
$("late").addEventListener("input",late);
// أداة أنواع الضوابط
const CT={y:[["Promote / Enable","يزيد احتمال وقوع حدث مرغوب، مثل تنظيم يوم فحص مجاني لطلاب المدرسة المجاورة."],["Detect","يكشف وقوع الحدث، مثل تقرير يُظهر زيادة الحجوزات من حي جديد."],["Compound / Accelerate","يزيد أثر النجاح، مثل إضافة فترة مسائية بعد زيادة الطلب ومكافأة من رشّح العيادة لغيره."]],n:[["Prevent / Deter","يقلل احتمال وقوع حدث غير مرغوب، مثل صيانة جهاز التعقيم قبل أن يتعطل."],["Detect","يكشف وقوع الحدث، مثل تنبيه تصدره ثلاجة المواد عند ارتفاع حرارتها."],["Correct / Recover","يوقف الضرر ثم يعيد الوضع إلى ما كان عليه، مثل إيقاف الجهاز المعطل ثم إصلاحه وإعادة تعقيم الأدوات."]]};
let want="n",when=0;
const ctl=()=>{const b=(id,a,cur,f)=>{$(id).replaceChildren(...a.map(([v,t])=>{const x=document.createElement("button");x.textContent=t;x.id=id+v;x.setAttribute("aria-pressed",v===cur);x.addEventListener("click",()=>{f(v);ctl();$(id+v).focus()});return x}))};
 b("want",[["y","حدث مرغوب"],["n","حدث غير مرغوب"]],want,v=>want=v);b("when",[[0,"قبل وقوعه"],[1,"عند وقوعه"],[2,"بعد وقوعه"]],when,v=>when=v);
 $("ctl").innerHTML=`<b><bdi>${CT[want][when][0]}</bdi></b>${CT[want][when][1]} <br>النوع: ${["Proactive، ويؤثر في Likelihood","Detective، ويكشف وقوع الحدث","Responsive، ويؤثر في Impact"][when]}`};

// القاموس
const norm=s=>s.toLowerCase().replace(/[ًٌٍَُِّْ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");
const terms=()=>{const f=norm($("find").value.trim()),r=TERMS.filter(t=>norm(t[0]+" "+t[1]).includes(f)).sort((a,b)=>a[0].localeCompare(b[0]));
 $("count").textContent=r.length?`عدد المصطلحات: ${r.length}`:"لم نجد مصطلحًا مطابقًا. جرّب كلمة أقصر.";
 $("terms").innerHTML=r.map(t=>`<div tabindex="0"><b>${t[0]}</b><span>${t[1]} <a href="#${t[2]}">الشرح</a></span></div>`).join("")};
$("find").addEventListener("input",terms);
$("hide").addEventListener("click",()=>{const h=$("terms").classList.toggle("hid");$("hide").setAttribute("aria-pressed",h);$("hide").textContent=h?"إظهار المعاني":"إخفاء المعاني";terms()});
const see=e=>e.target.closest("#terms div")?.classList.toggle("see");
$("terms").addEventListener("click",see);$("terms").addEventListener("keydown",e=>{if(e.key==="Enter")see(e)});

// البحث في الموقع كله
const flat=x=>typeof x==="string"?x:Array.isArray(x)?x.map(flat).join(" "):Object.values(x).map(flat).join(" ");
const INDEX=[...TERMS.map(t=>({id:t[2],h:t[0],p:t[1],s:norm(t[0]),x:norm(t[0]+" "+t[1]),k:"مصطلح"})),
 ...ARTS.map(a=>{const src=srcOf(a);return{id:a.id,h:name(a),p:a.c?src.idea:src[2].find(b=>typeof b==="string"),s:norm(name(a)),x:norm(flat([src,WHY[a.id]||"",CHECK[a.id]])),k:"شرح"}}),
 ...VS.map(v=>({id:v[3],h:v[0]+" / "+v[1],p:v[2],s:norm(v[0]+" "+v[1]),x:norm(flat(v)),k:"مقارنة"}))];
const find=()=>{const f=norm($("sq").value.trim());if(f.length<2){$("sres").innerHTML="";return}
 const r=INDEX.map(o=>[o,o.s===f?4:o.s.startsWith(f)?3:o.s.includes(f)?2:o.x.includes(f)?1:0]).filter(o=>o[1]).sort((a,b)=>b[1]-a[1]).slice(0,14);
 $("sres").innerHTML=r.length?r.map(([o])=>`<a href="#${o.id}"><small>${o.k}</small><b><bdi>${o.h}</bdi></b><span>${o.p}</span></a>`).join(""):"<p>لم نجد نتائج مطابقة. جرّب كلمة أقصر أو اكتب المصطلح بالإنجليزية.</p>"};
const panel=o=>{$("spanel").hidden=!o;$("sbtn").setAttribute("aria-expanded",o);if(o)$("sq").focus()};
$("sbtn").addEventListener("click",()=>panel($("spanel").hidden));$("sq").addEventListener("input",find);
$("sres").addEventListener("click",e=>{if(e.target.closest("a"))panel(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("spanel").hidden){panel(false);$("sbtn").focus()}});

// الأسئلة: تدريب أو محاكاة
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const all=QS.map((_,i)=>i),LIMIT=7200;
const good=q=>q&&q.v===2&&Array.isArray(q.ids)&&q.ids.length&&q.ids.every(i=>QS[i]&&q.ord[i])&&q.ans&&q.flag;
let q=good(st.quiz)?st.quiz:null,ask=null;
const start=(m,ids,exam)=>{q={v:2,m,exam:!!exam,at:0,ans:{},flag:{},ids:shuf(ids),ord:{},t0:Date.now(),done:false};q.ids.forEach(i=>q.ord[i]=shuf([0,1,2,3]));ask=null;draw()};
const byMod=m=>start(m,all.filter(i=>m<0||QS[i][0]===m)),byArt=id=>start(id,all.filter(i=>QS[i][4]===id));
const mock=()=>start("exam",MODS.flatMap((m,k)=>shuf(all.filter(i=>QS[i][0]===k)).slice(0,m.w)),true);
const btn=(t,f,c)=>{const b=document.createElement("button");b.textContent=t;b.className=c||"";b.addEventListener("click",f);return b};
const P=(t,c)=>{const p=document.createElement("p");p.textContent=t;p.className=c||"";return p};
const link=id=>{const a=document.createElement("a");a.href="#"+id;a.textContent="راجع: "+name(ARTS.find(x=>x.id===id));return a};
const left=()=>Math.max(0,LIMIT-Math.floor((Date.now()-q.t0)/1000)),clock=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
const ok=i=>q.ans[i]===0,answered=()=>Object.keys(q.ans).length;
// يطلب تأكيدًا قبل ترك محاكاة لم تنته
const guard=f=>{if(q.exam&&!q.done&&answered()){ask={t:"ستُحذف إجاباتك في الاختبار التجريبي الحالي. هل تريد المتابعة؟",f};draw()}else f()};
const finish=()=>{q.done=true;q.used=LIMIT-left();if(q.exam){(st.hist=st.hist||[]).push({d:new Date().toLocaleDateString("ar-SA-u-ca-gregory-nu-latn"),r:q.ids.filter(ok).length});st.hist=st.hist.slice(-10)}ask=null;draw();scrollTo(0,0)};
function draw(){st.quiz=q;save();
 $("pick").replaceChildren(...[["exam","اختبار تجريبي (100 سؤال)"],[-1,"كل الأسئلة"],...MODS.map((m,i)=>[i,NAMES[m.id]||m.en])].map(([v,t])=>{const b=btn(t,()=>guard(()=>v==="exam"?mock():byMod(v)));b.setAttribute("aria-pressed",q.m===v);return b}));
 const c=$("card");c.replaceChildren();
 if(ask){const d=document.createElement("div"),r=document.createElement("div");d.className="ask-box";r.className="row";r.append(btn("نعم",()=>{const f=ask.f;ask=null;f()},"on"),btn("لا",()=>{ask=null;draw()}));d.append(P(ask.t),r);c.append(d)}
 q.done||q.at>=q.ids.length?result(c):question(c)}
function result(c){const row=document.createElement("div"),n=q.ids.length,r=q.ids.filter(ok).length,bad=q.ids.filter(i=>!ok(i));row.className="row";
 c.append(P(Math.round(r/n*100)+"%","score"),P(`عدد الإجابات الصحيحة: ${r} من ${n}. `+(q.exam?`المدة بالدقائق: ${Math.round(q.used/60)}. درجة النجاح في الاختبار الفعلي 70.`:"")));
 if(q.exam)c.append(P(r>=85?"نتيجة ممتازة، ويكفيك الآن أن تراجع أخطاءك.":r>=70?"تجاوزت درجة النجاح بهامش بسيط. راجع الوحدات التي كانت نتيجتك فيها أقل، ثم أعد الاختبار التجريبي.":"لم تبلغ درجة النجاح بعد. راجع شرح الوحدات التي كانت نتيجتك فيها أقل قبل أن تعيد الاختبار التجريبي.","big"));
 MODS.forEach((m,k)=>{const x=q.ids.filter(i=>QS[i][0]===k);if(!x.length)return;const g=x.filter(ok).length,d=document.createElement("div"),i=document.createElement("i");d.className="bar thick";i.style.width=g/x.length*100+"%";d.append(i);c.append(P(`\u200f${m.en}:\u200f ${g} من ${x.length}`,"blab"),d)});
 if(bad.length)row.append(btn(`إعادة الأسئلة الخاطئة (${bad.length})`,()=>start(q.m==="exam"?-1:q.m,bad),"on"));
 row.append(btn("ابدأ من جديد",()=>q.exam?mock():typeof q.m==="string"?byArt(q.m):byMod(q.m)));c.append(row);
 if(q.exam&&st.hist?.length>1)c.append(P("محاولاتك: "+st.hist.map(h=>`${h.d}: ${h.r}`).join("، "),"note"));
 if(bad.length){const h=document.createElement("h2");h.className="sec";h.textContent="مراجعة الأخطاء";c.append(h,...bad.map(i=>{const Q=QS[i],d=document.createElement("div");d.className="rev";d.append(P(Q[1],"en b"),P(q.ans[i]===undefined?"لم تُجب عن هذا السؤال":"✗ "+Q[2][q.ans[i]],q.ans[i]===undefined?"no":"en no"),P("✓ "+Q[2][0],"en ok"),P(Q[3]),link(Q[4]));return d}))}}
function question(c){const i=q.ids[q.at],Q=QS[i],a=q.ans[i],show=!q.exam&&a!==undefined,bar=document.createElement("div"),f=document.createElement("i"),row=document.createElement("div"),info=document.createElement("div");
 bar.className="bar";f.style.width=answered()/q.ids.length*100+"%";bar.append(f);info.className="row info";row.className="row";
 info.append(P(`السؤال ${q.at+1} من ${q.ids.length}`+(q.exam?`، أجبت عن ${answered()}`:""),"note"));
 if(q.exam){const t=P(clock(left()),"clock");t.id="clock";info.append(t)}
 c.append(bar,info,P(Q[1],"ask en"));
 q.ord[i].forEach((o,k)=>{const b=btn("ABCD"[k]+". "+Q[2][o],()=>{q.ans[i]=o;draw();$(q.exam?"o"+k:"nextq").focus({preventScroll:true})},"opt");b.id="o"+k;if(q.exam)b.setAttribute("aria-pressed",a===o);if(show){b.disabled=true;if(o===0){b.classList.add("ok");b.textContent+=" ✓"}else if(o===a){b.classList.add("no");b.textContent+=" ✗"}}c.append(b)});
 if(show){const w=P((a===0?"إجابة صحيحة. ":"إجابة غير صحيحة. ")+Q[3]+" ","why");w.append(link(Q[4]));c.append(w)}
 const last=q.at+1>=q.ids.length;
 if(q.exam){const go=d=>{q.at+=d;draw()},p=btn("السابق",()=>go(-1)),n=btn("التالي",()=>go(1),"on"),g=btn(q.flag[i]?"إزالة العلامة":"تعليم للمراجعة",()=>{if(q.flag[i])delete q.flag[i];else q.flag[i]=1;draw()});
  p.disabled=!q.at;n.disabled=last;g.setAttribute("aria-pressed",!!q.flag[i]);
  row.append(p,n,g,btn("إنهاء الاختبار",()=>{const m=q.ids.length-answered();if(m){ask={t:`عدد الأسئلة التي لم تُجب عنها: ${m}، وستُحسب إجاباتها خاطئة. هل تريد إنهاء الاختبار الآن؟`,f:finish};draw();$("card").scrollIntoView({block:"center"})}else finish()}));
  const pad=document.createElement("div");pad.className="padq";q.ids.forEach((x,k)=>{const b=btn(k+1,()=>{q.at=k;draw()},(q.ans[x]!==undefined?"has ":"")+(q.flag[x]?"flag ":"")+(k===q.at?"cur":""));b.setAttribute("aria-label",`السؤال ${k+1}`);pad.append(b)});c.append(row,pad)}
 else if(show){const n=btn(last?"عرض النتيجة":"السؤال التالي",()=>{if(last)finish();else{q.at++;draw()}},"on");n.id="nextq";row.append(n);c.append(row)}}
setInterval(()=>{if(q.exam&&!q.done){const t=left();if($("clock"))$("clock").textContent=clock(t);if(!t)finish()}},1000);

document.addEventListener("click",e=>{const z=e.target.closest("[data-quiz]"),a=e.target.closest("[data-art]");
 if(z){guard(()=>byMod(+z.dataset.quiz));location.hash="quiz"}if(a){guard(()=>byArt(a.dataset.art));location.hash="quiz"}});
function route(){const h=location.hash.slice(1),t=h?$(h):null,v=PAGES.includes(h)?h:t?.closest(".view")?.id.slice(2)||"home",art=ARTS.find(a=>a.id===v);page=art?MODS[art.m].id:v;
 document.querySelectorAll(".view").forEach(s=>s.hidden=s.id!=="v-"+v);nav();
 const cur=$("nav").querySelector("[aria-current]");$("nav").scrollLeft+=cur.getBoundingClientRect().left-$("nav").getBoundingClientRect().left-60;
 if(t&&!art&&v!==h)t.scrollIntoView();else scrollTo(0,0)}
$("byname").textContent=AUTHOR.name;
if(/^https:\/\/([a-z]+\.)?linkedin\.com\//.test(AUTHOR.linkedin)){$("byli").href=AUTHOR.linkedin;$("byli").hidden=false}
if(/^https:\/\/t\.me\//.test(AUTHOR.telegram)){$("bytg").href=AUTHOR.telegram;$("bytg").hidden=false}
late();ctl();terms();q?draw():byMod(-1);marks();addEventListener("hashchange",route);route();
}
