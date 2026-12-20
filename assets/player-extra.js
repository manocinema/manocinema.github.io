window.__playerExtraDone = true;
/* أزرار المشغّل الإضافية لكل الأفلام: تخطي المقدمة وسرعة التشغيل. */
(function(){
"use strict";
var ar = document.documentElement.lang !== "en";
function L(a,e){ return ar ? a : e; }
var style=document.createElement("style");
style.textContent=
".player-x{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}"
+".player-x button,.player-x select{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:8px 14px;font-weight:800;font-family:inherit}";
document.head.appendChild(style);
var origPlayFree=playFree;
playFree=function(id){
  var r=origPlayFree(id);
  setTimeout(injectPlayerX,60);
  return r;
};
function injectPlayerX(){
  var foot=document.getElementById("playerFoot"); if(!foot||document.getElementById("playerX")) return;
  var d=document.createElement("div"); d.className="player-x"; d.id="playerX";
  d.innerHTML='<button id="pxSkip" type="button">⏩ '+L("تخطي المقدمة","Skip intro")+'</button>'
    +'<label>'+L("السرعة","Speed")+' <select id="pxSpeed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>';
  foot.appendChild(d);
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
})();
