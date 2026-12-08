"use strict";

const STORE_KEY = "deenDailyTrackerV4";
const PRAYERS = ["فجر", "ظہر", "عصر", "مغرب", "عشاء"];
const ROUTINES = { morning:["سورۃ یٰسین", "صبح کے اذکار", "قرآن پاک کی تلاوت"], night:["سورۃ الملک", "سورۃ الواقعہ", "رات کے اذکار", "سونے کی دعائیں"], extra:["استغفار", "صدقہ", "والدین کی خدمت", "اخلاق اور زبان کی حفاظت", "درود شریف"], friday:["سورۃ الکہف"] };
const AZKAR = {
 morning:[
  ["آیت الکرسی", "سورۃ البقرۃ 2:255", 1],
  ["سورۃ الاخلاص، الفلق، الناس", "سنن ابی داؤد 5082؛ جامع ترمذی 3575", 3],
  ["سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ", "صحیح مسلم 2692", 100],
  ["سید الاستغفار", "صحیح البخاری 6306", 1],
  ["أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلّٰهِ", "صحیح مسلم 2723 میں صبح و شام کے اذکار", 1]
 ],
 evening:[
  ["آیت الکرسی", "سورۃ البقرۃ 2:255", 1],
  ["سورۃ الاخلاص، الفلق، الناس", "سنن ابی داؤد 5082؛ جامع ترمذی 3575", 3],
  ["أَعُوذُ بِكَلِمَاتِ اللّٰهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", "صحیح مسلم 2708", 3],
  ["سید الاستغفار", "صحیح البخاری 6306", 1],
  ["أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلّٰهِ", "صحیح مسلم 2723 میں صبح و شام کے اذکار", 1]
 ]
};
const NAMES = [
["الرَّحْمَٰنُ","نہایت مہربان"],["الرَّحِيمُ","بہت رحم فرمانے والا"],["الْمَلِكُ","حقیقی بادشاہ"],["الْقُدُّوسُ","نہایت پاک"],["السَّلَامُ","سلامتی دینے والا"],["الْمُؤْمِنُ","امن دینے والا"],["الْمُهَيْمِنُ","نگہبان"],["الْعَزِيزُ","غالب"],["الْجَبَّارُ","زبردست"],["الْمُتَكَبِّرُ","بڑائی والا"],
["الْخَالِقُ","پیدا کرنے والا"],["الْبَارِئُ","وجود دینے والا"],["الْمُصَوِّرُ","صورت بنانے والا"],["الْغَفَّارُ","بہت بخشنے والا"],["الْقَهَّارُ","سب پر غالب"],["الْوَهَّابُ","بہت عطا کرنے والا"],["الرَّزَّاقُ","رزق دینے والا"],["الْفَتَّاحُ","کھولنے والا"],["الْعَلِيمُ","سب کچھ جاننے والا"],["الْقَابِضُ","روکنے والا"],
["الْبَاسِطُ","کشادگی دینے والا"],["الْخَافِضُ","پست کرنے والا"],["الرَّافِعُ","بلند کرنے والا"],["الْمُعِزُّ","عزت دینے والا"],["الْمُذِلُّ","ذلت دینے والا"],["السَّمِيعُ","سب سننے والا"],["الْبَصِيرُ","سب دیکھنے والا"],["الْحَكَمُ","فیصلہ کرنے والا"],["الْعَدْلُ","انصاف کرنے والا"],["اللَّطِيفُ","باریک بین و مہربان"],
["الْخَبِيرُ","باخبر"],["الْحَلِيمُ","بردبار"],["الْعَظِيمُ","عظمت والا"],["الْغَفُورُ","بخشنے والا"],["الشَّكُورُ","قدر دان"],["الْعَلِيُّ","بلند مرتبہ"],["الْكَبِيرُ","بہت بڑا"],["الْحَفِيظُ","حفاظت کرنے والا"],["الْمُقِيتُ","قوت دینے والا"],["الْحَسِيبُ","حساب لینے والا"],
["الْجَلِيلُ","جلال والا"],["الْكَرِيمُ","کرم کرنے والا"],["الرَّقِيبُ","نگہبان"],["الْمُجِيبُ","دعا قبول کرنے والا"],["الْوَاسِعُ","وسعت والا"],["الْحَكِيمُ","حکمت والا"],["الْوَدُودُ","محبت کرنے والا"],["الْمَجِيدُ","بزرگی والا"],["الْبَاعِثُ","اٹھانے والا"],["الشَّهِيدُ","گواہ"],
["الْحَقُّ","برحق"],["الْوَكِيلُ","کارساز"],["الْقَوِيُّ","قوت والا"],["الْمَتِينُ","مضبوط"],["الْوَلِيُّ","دوست و مددگار"],["الْحَمِيدُ","تعریف کے لائق"],["الْمُحْصِي","شمار کرنے والا"],["الْمُبْدِئُ","پہلی بار پیدا کرنے والا"],["الْمُعِيدُ","دوبارہ پیدا کرنے والا"],["الْمُحْيِي","زندگی دینے والا"],
["الْمُمِيتُ","موت دینے والا"],["الْحَيُّ","ہمیشہ زندہ"],["الْقَيُّومُ","سب کو قائم رکھنے والا"],["الْوَاجِدُ","پانے والا"],["الْمَاجِدُ","بزرگی والا"],["الْوَاحِدُ","ایک"],["الصَّمَدُ","بے نیاز"],["الْقَادِرُ","قدرت والا"],["الْمُقْتَدِرُ","کامل اقتدار والا"],["الْمُقَدِّمُ","آگے کرنے والا"],
["الْمُؤَخِّرُ","پیچھے کرنے والا"],["الْأَوَّلُ","سب سے پہلا"],["الْآخِرُ","سب کے بعد"],["الظَّاهِرُ","ظاہر"],["الْبَاطِنُ","پوشیدہ"],["الْوَالِي","مالک و حاکم"],["الْمُتَعَالِي","بلند و برتر"],["الْبَرُّ","احسان کرنے والا"],["التَّوَّابُ","توبہ قبول کرنے والا"],["الْمُنْتَقِمُ","انصاف کے ساتھ بدلہ لینے والا"],
["الْعَفُوُّ","معاف کرنے والا"],["الرَّؤُوفُ","نہایت شفقت والا"],["مَالِكُ الْمُلْكِ","بادشاہی کا مالک"],["ذُو الْجَلَالِ وَالْإِكْرَامِ","جلال و بزرگی والا"],["الْمُقْسِطُ","انصاف قائم کرنے والا"],["الْجَامِعُ","جمع کرنے والا"],["الْغَنِيُّ","بے نیاز"],["الْمُغْنِي","غنی کرنے والا"],["الْمَانِعُ","روکنے والا"],["الضَّارُّ","حکمت سے ضرر کا مالک"],
["النَّافِعُ","نفع دینے والا"],["النُّورُ","نور"],["الْهَادِي","ہدایت دینے والا"],["الْبَدِيعُ","بے مثال پیدا کرنے والا"],["الْبَاقِي","ہمیشہ باقی"],["الْوَارِثُ","سب کا وارث"],["الرَّشِيدُ","راہ دکھانے والا"],["الْمُعْطِي","عطا فرمانے والا"],["الصَّبُورُ","بہت صبر والا"]
];
let state = loadState(), chart = null, activeZikrTab = "morning", deferredInstall = null;
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function dateDayNumber(key){return Number(key.slice(-2))||1}
function loadState(){
 const base={profile:{name:"",city:"Rawalpindi",country:"Pakistan"},days:{},tasbeeh:0,theme:"light",quranGoal:5};
 try{const saved=JSON.parse(localStorage.getItem(STORE_KEY));if(saved&&saved.days)return {...base,...saved,profile:{...base.profile,...(saved.profile||{})}}}catch{}
 // Import earlier v3 localStorage history instead of abandoning existing daily records.
 try{const old=JSON.parse(localStorage.getItem("roznamcha")||"{}");for(const [date,entry] of Object.entries(old)){const d={prayers:{},morning:{},night:{},azkar:{},quran:{pages:0,ref:""},note:entry.notes||"",customTasks:[]};PRAYERS.forEach(p=>d.prayers[p]=!!entry[p]);const morningNames=["صبح کے اذکار","قرآن پاک کی تلاوت","سورۃ یٰسین","اشراق"],nightNames=["شام کے اذکار","رات کے اذکار","سورۃ الملک","سورۃ الواقعہ","سونے کی دعائیں"];morningNames.forEach((n,i)=>d.morning[i]=!!entry[n]);nightNames.forEach((n,i)=>d.night[i]=!!entry[n]);for(const [k,v] of Object.entries(entry)){if(typeof v==="boolean"&&!PRAYERS.includes(k)&&!morningNames.includes(k)&&!nightNames.includes(k))d.customTasks.push({name:k,done:v})}base.days[date]=d}if(Object.keys(base.days).length)localStorage.setItem(STORE_KEY,JSON.stringify(base))}catch{}
 return base;
}
function dayData(key=today()){if(!state.days[key])state.days[key]={prayers:{},morning:{},night:{},extra:{},friday:{},azkar:{},quran:{pages:0,ref:""},note:"",customTasks:[]};if(!state.days[key].customTasks)state.days[key].customTasks=[];if(!state.days[key].quran)state.days[key].quran={pages:0,ref:""};if(!state.days[key].prayers)state.days[key].prayers={};if(!state.days[key].morning)state.days[key].morning={};if(!state.days[key].night)state.days[key].night={};if(!state.days[key].extra)state.days[key].extra={};if(!state.days[key].friday)state.days[key].friday={};if(!state.days[key].azkar)state.days[key].azkar={};return state.days[key]}
function persist(){localStorage.setItem(STORE_KEY,JSON.stringify(state));localStorage.setItem(STORE_KEY+"_updated",String(Date.now()));updateMonthlyChart();updatePrayerProgress();updateHomeSummary()}
function el(id){return document.getElementById(id)}
function toast(message){const node=el("shareToast");if(node){node.textContent=message;node.classList.add("show");setTimeout(()=>node.classList.remove("show"),2600)}else console.info(message);}
function isFriday(key=el("datePicker")?.value||today()){return new Date(key+"T12:00:00").getDay()===5}
function activePrayerNames(key=el("datePicker")?.value||today()){return isFriday(key)?[...PRAYERS,"نمازِ جمعہ"]:PRAYERS}
function renderPrayerChecklist(){const names=activePrayerNames();el("prayerChecklist").innerHTML=names.map(p=>`<div class="check-row prayer-row"><input type="checkbox" data-prayer="${p}"><span>${p}</span><select class="prayer-status" data-prayer-status="${p}" aria-label="${p} کی ادائیگی"><option value="باجماعت">باجماعت</option><option value="اکیلے">اکیلے</option><option value="قضا">قضا</option><option value="ادا نہیں ہوئی">ادا نہیں ہوئی</option></select></div>`).join("");el("prayerChecklist").querySelectorAll("input").forEach(input=>input.addEventListener("change",()=>{dayData(el("datePicker").value).prayers[input.dataset.prayer]=input.checked;persist()}));el("prayerChecklist").querySelectorAll("select").forEach(select=>select.addEventListener("change",()=>{const d=dayData(el("datePicker").value);d.prayerStatus=d.prayerStatus||{};d.prayerStatus[select.dataset.prayerStatus]=select.value;persist()}));}
function loadDay(){const key=el("datePicker").value||today(),d=dayData(key);renderPrayerChecklist();el("prayerChecklist").querySelectorAll("input").forEach(i=>i.checked=!!d.prayers[i.dataset.prayer]);el("prayerChecklist").querySelectorAll("select").forEach(i=>i.value=d.prayerStatus?.[i.dataset.prayerStatus]||"باجماعت");el("quranPages").value=d.quran.pages||0;el("quranGoal").value=state.quranGoal||5;el("quranRef").value=d.quran.ref||"";el("quranSummary").textContent=`آج کی تلاوت: ${d.quran.pages||0} صفحات`;el("dailyNote").value=d.note||"";el("dayNumber").value=d.dayNumber||dateDayNumber(key);renderRoutines();renderAzkar();renderCustomTasks();updatePrayerProgress();updateStreak();updateHomeSummary();}
function updatePrayerProgress(){const key=el("datePicker")?.value||today(),d=dayData(key),names=activePrayerNames(key),done=names.filter(p=>d.prayers[p]).length,pct=Math.round(done/names.length*100);el("prayerPercent").textContent=pct+"%";el("prayerProgress").style.width=pct+"%";}
function renderRoutines(){if(el("fridayBlock"))el("fridayBlock").hidden=!isFriday();for(const group of ["morning","night","friday","extra"]){el(group+"Routines").innerHTML=ROUTINES[group].map((r,i)=>`<label class="check-row"><input type="checkbox" data-routine="${group}" data-index="${i}"><span>${r}</span></label>`).join("");el(group+"Routines").querySelectorAll("input").forEach(i=>{i.checked=!!dayData(el("datePicker").value)[group][i.dataset.index];i.addEventListener("change",()=>{dayData(el("datePicker").value)[group][i.dataset.index]=i.checked;persist()})})}}
function renderAzkar(){const d=dayData(el("datePicker").value);el("azkarList").innerHTML=AZKAR[activeZikrTab].map((z,i)=>{const key=activeZikrTab+"-"+i;return `<div class="zikr"><div><p>${z[0]}</p><small>تعداد: ${z[2]} · حوالہ: ${z[1]}</small></div><input aria-label="ذکر مکمل" type="checkbox" data-zikr="${key}" ${d.azkar[key]?"checked":""}></div>`}).join("");el("azkarList").querySelectorAll("input").forEach(i=>i.addEventListener("change",()=>{dayData(el("datePicker").value).azkar[i.dataset.zikr]=i.checked;persist()}));}

function renderCustomTasks(){const d=dayData(el("datePicker").value);el("customTasks").innerHTML=(d.customTasks||[]).map((t,i)=>`<label class="check-row"><input type="checkbox" data-custom="${i}" ${t.done?"checked":""}><span>${escapeHtml(t.name)}</span><button type="button" class="small-btn" data-remove="${i}">حذف</button></label>`).join("");el("customTasks").querySelectorAll("[data-custom]").forEach(c=>c.addEventListener("change",()=>{d.customTasks[Number(c.dataset.custom)].done=c.checked;persist()}));el("customTasks").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{d.customTasks.splice(Number(b.dataset.remove),1);renderCustomTasks();persist()}))}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function updateStreak(){const dates=Object.keys(state.days).sort().reverse();let cursor=new Date(today()+"T12:00:00"),streak=0;const latest=dates[0];if(latest!==today()){const d=dayData(today());if(!PRAYERS.some(p=>d.prayers?.[p])&&!Object.values(d.morning||{}).some(Boolean)&&!Object.values(d.night||{}).some(Boolean)){cursor.setDate(cursor.getDate()-1)}}for(let i=0;i<370;i++){const k=`${cursor.getFullYear()}-${String(cursor.getMonth()+1).padStart(2,"0")}-${String(cursor.getDate()).padStart(2,"0")}`,d=state.days[k];if(!d)break;const done=PRAYERS.some(p=>d.prayers?.[p])||Object.values(d.morning||{}).some(Boolean)||Object.values(d.night||{}).some(Boolean)||Object.values(d.extra||{}).some(Boolean)||(d.customTasks||[]).some(t=>t.done);if(!done)break;streak++;cursor.setDate(cursor.getDate()-1)}el("streakBox").textContent=`🔥 مسلسل دن: ${streak} · اللہ استقامت عطا فرمائے`}
function renderNames(filter=""){el("namesGrid").innerHTML=NAMES.map((n,i)=>({n,i})).filter(x=>(x.n[0]+x.n[1]).includes(filter)).map(x=>`<div class="name-card"><small>${x.i+1}</small><b>${x.n[0]}</b><span>${x.n[1]}</span></div>`).join("");}
function renderProfile(){el("profileName").value=state.profile.name||"";el("city").value=state.profile.city||"Rawalpindi";el("country").value=state.profile.country||"Pakistan";el("welcomeLine").textContent=state.profile.name?`${state.profile.name}، اپنے روزانہ معمول کو ترتیب دیں`:"اپنے روزانہ معمول کو ترتیب دیں";}
async function loadPrayerTimes(){const city=encodeURIComponent(state.profile.city||"Rawalpindi"),country=encodeURIComponent(state.profile.country||"Pakistan");el("prayerLocation").textContent=`${state.profile.city||"Rawalpindi"}، ${state.profile.country||"Pakistan"}`;try{const res=await fetch(`https://api.aladhan.com/v1/timingsByCity/${today()}?city=${city}&country=${country}&method=1`);if(!res.ok)throw Error("Prayer API");const json=await res.json();if(json.code!==200)throw Error("Prayer data");const times=json.data.timings;const keys=["Fajr","Dhuhr","Asr","Maghrib","Isha"];el("prayerTimes").innerHTML=keys.map(k=>`<div class="time-item"><b>${({Fajr:"فجر",Dhuhr:"ظہر",Asr:"عصر",Maghrib:"مغرب",Isha:"عشاء"})[k]}</b>${times[k]}</div>`).join("");state._prayerTimes=keys.map(k=>({name:({Fajr:"فجر",Dhuhr:"ظہر",Asr:"عصر",Maghrib:"مغرب",Isha:"عشاء"})[k],time:times[k]}));countdown();}catch(e){el("prayerTimes").innerHTML="<p>نماز کے اوقات حاصل نہیں ہو سکے۔ شہر/ملک اور انٹرنیٹ چیک کریں۔</p>";el("nextPrayer").textContent="اوقات دستیاب نہیں";}}
function countdown(){if(!state._prayerTimes)return;const now=new Date();let upcoming=state._prayerTimes.map(p=>{const [h,m]=p.time.split(":").map(Number),d=new Date();d.setHours(h,m,0,0);return { ...p,date:d }}).find(p=>p.date>now);if(!upcoming){const p=state._prayerTimes[0], [h,m]=p.time.split(":").map(Number),d=new Date();d.setDate(d.getDate()+1);d.setHours(h,m,0,0);upcoming={...p,date:d}}const ms=upcoming.date-now,hh=Math.floor(ms/3600000),mm=Math.floor(ms%3600000/60000),ss=Math.floor(ms%60000/1000);el("nextPrayer").textContent=`اگلی نماز: ${upcoming.name} · باقی وقت ${hh} گھنٹے ${mm} منٹ ${ss} سیکنڈ`;}
function setHijri(){const now=new Date();try{el("hijriDate").textContent=new Intl.DateTimeFormat("ur-PK-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(now)}catch{el("hijriDate").textContent=new Intl.DateTimeFormat("en-u-ca-islamic",{dateStyle:"full"}).format(now)}el("gregorianDate").textContent=new Intl.DateTimeFormat("ur-PK",{dateStyle:"full"}).format(now);}
async function loadAyah(){const number=Math.floor((Date.now()/86400000))%6236+1;el("dailyAyah").textContent="آیت لوڈ ہو رہی ہے...";try{const r=await fetch(`https://api.alquran.cloud/v1/ayah/${number}/editions/quran-uthmani,ur.jalandhry,en.sahih`);const j=await r.json();if(j.code!==200)throw Error();const a=j.data;el("dailyAyah").innerHTML=`<div class="ayah-ar" dir="rtl">${a[0].text}</div><div class="ayah-tr">${a[1].text}</div><small>${a[0].surah.name} · آیت ${a[0].numberInSurah}</small><div class="muted" dir="ltr">${a[2].text}</div><small>ماخذ: القرآن الكريم · AlQuran Cloud</small>`;if(el("quranAyahCopy"))el("quranAyahCopy").textContent=`${a[0].surah.name} · آیت ${a[0].numberInSurah} — ہوم اسکرین پر مکمل آیت موجود ہے۔`;}catch{el("dailyAyah").textContent="آج کی آیت لوڈ نہیں ہو سکی۔ انٹرنیٹ کنکشن چیک کریں۔"}}
function renderTasbeeh(){el("tasbeehCount").textContent=state.tasbeeh||0;el("tasbeehPhrase").textContent=el("tasbeehSelect").value;}
function monthRecords(){const prefix=today().slice(0,7);return Object.entries(state.days).filter(([k])=>k.startsWith(prefix)).sort(([a],[b])=>a.localeCompare(b));}
function updateMonthlyChart(){const canvas=el("monthlyChart");if(!canvas||!window.Chart)return;const rows=monthRecords(),labels=rows.map(([k])=>k.slice(-2)),values=rows.map(([,d])=>Math.round(activePrayerNames(k).filter(p=>d.prayers?.[p]).length/activePrayerNames(k).length*100));if(chart)chart.destroy();chart=new Chart(canvas,{type:"bar",data:{labels,datasets:[{label:"نماز کی تکمیل (%)",data:values,borderRadius:6,backgroundColor:"#0f766e"}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,max:100,ticks:{callback:v=>v+"%"}}}}});}
function makeReport(dateKey=el("datePicker").value||today()){
 const d=dayData(dateKey),date=new Date(dateKey+"T12:00:00"),dayNames=["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],formatted=new Intl.DateTimeFormat("ur-PK",{day:"numeric",month:"long",year:"numeric"}).format(date),day=dayNames[date.getDay()];
 let done=0,total=0;const prayerRows=[],routineRows=[];
 const add=(target,name,isDone)=>{target.push(`${isDone?"✅":"❌"} ${name}`);total++;if(isDone)done++};
 const lines=[`*🟠 روزانہ دینی معمول — دن ${String(d.dayNumber||date.getDate()).padStart(2,"0")}*`,`📅 تاریخ: ${formatted}`,`📆 دن: ${day}`,"","*🟠 فرائض / نمازیں*"];
 activePrayerNames(dateKey).forEach(p=>{const yes=!!d.prayers[p],status=d.prayerStatus?.[p]||"باجماعت";add(prayerRows,`${p} — ${status}`,yes)});
 lines.push(...prayerRows,"","*📖 تلاوت اور معمولات*");
 ROUTINES.morning.forEach((name,i)=>add(routineRows,name,!!d.morning[i]));
 ROUTINES.night.forEach((name,i)=>add(routineRows,name,!!d.night[i]));
 if(isFriday(dateKey))ROUTINES.friday.forEach((name,i)=>add(routineRows,name,!!d.friday?.[i]));
 ROUTINES.extra.forEach((name,i)=>add(routineRows,name,!!d.extra?.[i]));
 (d.customTasks||[]).forEach(t=>add(routineRows,t.name,!!t.done));
 lines.push(...routineRows,"","*⭐ آج کی کارکردگی*");
 const pct=total?Math.round(done/total*100):0,stars=pct>=90?5:pct>=70?4:pct>=50?3:pct>=30?2:pct>0?1:0;
 lines.push(`درجہ بندی: ${"★".repeat(stars)}${"☆".repeat(5-stars)}`,`مکمل معمولات: ${done}/${total}`,`کارکردگی: ${pct}%`);
 if(d.quran?.pages)lines.push(`قرآن کی تلاوت: ${d.quran.pages} صفحات`);
 if(d.note?.trim())lines.push("","*📝 آج کا نوٹ*",d.note.trim());
 lines.push("","اللہ تعالیٰ ہماری عبادات قبول فرمائے۔ آمین 🤲");return lines.join("\n");
}
function makeWeeklyReport(){const lines=["*📊 ہفتہ وار رپورٹ — روزانہ دینی معمول*",""];for(let i=6;i>=0;i--){const date=new Date();date.setDate(date.getDate()-i);const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;if(state.days[key])lines.push(makeReport(key));else lines.push(`📅 ${key} — کوئی ریکارڈ نہیں`);lines.push("","────────────","")}return lines.join("\n")}
function exportPDF(){const report=makeReport(),w=window.open("","_blank");if(!w){alert("براہ کرم پاپ اپ کی اجازت دیں، پھر دوبارہ کوشش کریں۔");return}w.document.write(`<!doctype html><html lang="ur" dir="rtl"><meta charset="utf-8"><title>روزانہ دینی معمول کی رپورٹ</title><style>body{font-family:Tahoma,Arial;padding:30px;line-height:2}pre{white-space:pre-wrap;font-family:inherit;direction:rtl;text-align:right}</style><h1>روزانہ دینی معمول کی رپورٹ</h1><pre>${report.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</pre><script>window.onload=()=>window.print()<\/script></html>`);w.document.close();}
function setTheme(){document.body.classList.toggle("dark",state.theme==="dark");el("themeBtn").innerHTML=state.theme==="dark"?'<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#icon-sun"></use></svg>':'<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#icon-moon"></use></svg>';}
function saveDay(){const d=dayData(el("datePicker").value);d.note=el("dailyNote").value;d.dayNumber=Number(el("dayNumber").value)||1;d.quran.pages=Number(el("quranPages").value)||0;d.quran.ref=el("quranRef").value;state.quranGoal=Number(el("quranGoal").value)||5;localStorage.setItem(STORE_KEY+"_updated",String(Date.now()));persist();toast("آج کا ریکارڈ محفوظ ہو گیا۔")}

// الگ الگ موبائل ایپ اسکرینز
function showAppPage(page){
 document.querySelectorAll('.app-page').forEach(x=>x.classList.toggle('active',x.dataset.page===page));
 document.querySelectorAll('.nav-btn').forEach(x=>x.classList.toggle('active',x.dataset.target===page));
 localStorage.setItem('deenDailyActivePage',page);window.scrollTo({top:0,behavior:'smooth'});
 if(page==='reports')updateMonthlyChart();if(page==='home')updateHomeSummary();
}
document.querySelectorAll('.nav-btn').forEach(b=>b.addEventListener('click',()=>showAppPage(b.dataset.target)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showAppPage(b.dataset.go)));
const lastPage=localStorage.getItem('deenDailyActivePage');if(lastPage&&document.querySelector(`.app-page[data-page="${lastPage}"]`))showAppPage(lastPage);
function updateHomeSummary(){
 const key=el('datePicker')?.value||today(),d=dayData(key),prayers=activePrayerNames(key),done=prayers.filter(p=>d.prayers?.[p]).length;
 const routines=[...(isFriday(key)?ROUTINES.friday.map((_,i)=>!!d.friday?.[i]):[]),...ROUTINES.morning.map((_,i)=>!!d.morning?.[i]),...ROUTINES.night.map((_,i)=>!!d.night?.[i]),...ROUTINES.extra.map((_,i)=>!!d.extra?.[i]),...(d.customTasks||[]).map(t=>!!t.done)];
 const total=prayers.length+routines.length,complete=done+routines.filter(Boolean).length,pct=total?Math.round(complete/total*100):0;
 if(el('homePrayerStat'))el('homePrayerStat').textContent=`${done}/${prayers.length}`;if(el('homePercent'))el('homePercent').textContent=pct+'%';
 if(el('homeRoutineHint'))el('homeRoutineHint').textContent=`مکمل معمولات: ${complete}/${total}`;
 if(el('homePrayerHint'))el('homePrayerHint').textContent=done===prayers.length?'الحمدللہ، آج کی تمام نمازیں درج ہیں':'نمازوں کا ریکارڈ مکمل کریں';
 if(el('homeDate'))el('homeDate').textContent=new Intl.DateTimeFormat('ur-PK',{weekday:'long',day:'numeric',month:'long'}).format(new Date((el('datePicker')?.value||today())+'T12:00:00'));
}
function showShareToast(message){const node=el('shareToast');if(node){node.textContent=message;node.classList.add('show');setTimeout(()=>node.classList.remove('show'),2600)}}
async function shareApp(){
 const appUrl=location.protocol==='http:'||location.protocol==='https:'?location.href:'https://sk-1.netlify.app';
 const shareText='روزانہ دینی معمول — نماز، قرآن، اذکار اور عبادات کا ٹریکر\n'+appUrl;
 const shareData={title:'روزانہ دینی معمول',text:shareText,url:appUrl};
 try{if(window.Android&&Android.shareText){Android.shareText(shareText);showShareToast('شیئر مینو کھول دیا گیا۔')}else if(navigator.share){await navigator.share(shareData);showShareToast('شیئر مینو کھول دیا گیا۔')}
 else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);showShareToast('ایپ کا لنک کاپی ہو گیا۔')}
 else{showShareToast('اس براؤزر میں شیئر دستیاب نہیں۔ لنک کاپی کریں۔')}}catch(e){if(e.name!=='AbortError')showShareToast('شیئر نہیں ہو سکا؛ دوبارہ کوشش کریں۔')}
}
async function shareReport(){
 const text=makeReport();el('reportOutput').value=text;
 try{if(window.Android&&Android.shareText){Android.shareText(text);showShareToast('رپورٹ شیئر کرنے کے لیے ایپ منتخب کریں۔')}else if(navigator.share){await navigator.share({title:'روزانہ دینی معمول',text});showShareToast('رپورٹ شیئر کرنے کے لیے ایپ منتخب کریں۔')}
 else{window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');}}
 catch(e){if(e.name!=='AbortError'){window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');showShareToast('واٹس ایپ شیئر کھولنے کی کوشش کی گئی۔')}}
}
el('shareAppBtn').addEventListener('click',shareApp);
el('shareReportBtn').addEventListener('click',shareReport);


// صحیح البخاری سے عربی، اردو اور انگریزی حدیث — ہر گھنٹے تازہ
const HADITH_API_BASE="https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";
const HADITH_EDITIONS={arabic:"ara-bukhari",urdu:"urd-bukhari",english:"eng-bukhari"};
const HADITH_CACHE_KEY="roznamchaHadithCacheV3",HADITH_HOUR_KEY="roznamchaHadithHourV3";
function getCurrentHourSlot(){return Math.floor(Date.now()/3600000)}
async function fetchHadithEdition(edition,number){let last;for(const suffix of [".min.json",".json"]){try{const r=await fetch(`${HADITH_API_BASE}/${edition}/${number}${suffix}`,{cache:"no-store"});if(!r.ok)throw Error(`HTTP ${r.status}`);const p=await r.json(),item=p.hadith||p.hadiths?.[0]||p.data?.hadith||p.data||p,text=typeof item==="string"?item:(item.text||item.hadithText||item.hadith);if(!text)throw Error("حدیث متن دستیاب نہیں");return {text,item,metadata:p.metadata||p.data?.metadata||{}}}catch(e){last=e}}throw last||Error("حدیث دستیاب نہیں")}
function renderHadith(h,status=""){const box=el("hadeesBox");if(!box)return;box.replaceChildren();const head=document.createElement("div");head.className="hadees-heading";head.innerHTML='<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#icon-book-open"></use></svg> آج کی حدیث';box.append(head);[{title:"عربی متن",data:h.arabic,cls:"hadees-arabic",dir:"rtl"},{title:"اردو ترجمہ",data:h.urdu,cls:"hadees-urdu",dir:"rtl"},{title:"English Translation",data:h.english,cls:"hadees-english",dir:"ltr"}].forEach(x=>{const t=document.createElement("div");t.className="hadees-language";t.textContent=x.title;const d=document.createElement("div");d.className=x.cls;d.dir=x.dir;d.textContent=x.data.text;const ref=document.createElement("small");ref.className="hadees-reference";ref.textContent=`حوالہ: صحیح البخاری — حدیث نمبر ${h.number}`;box.append(t,d,ref)});if(status){const st=document.createElement("small");st.className="hadees-status";st.textContent=status;box.append(st)}}
async function loadOnlineHadith(force=false){const box=el("hadeesBox");if(!box)return;let saved=null;try{saved=JSON.parse(localStorage.getItem(HADITH_CACHE_KEY)||"null")}catch{}const slot=getCurrentHourSlot();if(!force&&saved&&Number(localStorage.getItem(HADITH_HOUR_KEY))===slot){renderHadith(saved,"ماخذ: صحیح البخاری · تقریباً ہر گھنٹے نئی حدیث");return}box.textContent="حدیثِ مبارکہ حاصل کی جا رہی ہے...";const first=(slot%7563)+1;for(let i=0;i<12;i++){const n=((first-1+i)%7563)+1;try{const [arabic,urdu,english]=await Promise.all([fetchHadithEdition(HADITH_EDITIONS.arabic,n),fetchHadithEdition(HADITH_EDITIONS.urdu,n),fetchHadithEdition(HADITH_EDITIONS.english,n)]);const h={number:n,arabic,urdu,english};localStorage.setItem(HADITH_CACHE_KEY,JSON.stringify(h));localStorage.setItem(HADITH_HOUR_KEY,String(slot));renderHadith(h,"ماخذ: Hadith API — صحیح البخاری");return}catch(e){console.warn("Hadith fetch failed",n,e)}}if(saved)renderHadith(saved,"نئی حدیث حاصل نہیں ہوئی؛ آخری محفوظ حدیث دکھائی جا رہی ہے۔");else box.textContent="اس وقت حدیث حاصل نہیں ہو سکی۔ انٹرنیٹ کنکشن چیک کریں۔"}

function init(){el("datePicker").value=today();renderProfile();renderPrayerChecklist();renderNames();loadDay();renderTasbeeh();setTheme();setHijri();loadPrayerTimes();loadAyah();updateMonthlyChart();loadOnlineHadith();setInterval(()=>{if(Date.now()%3600000<1200)loadOnlineHadith(true)},60000);setInterval(countdown,1000);setInterval(()=>{if(el("datePicker").value===today())loadPrayerTimes()},3600000);}

el("saveProfile").addEventListener("click",()=>{state.profile={name:el("profileName").value.trim(),city:el("city").value.trim()||"Rawalpindi",country:el("country").value.trim()||"Pakistan"};persist();renderProfile();loadPrayerTimes();toast("پروفائل محفوظ ہو گیا۔")});
el("datePicker").addEventListener("change",loadDay);el("dayNumber").addEventListener("change",()=>{dayData(el("datePicker").value).dayNumber=Number(el("dayNumber").value)||1;persist()});
el("saveQuran").addEventListener("click",()=>{const d=dayData(el("datePicker").value);d.quran={pages:Number(el("quranPages").value)||0,ref:el("quranRef").value};state.quranGoal=Number(el("quranGoal").value)||5;el("quranSummary").textContent=`آج کی تلاوت: ${d.quran.pages} صفحات / ہدف ${state.quranGoal}`;persist();toast("قرآن ٹریکر محفوظ ہو گیا۔")});
el("saveDay").addEventListener("click",saveDay);
el("addCustomTask").addEventListener("click",()=>{const input=el("customTaskInput"),name=input.value.trim();if(!name)return;dayData(el("datePicker").value).customTasks.push({name,done:false});input.value="";renderCustomTasks();persist()});
el("dailyReportBtn").addEventListener("click",()=>{el("reportOutput").value=makeReport();toast("آج کی رپورٹ تیار ہے۔")});
el("copyReportBtn").addEventListener("click",async()=>{const text=makeReport();el("reportOutput").value=text;try{await navigator.clipboard.writeText(text);toast("رپورٹ کاپی ہو گئی۔")}catch{el("reportOutput").focus();el("reportOutput").select();document.execCommand("copy");toast("رپورٹ منتخب/کاپی کر دی گئی۔")}});

document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeZikrTab=b.dataset.tab;renderAzkar()}));
el("tasbeehTap").addEventListener("click",()=>{state.tasbeeh=(state.tasbeeh||0)+1;renderTasbeeh();persist()});el("tasbeehReset").addEventListener("click",()=>{state.tasbeeh=0;renderTasbeeh();persist()});el("tasbeehSelect").addEventListener("change",renderTasbeeh);
el("nameSearch").addEventListener("input",e=>renderNames(e.target.value.trim()));el("newAyah").addEventListener("click",loadAyah);el("newAyahQuran").addEventListener("click",loadAyah);el("refreshPrayer").addEventListener("click",loadPrayerTimes);el("themeBtn").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";setTheme();persist()});
el("pdfBtn").addEventListener("click",exportPDF);el("weeklyBtn").addEventListener("click",()=>{el("reportOutput").value=makeWeeklyReport()});
el("moreShareBtn").addEventListener("click",shareApp);el("sendSuggestionBtn").addEventListener("click",()=>{const v=el("suggestText").value.trim();if(!v){toast("پہلے اپنی تجویز لکھیں۔");return}window.open("https://wa.me/923354405110?text="+encodeURIComponent("روزانہ دینی معمول — تجویز:\n"+v),"_blank");});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;el("installBtn").hidden=false});el("installBtn").addEventListener("click",async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;el("installBtn").hidden=true});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(console.warn));}

el("updatesBtn").addEventListener("click",()=>el("updatesDialog").showModal());el("homeUpdatesBtn").addEventListener("click",()=>el("updatesDialog").showModal());el("closeUpdates").addEventListener("click",()=>el("updatesDialog").close());
init();
