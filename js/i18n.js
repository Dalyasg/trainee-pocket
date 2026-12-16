/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["TraineePocket","جيب المتدرب"],
lead:["A mobile-first, installable web app (PWA) that keeps a trainee's day in one pocket. Try it in the phone on this page, or open it on your phone and tap “Add to Home Screen”.","تطبيق جوال قابل للتثبيت (PWA) يجمع يوم المتدرب في مكان واحد. جربه داخل الجوال في هذه الصفحة، أو افتحه من جوالك واختر «إضافة إلى الشاشة الرئيسية»."],
f1:["Today's sessions with one-tap check-in and an attendance bar","جلسات اليوم مع تسجيل حضور بلمسة ونسبة الحضور"],f2:["Focus timer (Pomodoro) with an animated ring and vibration","مؤقت تركيز (بومودورو) بحلقة متحركة واهتزاز"],
f3:["Quick notes saved on the device","ملاحظات سريعة محفوظة على الجهاز"],f4:["Works offline through a service worker","يعمل بدون إنترنت عبر Service Worker"],
inst:["Tech: HTML/CSS/JS · Web App Manifest · Service Worker · localStorage · Vibration API","التقنيات: HTML/CSS/JS · Web App Manifest · Service Worker · localStorage · Vibration API"],
tab0:["Today","اليوم"],tab1:["Focus","تركيز"],tab2:["Notes","ملاحظات"],att:["Attendance today","حضور اليوم"],
t0:["My day","يومي"],t1:["Focus mode","وضع التركيز"],t2:["My notes","ملاحظاتي"],
in:["Check in","حضور"],done:["✓ In","✓ حاضر"],start:["Start","ابدأ"],pause:["Pause","إيقاف"],ses:["{n} sessions done","{n} جلسات منجزة"],ntph:["Write a quick note…","اكتب ملاحظة سريعة…"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
