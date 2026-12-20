window.__playerExtraDone = true;
/* بنات الشمس: كارت واحد زي أي فيلم، والحلقات جوه صفحته والمشغّل بس. */
(function(){
"use strict";
var ar = document.documentElement.lang !== "en";
function L(a,e){ return ar ? a : e; }
function ss(k,v){ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){ return null; } }
function ssJ(k,d){ try{ var v=JSON.parse(ss(k)||"null"); return v==null?d:v; }catch(e){ return d; } }
var style=document.createElement("style");
style.textContent=
".ep-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin-top:12px}"
+".ep-btn{background:var(--chip);border:1px solid var(--line);border-radius:11px;padding:10px 6px;font-weight:800;font-size:14px;color:var(--text)}"
+".ep-btn small{display:block;color:var(--muted);font-weight:700;font-size:11.5px;margin-top:2px}"
+".ep-btn.cur{background:rgba(245,197,24,.18);border-color:var(--gold)}"
+".ep-btn.done{opacity:.62}"
+".player-x{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}"
+".player-x button,.player-x select{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:8px 14px;font-weight:800;font-family:inherit}";
document.head.appendChild(style);

var EPS=[["ytguegAFqCo", 6919], ["gXm-ZxMJ1SY", 7251], ["OzjdjfFL6SU", 7219], ["_-hWNZdoai0", 7173], ["OlC_OnIe9Y4", 6931], ["95R-he-56Ds", 7339], ["y2R6OtddZi8", 7493], ["vxgte2-7fT8", 7726], ["bj_gpJgcm5U", 7596], ["R1CW9GTVhD0", 7348], ["yeCH4HmMPsI", 7297], ["uDCaKTx0SDY", 7579], ["pggIBuLJRTg", 8109], ["FzuE4UMYg-M", 8125], ["OMppdg_Lci4", 7516], ["9F_p4f8g1J0", 7545], ["hrcmnsiSXIU", 7986], ["3S1xiVjjO7Q", 7938], ["MkYEeE_b-pc", 8510], ["D1H3MUUcQus", 8542], ["oewTdpFQuCg", 8566], ["_EQuXJbVVyQ", 8074], ["sK1VxKystSI", 7869], ["mADQIpvJy8A", 8773], ["DT_mZci_Wh4", 7476], ["lKMckjG47rU", 8277], ["e-EGYgiO3Xs", 8060], ["84VKPqNcK4Y", 7330], ["hlcLySvXPaM", 7235], ["Wn-1oLCWB34", 7848], ["5WYA34HLBIs", 8332], ["X75ZXhXQfGQ", 9333], ["fC4TRS3b3Qc", 8199], ["9p_7rA9BfN4", 8885], ["VMhyqce4idM", 8371], ["eWWJaSeLSlM", 8488], ["P1V4zUFyFOk", 7997], ["Y9WYMKS-LEE", 8601], ["Ra2ob8im708", 8137]];
/* المصدر المدبلج محظور من يوتيوب في مصر وبلاد عربية كتير (حقوق المنطقة)،
   فلو اتحظر بنبدّل لوحدنا لقناة المسلسل الرسمية: نفس الحلقة كاملة بالتركي
   مع ترجمة عربية شغالة، وهي متاحة في مصر. اتأكدنا من الحلقات الـ٣٩ كلها. */
var EPS_TR=["S0h6TrRkkU0", "jOV1pMRmn0M", "uN5BjNNvi-c", "ChY7GRuGbYo", "C2kwzEx_RmU", "jzDKEyTIn7Y", "ucxyQ98xWp4", "cdyCStygBh4", "VmDnysHPYL0", "B6kZ37hrj4s", "6Hw66tKzXTo", "gVFqsFMQ7UE", "qqTHrswRRwg", "aL2LdgOql50", "WbZSbEen5_s", "qSoHAA8BF8c", "Dw5xNqGo1uc", "dlG8T8Tsei0", "ML8TqTuMNPQ", "1BTvzA14eKs", "GGjYU5RiKZA", "9ZmTcxi-9to", "FHxCtny-Aro", "1HPdZxCnec8", "qbtayf_Df68", "GaAKI1zy3ts", "5w6to4dYeOY", "eu1tDSztBpU", "c9IfqfdDxVg", "50-DwHCxH-U", "8Q1Wzu16Sn0", "i8ItIml9EdY", "0Pg7Qqe1GHY", "N9W1eTSvgpA", "Rq_9lKeLux0", "A_vk-czdg9w", "s3J8tFqZhd0", "UiOz5vcWbmA", "J0x5Di0dULU"];
var banatTr=false;
try{ banatTr=sessionStorage.getItem("mano-banat-tr")==="1"; }catch(e){}
var SID="banat-el-shams-2015";
var saved=ssJ("mano-banat",{ep:1,t:0});
if(!saved || !(saved.ep>=1) || saved.ep>EPS.length) saved={ep:1,t:0};
var autoplay=ss("mano-banat-auto")!=="0";
var curEp=0, pollTimer=null;
function epDur(s){ var h=Math.floor(s/3600),m=Math.round((s%3600)/60); return ar?(h+" ساعة و"+m+" دقيقة"):(h+"h "+m+"m"); }
function saveBanat(ep,t){ saved={ep:ep,t:Math.floor(t||0)}; ss("mano-banat",JSON.stringify(saved)); }

function switchBanatTr(n){
  if(banatTr) return false;
  banatTr=true;
  try{ sessionStorage.setItem("mano-banat-tr","1"); }catch(e){}
  toast(L("النسخة المدبلجة محظورة في بلدك، شغّلت لك الحلقة من القناة الرسمية بترجمة عربية 💬","The dubbed version is blocked in your country, so this episode now plays from the official channel with Arabic subtitles 💬"));
  playEp(n||curEp||1,0);
  return true;
}
window.__manoYtError=function(code,w){
  if(curEp>0&&playerState&&playerState.id===SID&&!banatTr) return switchBanatTr(curEp);
  return false;
};
var origPlayFree=playFree;
function playEp(n,startAt){
  if(n<1||n>EPS.length) return;
  var w=WATCH[SID];
  if(!w) return;
  curEp=n;
  w.yt=banatTr?EPS_TR[n-1]:EPS[n-1][0];
  w.ccFrom=banatTr?"tr":null; w.ccAr=0;
  w.channel=banatTr?"Güneşin Kızları — القناة الرسمية":"مسلسلات تركية مدبلجة للعربية";
  w.url="https://www.youtube.com/watch?v="+w.yt;
  w.startAt=Math.floor(startAt||0);
  saveBanat(n,startAt||0);
  origPlayFree(SID);
  document.getElementById("playerTitle").textContent=L("بنات الشمس — الحلقة ","Daughters of the Sun — Episode ")+n;
  injectPlayerX();
  if(banatTr) setTimeout(function(){
    if(curEp===n&&document.getElementById("playerBack").classList.contains("open")&&typeof ytStarted!=="undefined"&&!ytStarted)
      playerStatus(L("الحلقة شغالة من قناة المسلسل الرسمية بالتركي، والترجمة العربية هتظهر لوحدها أول ما الكلام يبدأ 💬","Playing from the series' official channel in Turkish; Arabic subtitles appear automatically 💬"));
  },900);
  else setTimeout(function(){
    if(curEp===n&&!banatTr&&navigator.onLine&&document.getElementById("playerBack").classList.contains("open")&&typeof ytStarted!=="undefined"&&!ytStarted)
      switchBanatTr(n);
  },16000);
  clearInterval(pollTimer);
  pollTimer=setInterval(function(){
    if(!document.getElementById("playerBack").classList.contains("open")||curEp!==n){ clearInterval(pollTimer); return; }
    try{
      if(window.ytPlayer&&ytPlayer.getPlayerState){
        var st=ytPlayer.getPlayerState(), t=ytPlayer.getCurrentTime?ytPlayer.getCurrentTime():0;
        if(t>5) saveBanat(n,t);
        if(st===0){ clearInterval(pollTimer);
          if(autoplay&&n<EPS.length){ toast(L("الحلقة اللي بعدها هتشتغل دلوقتي ▶","Next episode starting ▶")); playEp(n+1,0); }
          else if(n>=EPS.length) toast(L("دي كانت آخر حلقة 🌞","That was the final episode 🌞"));
        }
      }
    }catch(e){}
  },4000);
}
/* أي دوسة تشغيل على كارت المسلسل (هيرو/كارت/صفحة) تكمل من آخر حلقة */
playFree=function(id){
  if(id===SID){ playEp(saved.ep||1,saved.t||0); return; }
  curEp=0;
  var r=origPlayFree(id);
  setTimeout(injectPlayerX,60);
  return r;
};
function injectPlayerX(){
  var foot=document.getElementById("playerFoot"); if(!foot||document.getElementById("playerX")) return;
  var d=document.createElement("div"); d.className="player-x"; d.id="playerX";
  var isSeries=curEp>0&&playerState&&playerState.id===SID;
  d.innerHTML=(isSeries
    ? '<button id="pxPrev" type="button">⏮ '+L("الحلقة السابقة","Previous")+'</button>'
      +'<button id="pxNext" type="button">'+L("الحلقة الجاية","Next episode")+' ⏭</button>'
      +'<button id="pxAuto" type="button" aria-pressed="'+autoplay+'">'+(autoplay?"🔁 ":"")+L("تشغيل تلقائي للحلقة اللي بعدها","Autoplay next")+(autoplay?" ✓":"")+'</button>'
      +'<button id="pxSrc" type="button">'+(banatTr?L("🎙️ جرّب المدبلج عربي","🎙️ Try Arabic dub"):L("💬 تركي بترجمة عربية","💬 Turkish + Arabic subtitles"))+'</button>'
    : "")
    +'<button id="pxSkip" type="button">⏩ '+L("تخطي المقدمة","Skip intro")+'</button>'
    +'<label>'+L("السرعة","Speed")+' <select id="pxSpeed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>';
  foot.appendChild(d);
  var nx=document.getElementById("pxNext"), pv=document.getElementById("pxPrev"), au=document.getElementById("pxAuto");
  if(nx) nx.onclick=function(){ if(curEp<EPS.length) playEp(curEp+1,0); else toast(L("دي آخر حلقة 🌞","Final episode 🌞")); };
  if(pv) pv.onclick=function(){ if(curEp>1) playEp(curEp-1,0); };
  if(au) au.onclick=function(){ autoplay=!autoplay; ss("mano-banat-auto",autoplay?"1":"0");
    au.setAttribute("aria-pressed",String(autoplay));
    au.textContent=(autoplay?"🔁 ":"")+L("تشغيل تلقائي للحلقة اللي بعدها","Autoplay next")+(autoplay?" ✓":""); };
  var srcB=document.getElementById("pxSrc");
  if(srcB) srcB.onclick=function(){
    banatTr=!banatTr;
    try{ sessionStorage.setItem("mano-banat-tr",banatTr?"1":"0"); }catch(e){}
    playEp(curEp||1,0);
  };
  document.getElementById("pxSkip").onclick=function(){
    try{ if(playerState.id&&WATCH[playerState.id]&&WATCH[playerState.id].yt)
      ytPlayer.seekTo((ytPlayer.getCurrentTime()||0)+85);
      else { var v=document.getElementById("playerVideo"); v.currentTime+=85; } }catch(e){}
  };
  document.getElementById("pxSpeed").onchange=function(){
    var r=parseFloat(this.value);
    try{ if(playerState.id&&WATCH[playerState.id]&&WATCH[playerState.id].yt) ytPlayer.setPlaybackRate(r);
      else document.getElementById("playerVideo").playbackRate=r; }catch(e){}
  };
}
var origClose=closePlayer;
closePlayer=function(){
  try{ if(curEp>0&&window.ytPlayer&&ytPlayer.getCurrentTime) saveBanat(curEp,ytPlayer.getCurrentTime()); }catch(e){}
  clearInterval(pollTimer); curEp=0;
  return origClose();
};
/* قائمة الحلقات جوه صفحة المسلسل بس، وتتبني أول ما تتفتح */
var origOpenModal=openModal;
openModal=function(id){
  origOpenModal(id);
  if(id!==SID) return;
  var panel=document.querySelector("#modalBox .watch-panel");
  if(!panel||document.getElementById("banatEps")) return;
  var wrap=document.createElement("div");
  wrap.innerHTML='<button class="btn btn-ghost" id="banatEps" type="button" aria-expanded="false" '
    +'style="width:100%;justify-content:center;margin-top:10px;background:var(--chip);color:var(--text);border-color:var(--line)">'
    +L("قائمة الحلقات","Episode list")+'</button><div class="ep-grid" id="banatGrid" hidden></div>';
  panel.appendChild(wrap);
  var built=false;
  document.getElementById("banatEps").addEventListener("click",function(){
    var g=document.getElementById("banatGrid");
    if(!built){
      built=true;
      g.innerHTML=EPS.map(function(e,i){
        var n=i+1, cls="ep-btn"+(n===saved.ep?" cur":(n<saved.ep?" done":""));
        return '<button class="'+cls+'" type="button" data-ep="'+n+'">'+(n<saved.ep?"✓ ":"")+L("الحلقة ","Episode ")+n+"<small>"+epDur(e[1])+"</small></button>";
      }).join("");
      g.addEventListener("click",function(ev){
        var b=ev.target.closest("[data-ep]");
        if(b) playEp(parseInt(b.getAttribute("data-ep"),10),0);
      });
    }
    g.hidden=!g.hidden;
    this.setAttribute("aria-expanded",String(!g.hidden));
  });
};
/* لو الصفحة اتفتحت برابط المسلسل مباشرة، ضيف قائمة الحلقات لصفحته المفتوحة */
try{
  var sb=document.getElementById("modalShareBtn");
  if(sb&&sb.getAttribute("data-id")===SID&&document.getElementById("modalBack").classList.contains("open"))
    openModal(SID);
}catch(e){}
})();
