/* TraineePocket · Dalia Alotibi */
const $=id=>document.getElementById(id);const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const SES=[["08:00","Networking Basics","الشبكات – أساسيات","Lab 1"],["10:00","Cybersecurity Awareness","التوعية بالأمن السيبراني","Hall B"],["12:30","Power BI Workshop","ورشة Power BI","Lab 2"],["14:00","AI Skills Practice","تطبيقات الذكاء الاصطناعي","Lab 1"]];
const day=new Date().toISOString().slice(0,10);let chk=store("tp-chk-"+day)||[],notes=store("tp-notes")||[],tab=0;
function today(){const now=new Date(),mins=now.getHours()*60+now.getMinutes();
 $("list").innerHTML=SES.map((s,i)=>{const[h,m]=s[0].split(":").map(Number),st=h*60+m,isNow=mins>=st&&mins<st+90;const d=chk.includes(i);
  return `<div class="ses ${isNow?"now":""}"><div class="tm"><b>${s[0]}</b>${isNow?"●":""}</div><div class="nm">${LANG==="ar"?s[2]:s[1]}<small>${s[3]}</small></div><button class="chk ${d?"done":""}" data-i="${i}">${d?t("done"):t("in")}</button></div>`}).join("");
 $("list").querySelectorAll(".chk").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;chk=chk.includes(i)?chk.filter(x=>x!==i):[...chk,i];store("tp-chk-"+day,chk);navigator.vibrate&&navigator.vibrate(30);today()});
 const p=Math.round(chk.length/SES.length*100);$("pc").textContent=p+"%";$("pb").style.width=p+"%";}
let total=25*60,left=total,run=null,done=store("tp-done")||0;
function clock(){const m=Math.floor(left/60),s=left%60;$("clock").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;$("arc").style.strokeDashoffset=326.7*(1-left/total);$("sessions").textContent=t("ses").replace("{n}",done);$("go").textContent=run?t("pause"):t("start");}
$("go").onclick=()=>{if(run){clearInterval(run);run=null}else run=setInterval(()=>{left--;if(left<=0){clearInterval(run);run=null;left=total;done++;store("tp-done",done);navigator.vibrate&&navigator.vibrate([200,100,200])}clock()},1000);clock()};
$("rs").onclick=()=>{clearInterval(run);run=null;left=total;clock()};
document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{clearInterval(run);run=null;total=left=+b.dataset.m*60;clock()});
function notesR(){$("notes").innerHTML=notes.map((n,i)=>`<div class="note"><small>${n.d}</small>${n.t.replace(/[<>&]/g,"")}<button data-i="${i}">✕</button></div>`).join("");
 $("notes").querySelectorAll("button").forEach(b=>b.onclick=()=>{notes.splice(+b.dataset.i,1);store("tp-notes",notes);notesR()});}
$("add").onclick=()=>{const v=$("nt").value.trim();if(!v)return;notes.unshift({t:v,d:new Date().toLocaleString(LANG==="ar"?"ar-SA":"en-GB",{dateStyle:"medium",timeStyle:"short"})});$("nt").value="";store("tp-notes",notes);notesR()};
$("nt").onkeydown=e=>{if(e.key==="Enter")$("add").click()};
document.querySelectorAll(".tabbar button").forEach(b=>b.onclick=()=>{tab=+b.dataset.p;document.querySelectorAll(".tabbar button").forEach(x=>x.classList.toggle("on",x===b));[0,1,2].forEach(i=>$("p"+i).hidden=i!==tab);$("ttl").textContent=t("t"+tab)});
function onLang(){$("date").textContent=new Date().toLocaleDateString(LANG==="ar"?"ar-SA":"en-GB",{weekday:"long",day:"numeric",month:"long"});$("ttl").textContent=t("t"+tab);today();clock();notesR()}
if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});

applyLang();
