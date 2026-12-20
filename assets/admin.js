/* لوحة تحكم مانو سينما: بتتحمّل أول ما تتفتح بـ #admin بس، مش مع كل زائر */
(function(){var d=document.createElement("div");d.innerHTML="<!-- Admin panel (opens with #admin) -->\n<div class=\"admin-back\" id=\"adminBack\" dir=\"rtl\" lang=\"ar\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"لوحة التحكم\">\n<div class=\"admin-top\">\n<div class=\"wrap admin-top-in\">\n<h2><span class=\"lock-ic\"><svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/></svg></span>لوحة التحكم</h2>\n<span class=\"spacer\"></span>\n<button class=\"admin-btn small\" id=\"adminLogout\" type=\"button\" hidden>تسجيل الخروج</button>\n<button class=\"admin-btn small\" id=\"adminClose\" type=\"button\">رجوع للموقع</button>\n</div>\n</div>\n<div class=\"wrap admin-body\">\n<!-- Login -->\n<div class=\"admin-login\" id=\"adminLoginBox\">\n<div class=\"lock-big\"><svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/></svg></div>\n<h3>دخول لوحة التحكم</h3>\n<p>اكتب كلمة السر عشان تدخل لوحة تحكم MANO CINEMA.<br>\n<b>أول مرة تدخل فيها كلمة السر هتبقى هي كلمة سر اللوحة</b>، فاختار كلمة سر قوية واحفظها كويس، وبعد كده الدخول هيكون بنفس كلمة السر دي على طول.</p>\n<form id=\"adminLoginForm\" novalidate>\n<label class=\"f-field\"><span>كلمة السر</span>\n<input class=\"f-input\" id=\"adminPassword\" type=\"password\" placeholder=\"اكتب كلمة السر\" autocomplete=\"current-password\">\n</label>\n<button class=\"btn btn-send\" id=\"adminLoginBtn\" type=\"submit\">دخول اللوحة</button>\n<div class=\"form-status\" id=\"adminLoginStatus\" role=\"status\" aria-live=\"polite\"></div>\n</form>\n</div>\n<!-- Dashboard -->\n<div id=\"adminDash\" hidden>\n<div class=\"admin-stats\">\n<div class=\"admin-stat\"><div class=\"num\" id=\"statViews\">٠</div><div class=\"lbl\">مشاهدة للموقع</div></div>\n<div class=\"admin-stat\"><div class=\"num\" id=\"statMovies\">٠</div><div class=\"lbl\">فيلم إضافي من اللوحة</div></div>\n<div class=\"admin-stat\"><div class=\"num\" id=\"statMessages\">٠</div><div class=\"lbl\">رسالة من الزوار</div></div>\n</div>\n<section class=\"admin-sec\" id=\"adminMessagesSec\">\n<h3>رسائل الزوار</h3>\n<p class=\"sub\">الرسائل اللي وصلتك من نموذج التواصل في الموقع. علّم عليها كمقروءة أو احذفها، وبعدين دوس «حفظ ونشر» تحت.</p>\n<div id=\"adminMessages\"></div>\n</section>\n<section class=\"admin-sec\" id=\"adminMovieFormSec\">\n<h3 id=\"movieFormTitle\">إضافة فيلم جديد</h3>\n<p class=\"sub\">الفيلم اللي تضيفه هنا هيظهر للزوار في المكتبة والبحث بنفس بطاقات الأفلام، وبعد ما تدوس «حفظ ونشر». الأفلام المجانية فقط هي اللي بتظهر في الموقع.</p>\n<form id=\"adminMovieForm\" novalidate>\n<div class=\"admin-grid\">\n<label class=\"f-field\"><span>اسم الفيلم بالعربي *</span>\n<input class=\"f-input\" id=\"mfAr\" type=\"text\" maxlength=\"120\" placeholder=\"مثال: الأسطورة\"></label>\n<label class=\"f-field\"><span>اسم الفيلم بالإنجليزي</span>\n<input class=\"f-input\" id=\"mfEn\" type=\"text\" maxlength=\"120\" placeholder=\"Example: The Legend\" dir=\"ltr\"></label>\n<label class=\"f-field\"><span>السنة</span>\n<input class=\"f-input\" id=\"mfYear\" type=\"number\" min=\"1900\" max=\"2100\" placeholder=\"2026\" dir=\"ltr\"></label>\n<label class=\"f-field\"><span>النوع / التصنيف</span>\n<input class=\"f-input\" id=\"mfGenre\" type=\"text\" maxlength=\"40\" placeholder=\"أكشن\" list=\"genreList\">\n<datalist id=\"genreList\">\n<option value=\"أكشن\"></option><option value=\"دراما\"></option><option value=\"كوميديا\"></option>\n<option value=\"رعب\"></option><option value=\"إثارة\"></option><option value=\"جريمة\"></option>\n<option value=\"خيال علمي\"></option><option value=\"مغامرات\"></option><option value=\"فانتازيا\"></option>\n<option value=\"رومانسي\"></option><option value=\"عائلي\"></option><option value=\"أنيميشن\"></option>\n</datalist></label>\n<label class=\"f-field full\"><span>رابط البوستر (صورة الفيلم)</span>\n<input class=\"f-input\" id=\"mfPoster\" type=\"url\" placeholder=\"https://...\" dir=\"ltr\"></label>\n<label class=\"f-field full\"><span>رابط المشاهدة المجاني (ملف فيديو مباشر يشتغل داخل الموقع)</span>\n<input class=\"f-input\" id=\"mfWatch\" type=\"url\" placeholder=\"https://...\" dir=\"ltr\"></label>\n<label class=\"f-field\"><span>نوع المشاهدة</span>\n<select class=\"f-input\" id=\"mfKind\">\n<option value=\"free\">مجاني — يشتغل داخل الموقع</option>\n</select></label>\n<label class=\"f-field full\"><span>وصف قصير</span>\n              <textarea class=\"f-input\" id=\"mfDesc\" maxlength=\"600\" placeholder=\"اكتب نبذة قصيرة عن الفيلم...\"></textarea></label>\n</div>\n<div style=\"display:flex;gap:10px;flex-wrap:wrap;margin-top:4px\">\n<button class=\"admin-btn primary\" id=\"mfSubmit\" type=\"submit\">إضافة الفيلم</button>\n<button class=\"admin-btn\" id=\"mfCancel\" type=\"button\" hidden>إلغاء التعديل</button>\n</div>\n<div class=\"form-status\" id=\"mfStatus\" role=\"status\" aria-live=\"polite\"></div>\n</form>\n</section>\n<section class=\"admin-sec\">\n<h3>الأفلام الإضافية</h3>\n<p class=\"sub\">الأفلام اللي ضفتها من اللوحة. تقدر تعدّل أي فيلم أو تحذفه، والتغيير بيتنشر بعد «حفظ ونشر».</p>\n<div id=\"adminMovies\"></div>\n</section>\n<section class=\"admin-sec\">\n<h3>بيانات منشئ الموقع</h3>\n<p class=\"sub\">البيانات دي بتظهر للزوار في قسم «منشئ الموقع» تحت في الموقع.</p>\n<div class=\"admin-grid\">\n<label class=\"f-field\"><span>الاسم</span>\n<input class=\"f-input\" id=\"cfName\" type=\"text\" maxlength=\"80\" placeholder=\"أحمد هشام\"></label>\n<label class=\"f-field\"><span>العمر</span>\n<input class=\"f-input\" id=\"cfAge\" type=\"number\" min=\"1\" max=\"120\" placeholder=\"مثال: 25\" dir=\"ltr\"></label>\n<label class=\"f-field full\"><span>رابط الصورة</span>\n<input class=\"f-input\" id=\"cfPhoto\" type=\"url\" placeholder=\"https://...\" dir=\"ltr\"></label>\n<label class=\"f-field full\"><span>نبذة عنك</span>\n            <textarea class=\"f-input\" id=\"cfBio\" maxlength=\"800\" placeholder=\"اكتب نبذة قصيرة عنك وعن الموقع...\"></textarea></label>\n</div>\n</section>\n</div>\n</div>\n<div class=\"admin-savebar\" id=\"adminSavebar\" hidden>\n<div class=\"wrap admin-savebar-in\">\n<div class=\"save-note\" id=\"adminSaveNote\">كل تعديلاتك محفوظة ومنشورة على الموقع.</div>\n<button class=\"admin-btn primary\" id=\"adminSave\" type=\"button\">حفظ ونشر التعديلات</button>\n</div>\n</div>\n</div>\n";while(d.firstChild)document.body.appendChild(d.firstChild);})();
function setDirty(dirty, okMsg){
adminState.dirty = dirty;
var note = $("adminSaveNote");
if(dirty){
note.className = "save-note dirty";
note.textContent = "عندك تعديلات لسه ما اتنشرتش — دوس «حفظ ونشر التعديلات» عشان تظهر للزوار.";
}else if(okMsg){
note.className = "save-note ok";
note.textContent = okMsg;
}else{
note.className = "save-note";
note.textContent = "كل تعديلاتك محفوظة ومنشورة على الموقع.";
}
}
function renderAdminStats(){
var unread = adminState.messages.filter(function(m){ return m && !m.read; }).length;
$("statViews").textContent = arNum(adminState.views);
$("statMovies").textContent = arNum(adminState.movies.length);
$("statMessages").innerHTML = arNum(adminState.messages.length) +
(unread ? ' <span class="unread">(' + arNum(unread) + ' جديدة)</span>' : "");
}
function msgWhen(m){
var raw = m && (m.at || m.date || m.time || m.createdAt || m.ts);
if(!raw) return "";
var d = new Date(raw);
if(isNaN(d.getTime())) return "";
try{ return d.toLocaleString("ar-EG", { dateStyle:"medium", timeStyle:"short" }); }
catch(e){ return d.toLocaleString(); }
}
function renderAdminMessages(){
var box = $("adminMessages");
if(!adminState.messages.length){
box.innerHTML = '<div class="admin-empty">لسه مفيش رسائل من الزوار.<br>أول ما حد يبعت رسالة من الموقع هتظهر هنا.</div>';
return;
}
box.innerHTML = adminState.messages.map(function(m, i){
m = m || {};
return '<div class="msg-item' + (m.read ? "" : " unread") + '">'
+ '<div class="msg-head">' + (m.read ? "" : '<span class="msg-dot" aria-label="رسالة جديدة"></span>')
+ '<span class="who">' + escA(m.name || "زائر") + '</span>'
+ (msgWhen(m) ? '<span class="when">' + escA(msgWhen(m)) + '</span>' : "")
+ '</div>'
+ '<p class="msg-text">' + escA(m.text || m.message || "") + '</p>'
+ '<div class="msg-actions">'
+ (m.read ? "" : '<button class="admin-btn small" type="button" data-msg-read="' + i + '">تعليم كمقروءة</button>')
+ '<button class="admin-btn small danger" type="button" data-msg-del="' + i + '">حذف الرسالة</button>'
+ '</div></div>';
}).join("");
box.querySelectorAll("[data-msg-read]").forEach(function(btn){
btn.addEventListener("click", function(){
var m = adminState.messages[Number(btn.getAttribute("data-msg-read"))];
if(m) m.read = true;
renderAdminMessages(); renderAdminStats(); setDirty(true);
});
});
box.querySelectorAll("[data-msg-del]").forEach(function(btn){
btn.addEventListener("click", function(){
adminState.messages.splice(Number(btn.getAttribute("data-msg-del")), 1);
renderAdminMessages(); renderAdminStats(); setDirty(true);
});
});
}
function renderAdminMovies(){
var box = $("adminMovies");
if(!adminState.movies.length){
box.innerHTML = '<div class="admin-empty">لسه ما ضفتش أفلام من اللوحة.<br>ضيف أول فيلم من النموذج اللي فوق.</div>';
return;
}
box.innerHTML = adminState.movies.map(function(x, i){
return '<div class="admin-movie">'
+ '<img src="' + escA(x.poster || LOGO) + '" alt="" loading="lazy" decoding="async">'
+ '<div class="info"><b>' + escA(x.ar || x.en)
+ '<span class="kind-badge' + (x.kind === "free" ? " free" : "") + '">' + (x.kind === "free" ? "مجاني" : "مش هيظهر للزوار") + '</span></b>'
+ '<span>' + escA(x.en || "") + (x.en ? " • " : "") + arNum(x.year) + " • " + escA(x.genre) + '</span></div>'
+ '<div class="acts">'
+ '<button class="admin-btn small" type="button" data-movie-edit="' + i + '">تعديل</button>'
+ '<button class="admin-btn small danger" type="button" data-movie-del="' + i + '">حذف</button>'
+ '</div></div>';
}).join("");
box.querySelectorAll("[data-movie-edit]").forEach(function(btn){
btn.addEventListener("click", function(){
startEditMovie(Number(btn.getAttribute("data-movie-edit")));
});
});
box.querySelectorAll("[data-movie-del]").forEach(function(btn){
btn.addEventListener("click", function(){
var gone = adminState.movies.splice(Number(btn.getAttribute("data-movie-del")), 1)[0];
if(gone && adminState.editingId === gone.id) resetMovieForm();
renderAdminMovies(); renderAdminStats(); setDirty(true);
});
});
}
function resetMovieForm(){
adminState.editingId = null;
$("adminMovieForm").reset();
$("mfKind").value = "free";
$("movieFormTitle").textContent = "إضافة فيلم جديد";
$("mfSubmit").textContent = "إضافة الفيلم";
$("mfCancel").hidden = true;
$("mfStatus").textContent = "";
$("mfStatus").className = "form-status";
}
function startEditMovie(i){
var x = adminState.movies[i];
if(!x) return;
adminState.editingId = x.id;
$("mfAr").value = x.ar; $("mfEn").value = x.en; $("mfYear").value = x.year;
$("mfGenre").value = x.genre; $("mfPoster").value = x.poster;
$("mfWatch").value = x.watch; $("mfKind").value = "free"; $("mfDesc").value = x.desc;
$("movieFormTitle").textContent = "تعديل فيلم: " + (x.ar || x.en);
$("mfSubmit").textContent = "حفظ تعديل الفيلم";
$("mfCancel").hidden = false;
$("mfStatus").textContent = "";
$("adminMovieFormSec").scrollIntoView({ behavior:"smooth", block:"start" });
$("mfAr").focus();
}
$("mfCancel").addEventListener("click", resetMovieForm);
$("adminMovieForm").addEventListener("submit", function(e){
e.preventDefault();
var st = $("mfStatus");
var ar = $("mfAr").value.trim(), en = $("mfEn").value.trim();
var poster = $("mfPoster").value.trim(), watch = $("mfWatch").value.trim();
if(!ar && !en){
st.className = "form-status err";
st.textContent = "اكتب اسم الفيلم بالعربي على الأقل.";
return;
}
if((poster && !safeUrl(poster)) || (watch && !safeUrl(watch))){
st.className = "form-status err";
st.textContent = "اتأكد إن رابط البوستر ورابط المشاهدة بيبدؤوا بـ https://";
return;
}
var movie = normalizeExtra({
id: adminState.editingId || ("extra-" + Date.now().toString(36)),
ar: ar, en: en, year: $("mfYear").value, genre: $("mfGenre").value,
poster: poster, watch: watch, kind: $("mfKind").value, desc: $("mfDesc").value
}, adminState.movies.length);
if(adminState.editingId){
var idx = adminState.movies.findIndex(function(x){ return x.id === adminState.editingId; });
if(idx > -1) adminState.movies[idx] = movie; else adminState.movies.push(movie);
}else{
adminState.movies.push(movie);
}
resetMovieForm();
renderAdminMovies(); renderAdminStats(); setDirty(true);
st.className = "form-status ok";
st.textContent = "✅ اتجهز الفيلم — دوس «حفظ ونشر التعديلات» تحت عشان يظهر للزوار.";
});
function fillCreatorForm(){
var c = normalizeCreator(adminState.creator);
$("cfName").value = c.name;
$("cfAge").value = c.age;
$("cfPhoto").value = c.photo;
$("cfBio").value = c.bio;
}
["cfName","cfAge","cfPhoto","cfBio"].forEach(function(id){
$(id).addEventListener("input", function(){ setDirty(true); });
});
function collectCreator(){
return {
name: $("cfName").value.trim(),
age: $("cfAge").value.trim(),
bio: $("cfBio").value.trim(),
photo: safeUrl($("cfPhoto").value)
};
}
function showDashboard(created){
adminState.loggedIn = true;
$("adminLoginBox").hidden = true;
$("adminDash").hidden = false;
$("adminSavebar").hidden = false;
$("adminLogout").hidden = false;
renderAdminStats();
renderAdminMessages();
renderAdminMovies();
fillCreatorForm();
resetMovieForm();
setDirty(false, created
? "✅ تم إنشاء كلمة السر بنجاح — احفظها كويس، هي دي كلمة سر لوحة التحكم من دلوقتي."
: null);
$("adminBack").scrollTop = 0;
}
function showLogin(msg){
adminState.loggedIn = false;
$("adminLoginBox").hidden = false;
$("adminDash").hidden = true;
$("adminSavebar").hidden = true;
$("adminLogout").hidden = true;
var st = $("adminLoginStatus");
st.className = "form-status" + (msg ? " err" : "");
st.textContent = msg || "";
}
function adminLogin(password, silent){
var btn = $("adminLoginBtn");
var st = $("adminLoginStatus");
btn.disabled = true;
if(!silent){ st.className = "form-status"; st.textContent = "جاري الدخول..."; }
return apiPost("/api/admin/login", { password: password }).then(function(r){
if(r.status === 401){
try{ sessionStorage.removeItem("manoAdminPassword"); }catch(e){}
showLogin(silent ? "" : "كلمة السر غلط، اتأكد منها وحاول تاني.");
return null;
}
if(!r.ok) throw new Error("bad");
return r.json();
}).then(function(d){
btn.disabled = false;
if(!d) return;
adminState.password = password;
adminState.movies = (Array.isArray(d.movies) ? d.movies : []).map(normalizeExtra)
.filter(function(x){ return x.ar || x.en; });
adminState.messages = Array.isArray(d.messages) ? d.messages : [];
adminState.creator = normalizeCreator(d.creator);
adminState.views = Number(d.views) || 0;
try{ sessionStorage.setItem("manoAdminPassword", password); }catch(e){}
mergeExtraMovies(adminState.movies);
renderCreator(adminState.creator);
showDashboard(!!d.created);
if(d.created) toast("✅ تم إنشاء كلمة سر لوحة التحكم");
}).catch(function(){
btn.disabled = false;
showLogin(silent ? "" : "مش قادر أوصل للوحة التحكم دلوقتي، اتأكد من النت وحاول تاني.");
});
}
$("adminLoginForm").addEventListener("submit", function(e){
e.preventDefault();
var pw = $("adminPassword").value;
if(!pw){
var st = $("adminLoginStatus");
st.className = "form-status err";
st.textContent = "اكتب كلمة السر الأول.";
return;
}
adminLogin(pw, false).then(function(){ $("adminPassword").value = ""; });
});
$("adminSave").addEventListener("click", function(){
var btn = $("adminSave");
var creator = collectCreator();
if($("cfPhoto").value.trim() && !creator.photo){
setDirty(true);
$("adminSaveNote").textContent = "رابط صورة منشئ الموقع لازم يبدأ بـ https:// — صلّحه ودوس حفظ تاني.";
return;
}
btn.disabled = true;
btn.textContent = "جاري الحفظ والنشر...";
apiPost("/api/admin/save", {
password: adminState.password,
movies: adminState.movies,
creator: creator,
messages: adminState.messages
}).then(function(r){
if(r.status === 401){
try{ sessionStorage.removeItem("manoAdminPassword"); }catch(e){}
showLogin("انتهت الجلسة، ادخل كلمة السر تاني عشان تكمل.");
return null;
}
if(!r.ok) throw new Error("bad");
return r.json().catch(function(){ return {}; });
}).then(function(d){
btn.disabled = false;
btn.textContent = "حفظ ونشر التعديلات";
if(!d) return;
adminState.creator = creator;
mergeExtraMovies(adminState.movies);
renderCreator(creator);
setDirty(false, "✅ اتحفظت التعديلات واتنشرت على الموقع بنجاح، والزوار هيشوفوها على طول.");
toast("✅ اتنشرت التعديلات على الموقع");
}).catch(function(){
btn.disabled = false;
btn.textContent = "حفظ ونشر التعديلات";
setDirty(true);
$("adminSaveNote").textContent = "الحفظ ما تمش، اتأكد من النت ودوس «حفظ ونشر» تاني — تعديلاتك لسه موجودة هنا.";
});
});
$("adminLogout").addEventListener("click", function(){
try{ sessionStorage.removeItem("manoAdminPassword"); }catch(e){}
adminState.password = "";
adminState.movies = []; adminState.messages = []; adminState.creator = {};
showLogin("");
toast("تم تسجيل الخروج من لوحة التحكم");
});
function openAdmin(){
$("adminBack").hidden = false;
document.body.style.overflow = "hidden";
if(adminState.loggedIn) return;
var saved = "";
try{ saved = sessionStorage.getItem("manoAdminPassword") || ""; }catch(e){}
if(saved) adminLogin(saved, true);
else showLogin("");
}
function closeAdmin(){
$("adminBack").hidden = true;
document.body.style.overflow = "";
if(location.hash === "#admin"){
try{ history.replaceState(null, "", location.pathname + location.search); }
catch(e){ location.hash = ""; }
}
}
$("adminClose").addEventListener("click", closeAdmin);
document.addEventListener("keydown", function(e){
if(e.key === "Escape" && !$("adminBack").hidden) closeAdmin();
});
function checkAdminHash(){
if(location.hash === "#admin") openAdmin();
else if(!$("adminBack").hidden) closeAdmin();
}
window.addEventListener("hashchange", checkAdminHash);
checkAdminHash();
