/* مساعد مانو سينما الكتابي: بيتحمّل مع أول دوسة على العلامة بس */
(function(){
var btn=document.getElementById("manoAiBtn"), panel=document.getElementById("manoAiPanel"),
msgs=document.getElementById("manoAiMsgs"), chipsBox=document.getElementById("manoAiChips"),
form=document.getElementById("manoAiForm"), input=document.getElementById("manoAiInput"),
greeted=false;
var ctx={list:[],shown:{},criteria:null,film:null};
function esc2(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function addMsg(text,who,extraHTML){
var d=document.createElement("div"); d.className="mano-ai-msg "+who;
d.innerHTML=esc2(text)+(extraHTML||""); msgs.appendChild(d);
msgs.scrollTop=msgs.scrollHeight; return d;
}
/* ---------- فهم الكلام: تطبيع عربي مصري ---------- */
function norm(t){
t=String(t||"").toLowerCase();
t=t.replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);});
t=t.replace(/[ً-ٰٟ]/g,"").replace(/ـ/g,"");
t=t.replace(/[إأآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
try{ t=t.normalize("NFD").replace(/[\u0300-\u036f]/g,""); }catch(e){}
t=t.replace(/[!-/:-@\[-`{-~\u060c\u061b\u061f\u00ab\u00bb\u201c\u201d\u2018\u2019\u2026\u2022|\\]+/g," ").replace(/\s+/g," ").trim();
t=t.replace(/(.)\1{2,}/g,"$1$1");
return t;
}
function has(q,words){for(var i=0;i<words.length;i++){if(q.indexOf(norm(words[i]))>=0)return true;}return false;}
var STOP={};
("عايز عاوز عايزه نفسي هاتلي هات وريني دورلي دور على عن في من الى الي ليا لي انا احنا هو هي ده دي دا كده كدا ايه اي فيلم افلام فلم movie film please want watch عاوزين عايزين اديني اعرض شغل شغللي اشوف اتفرج اتفرج على رشح رشحلي اقترح اقترحلي ممكن لو سمحت يا مانو مانو mano عندك عندكم موجود فيه فيها يكون تكون حاجه حاجة واحد واحده شويه شوية كده النهارده النهاردة دلوقتي حالا بسرعه عم بطوله بطولة تمثيل اخراج إخراج الممثل النجم").split(" ").forEach(function(w){STOP[norm(w)]=1;});
function tokens(q){return q.split(" ").filter(function(w){return w.length>1&&!STOP[w];});}
/* ---------- فهم لغات تانية: كلمات مفتاحية مترجمة للعربي ---------- */
var LANG_WORDS={
"comedie":"كوميديا","comedia":"كوميديا","komodie":"كوميديا","komedi":"كوميديا","commedia":"كوميديا","lustig":"كوميديا","funny":"كوميديا","scary":"رعب","horreur":"رعب","terror":"رعب","miedo":"رعب","gruselig":"رعب","korku":"رعب","paura":"رعب","medo":"رعب","ужасы":"رعب","страшно":"رعب","horor":"رعب","darawna":"رعب",
"guerre":"حرب","guerra":"حرب","krieg":"حرب","savas":"حرب","война":"حرب","perang":"حرب","war":"حرب",
"drame":"دراما","dram":"دراما","dramma":"دراما","драма":"دراما",
"amour":"رومانسي","amor":"رومانسي","liebe":"رومانسي","romantik":"رومانسي","ask":"رومانسي","amore":"رومانسي","любовь":"رومانسي","cinta":"رومانسي","mohabbat":"رومانسي","romantic":"رومانسي",
"egyptien":"مصري","egipcio":"مصري","agyptisch":"مصري","misir":"مصري","egiziano":"مصري","egipcio":"مصري","египетский":"مصري","mesir":"مصري","misri":"مصري",
"indien":"هندي","indio":"هندي","indisch":"هندي","hint":"هندي","indiano":"هندي","индийский":"هندي",
"turc":"تركي","turco":"تركي","turkisch":"تركي","turk":"تركي","турецкий":"تركي","turki":"تركي",
"americain":"امريكي","americano":"امريكي","amerikanisch":"امريكي","amerikan":"امريكي","американский":"امريكي","amerika":"امريكي",
"nouveau":"حديث","nouvelle":"حديث","nuevo":"حديث","reciente":"حديث","neu":"حديث","neue":"حديث","yeni":"حديث","nuovo":"حديث","novo":"حديث","новый":"حديث","baru":"حديث","latest":"حديث","newest":"حديث","nayi":"حديث",
"celebre":"مشهور","famoso":"مشهور","beruhmt":"مشهور","unlu":"مشهور","famosa":"مشهور","известный":"مشهور","terkenal":"مشهور","famous":"مشهور","mashhoor":"مشهور",
"famille":"عائلي","enfants":"عائلي","familia":"عائلي","ninos":"عائلي","kinder":"عائلي","aile":"عائلي","cocuk":"عائلي","famiglia":"عائلي","bambini":"عائلي","familia":"عائلي","criancas":"عائلي","семья":"عائلي","дети":"عائلي","keluarga":"عائلي","anak":"عائلي","kids":"عائلي","children":"عائلي",
"aventure":"مغامرات","aventura":"مغامرات","abenteuer":"مغامرات","macera":"مغامرات","avventura":"مغامرات","приключения":"مغامرات","petualangan":"مغامرات",
"policier":"جريمة","crimen":"جريمة","krimi":"جريمة","suc":"جريمة","crimine":"جريمة","криминал":"جريمة","kriminal":"جريمة",
"documentaire":"وثائقي","documental":"وثائقي","dokumentation":"وثائقي","belgesel":"وثائقي","documentario":"وثائقي","документальный":"وثائقي","dokumenter":"وثائقي",
"dessin anime":"انيميشن","animacion":"انيميشن","animasyon":"انيميشن","animazione":"انيميشن","анимация":"انيميشن","animasi":"انيميشن",
"sous titres arabes":"مترجم عربي","subtitulos arabes":"مترجم عربي","arabische untertitel":"مترجم عربي","arapca dublaj":"مدبلج عربي","arapca altyazi":"مترجم عربي","sottotitoli arabi":"مترجم عربي","legendas arabes":"مترجم عربي","арабские субтитры":"مترجم عربي","subtitle arab":"مترجم عربي","dubbed":"مدبلج عربي","arabic":"عربي",
"bonjour":"سلام","salut":"سلام","hola":"سلام","hallo":"سلام","merhaba":"سلام","ciao":"سلام","ola":"سلام","привет":"سلام","halo":"سلام",
"merci":"شكرا","gracias":"شكرا","danke":"شكرا","tesekkur":"شكرا","grazie":"شكرا","obrigado":"شكرا","спасибо":"شكرا","terima kasih":"شكرا",
"je veux":"عايز","je voudrais":"عايز","quiero":"عايز","ich mochte":"عايز","ich will":"عايز","istiyorum":"عايز","voglio":"عايز","quero":"عايز","хочу":"عايز","saya mau":"عايز","mau":"عايز","chahiye":"عايز",
"pelicula":"فيلم","filme":"فيلم","фильм":"فيلم","sinema":"فيلم",
"autre":"غيرهم","otros":"غيرهم","andere":"غيرهم","baska":"غيرهم","altri":"غيرهم","outros":"غيرهم","другие":"غيرهم","lainnya":"غيرهم","more":"غيرهم","another":"غيرهم",
"joue":"شغله","reproduce":"شغله","abspielen":"شغله","oynat":"شغله","riproduci":"شغله","играй":"شغله","putar":"شغله","play it":"شغله"
,"eng":"رعب","griezelig":"رعب","liefde":"رومانسي","indiaas":"هندي","egyptisch":"مصري","turks":"تركي","nieuw":"حديث","bekend":"مشهور","bedankt":"شكرا","hoi":"سلام","grappig":"كوميديا",
"horror":"رعب","milosc":"رومانسي","indyjski":"هندي","egipski":"مصري","turecki":"تركي","nowy":"حديث","znany":"مشهور","dziekuje":"شكرا","czesc":"سلام","smieszny":"كوميديا",
"skrack":"رعب","karlek":"رومانسي","indisk":"هندي","egyptisk":"مصري","turkisk":"تركي","kand":"مشهور","tack":"شكرا","hej":"سلام","rolig":"كوميديا",
"gyser":"رعب","kaerlighed":"رومانسي","egyptisk":"مصري","tyrkisk":"تركي","beromt":"مشهور","tak":"شكرا","sjov":"كوميديا",
"kauhu":"رعب","rakkaus":"رومانسي","intialainen":"هندي","egyptilainen":"مصري","turkkilainen":"تركي","uusi":"حديث","kuuluisa":"مشهور","kiitos":"شكرا","hauska":"كوميديا",
"laska":"رومانسي","indicky":"هندي","egyptsky":"مصري","turecky":"تركي","novy":"حديث","slavny":"مشهور","dekuji":"شكرا","ahoj":"سلام","vtipny":"كوميديا",
"groaza":"رعب","dragoste":"رومانسي","egiptean":"مصري","turcesc":"تركي","celebru":"مشهور","multumesc":"شكرا","amuzant":"كوميديا",
"vigjatek":"كوميديا","szerelem":"رومانسي","indiai":"هندي","egyiptomi":"مصري","torok":"تركي","hires":"مشهور","koszonom":"شكرا","szia":"سلام",
"komedija":"كوميديا","strava":"رعب","ljubav":"رومانسي","indijski":"هندي","egipatski":"مصري","turski":"تركي","novi":"حديث","poznat":"مشهور","hvala":"شكرا","bok":"سلام",
"komedia":"كوميديا","siaubas":"رعب","meile":"رومانسي","indiskas":"هندي","egiptietiskas":"مصري","turkiskas":"تركي","naujas":"حديث","garsus":"مشهور","aciu":"شكرا","labas":"سلام",
"komedija":"كوميديا","sausmas":"رعب","milestiba":"رومانسي","indiesu":"هندي","egiptiesu":"مصري","turku":"تركي","jauns":"حديث","slavens":"مشهور","paldies":"شكرا","sveiki":"سلام",
"oodus":"رعب","armastus":"رومانسي","india":"هندي","egiptuse":"مصري","turgi":"تركي","kuulus":"مشهور","aitah":"شكرا","tere":"سلام","naljakas":"كوميديا",
"kinh di":"رعب","tinh yeu":"رومانسي","an do":"هندي","ai cap":"مصري","tho nhi ky":"تركي","moi":"حديث","noi tieng":"مشهور","cam on":"شكرا","xin chao":"سلام","hai huoc":"كوميديا",
"seram":"رعب","lucu":"كوميديا","vichekesho":"كوميديا","hofu":"رعب","mapenzi":"رومانسي","misri":"مصري","uturuki":"تركي","mpya":"حديث","maarufu":"مشهور","asante":"شكرا","jambo":"سلام",
"hasya":"كوميديا","daravna":"رعب","pyaar":"رومانسي","bharatiya":"هندي","shukriya":"شكرا","namaste":"سلام","dhanyavaad":"شكرا","aur dikhao":"غيرهم","chalao":"شغله","mazaak":"كوميديا",
"कॉमेडी":"كوميديا","हास्य":"كوميديا","डरावनी":"رعب","भय":"رعب","प्रेम":"رومانسي","रोमांटिक":"رومانسي","एक्शन":"اكشن","ड्रामा":"دراما","भारतीय":"هندي","मिस्र":"مصري","तुर्की":"تركي","नया":"حديث","प्रसिद्ध":"مشهور","परिवार":"عائلي","बच्चे":"عائلي","धन्यवाद":"شكرا","नमस्ते":"سلام","और दिखाओ":"غيرهم","चलाओ":"شغله","फिल्म":"فيلم",
"কমেডি":"كوميديا","ভয়":"رعب","ভালোবাসা":"رومانسي","ভারতীয়":"هندي","মিশরীয়":"مصري","তুর্কি":"تركي","নতুন":"حديث","বিখ্যাত":"مشهور","ধন্যবাদ":"شكرا","হ্যালো":"سلام",
"நகைச்சுவை":"كوميديا","பயம்":"رعب","காதல்":"رومانسي","இந்திய":"هندي","எகிப்திய":"مصري","புதிய":"حديث","புகழ்பெற்ற":"مشهور","நன்றி":"شكرا","வணக்கம்":"سلام",
"హాస్యం":"كوميديا","భయం":"رعب","ప్రేమ":"رومانسي","భారతీయ":"هندي","కొత్త":"حديث","ప్రసిద్ధ":"مشهور","ధన్యవాదాలు":"شكرا","నమస్కారం":"سلام",
"کامیڈی":"كوميديا","ڈراؤنی":"رعب","محبت":"رومانسي","بھارتی":"هندي","مصری":"مصري","ترکی":"تركي","نیا":"حديث","مشہور":"مشهور","شکریہ":"شكرا","السلام علیکم":"سلام","اور دکھاؤ":"غيرهم","چلاؤ":"شغله",
"کمدی":"كوميديا","ترسناک":"رعب","عاشقانه":"رومانسي","هندی":"هندي","جدید":"حديث","معروف":"مشهور","ممنون":"شكرا","سلام":"سلام","بیشتر":"غيرهم","پخش کن":"شغله",
"комедія":"كوميديا","жахи":"رعب","кохання":"رومانسي","індійський":"هندي","єгипетський":"مصري","турецький":"تركي","новий":"حديث","відомий":"مشهور","дякую":"شكرا","привіт":"سلام","ще":"غيرهم",
"комедия":"كوميديا","ужас":"رعب","индийски":"هندي","египетски":"مصري","турски":"تركي","нов":"حديث","известен":"مشهور","благодаря":"شكرا","здравей":"سلام",
"κωμωδία":"كوميديا","τρόμου":"رعب","αγάπη":"رومانسي","ινδική":"هندي","αιγυπτιακή":"مصري","τουρκική":"تركي","νέα":"حديث","διάσημη":"مشهور","ευχαριστώ":"شكرا","γεια":"سلام","περισσότερα":"غيرهم",
"קומדיה":"كوميديا","אימה":"رعب","אהבה":"رومانسي","הודי":"هندي","מצרי":"مصري","טורקי":"تركي","חדש":"حديث","מפורסם":"مشهور","תודה":"شكرا","שלום":"سلام","עוד":"غيرهم",
"ตลก":"كوميديا","สยอง":"رعب","รัก":"رومانسي","อินเดีย":"هندي","อียิปต์":"مصري","ตุรกี":"تركي","ใหม่":"حديث","ดัง":"مشهور","ขอบคุณ":"شكرا","สวัสดี":"سلام","อีก":"غيرهم",
"喜剧":"كوميديا","恐怖":"رعب","爱情":"رومانسي","印度":"هندي","埃及":"مصري","土耳其":"تركي","著名":"مشهور","谢谢":"شكرا","你好":"سلام","家庭":"عائلي","动作":"اكشن","剧情":"دراما","更多":"غيرهم","播放":"شغله",
"コメディ":"كوميديا","ホラー":"رعب","恋愛":"رومانسي","インド":"هندي","エジプト":"مصري","トルコ":"تركي","新しい":"حديث","有名":"مشهور","ありがとう":"شكرا","こんにちは":"سلام","家族":"عائلي","アクション":"اكشن","もっと":"غيرهم","再生":"شغله",
"코미디":"كوميديا","공포":"رعب","사랑":"رومانسي","인도":"هندي","이집트":"مصري","터키":"تركي","유명한":"مشهور","감사합니다":"شكرا","안녕하세요":"سلام","가족":"عائلي","액션":"اكشن","더":"غيرهم","재생":"شغله",
"qui es tu":"مين انت","quien eres":"مين انت","wer bist du":"مين انت","kimsin":"مين انت","chi sei":"مين انت","quem e voce":"مين انت","siapa kamu":"مين انت","кто ты":"مين انت","तुम कौन हो":"مين انت","آپ کون ہیں":"مين انت","شما کی هستید":"مين انت","wie ben je":"مين انت","kim jestes":"مين انت","你是谁":"مين انت","あなたは誰":"مين انت","누구세요":"مين انت",
"similaire":"زيه","similar":"زيه","ahnlich":"زيه","benzer":"زيه","simile":"زيه","semelhante":"زيه","serupa":"زيه","похожий":"زيه","जैसा":"زيه","مشابه":"زيه","类似":"زيه","似た":"زيه","비슷한":"زيه"
};
function translateQuery(q){
var extra=[];
Object.keys(LANG_WORDS).forEach(function(k){
if(q.indexOf(norm(k))>=0&&extra.indexOf(LANG_WORDS[k])<0)extra.push(LANG_WORDS[k]);
});
return extra.length?q+" "+extra.join(" "):q;
}
function detectLang(raw){
var t=String(raw||"");
var scripts=[["hi",/[\u0900-\u097f]/],["bn",/[\u0980-\u09ff]/],["pa",/[\u0a00-\u0a7f]/],["gu",/[\u0a80-\u0aff]/],["ta",/[\u0b80-\u0bff]/],["te",/[\u0c00-\u0c7f]/],["kn",/[\u0c80-\u0cff]/],["ml",/[\u0d00-\u0d7f]/],["th",/[\u0e00-\u0e7f]/],["he",/[\u0590-\u05ff]/],["el",/[\u0370-\u03ff]/],["hy",/[\u0530-\u058f]/],["ka",/[\u10a0-\u10ff]/],["ko",/[\uac00-\ud7af]/],["ja",/[\u3040-\u30ff]/],["zh",/[\u4e00-\u9fff]/]];
for(var i=0;i<scripts.length;i++){if(scripts[i][1].test(t))return scripts[i][0];}
if(/[\u0400-\u04ff]/.test(t)){
if(/[\u0456\u0457\u0454\u0491\u0406\u0407\u0404\u0490]/.test(t))return "uk";
return "ru";
}
var ar=(t.match(/[\u0600-\u06ff]/g)||[]).length;
var lat=(t.match(/[a-zA-Z\u00c0-\u024f]/g)||[]).length;
if(ar>0&&ar>=lat){
if(/خواهم|هستم/.test(t))return "fa";
if(/[\u0679\u0688\u0691\u06d2\u06be\u06ba\u06c1]/.test(t))return "ur";
if(/[\u067e\u0686\u06af\u0698]/.test(t))return "fa";
return "ar";
}
var q=" "+norm(t)+" ";
var marks={fr:[" je "," veux "," voudrais "," bonjour "," merci "," comedie "," horreur "," egyptien "," film "],
es:[" quiero "," hola "," gracias "," pelicula "," comedia "," egipcio "," una "],
de:[" ich "," mochte "," hallo "," danke "," komodie "," agyptisch "," einen "],
tr:[" istiyorum "," merhaba "," tesekkur "," komedi "," korku "," turk "," bir "],
it:[" voglio "," ciao "," grazie "," commedia "," egiziano "," un film "," vorrei "],
pt:[" quero "," ola "," obrigado "," filme "," comedia "," egipcio "," um "],
id:[" saya "," mau "," halo "," terima kasih "," komedi "," mesir "," film "],
nl:[" ik "," wil "," hallo "," bedankt "," komedie "," egyptisch "," een film "],
pl:[" chce "," czesc "," dziekuje "," komedia "," komedie "," egipski "," egipska "," film "],
sv:[" jag "," vill "," hej "," tack "," komedi "," egyptisk "," en film "],
da:[" jeg "," vil "," hej "," tak "," komedie "," egyptisk "," en film "],
fi:[" haluan "," hei "," kiitos "," komedia "," egyptilainen "," elokuva "],
cs:[" chci "," ahoj "," dekuji "," komedie "," egyptsky "," film "],
ro:[" vreau "," salut "," multumesc "," comedie "," egiptean "," un film "],
hu:[" szeretnek "," szia "," koszonom "," vigjatek "," egyiptomi "," film "],
vi:[" toi "," muon "," xin chao "," cam on "," phim "," ai cap "],
sw:[" nataka "," jambo "," asante "," filamu "," misri "]};
var best="en",bestN=0;
Object.keys(marks).forEach(function(l){
var n=0; marks[l].forEach(function(w){if(q.indexOf(w)>=0)n++;});
if(n>bestN){bestN=n;best=l;}
});
return best;
}
var L10N={
en:{rec:"Here are my picks for you — tap Watch and the film plays right away:",more:"Sure, here are different choices:",near:"I don't have exactly that, but these are the closest great picks in the library:",watch:"▶ Watch",det:"Details",yt:"▶ Via YouTube — ads may appear",ar:"💬 In Arabic / Arabic subtitles",free:"🆓 Free • No ads",hello:"Welcome to MANO CINEMA 🎬 I'm your assistant. Tell me your mood or the kind of film you want — Egyptian, comedy, horror, Arabic-subtitled — and I'll recommend from the library right away.",thanks:"You're welcome 🎬 Enjoy the film, and if you need another pick or hit any problem, I'm right here.",who:"I'm the MANO CINEMA assistant. I recommend real films from our library and help with any site problem. Tell me your mood and I'll find you a film.",fallback:"Got it. Here are picks from the MANO library that may suit you — tell me a genre, a country, or an actor you like and I'll narrow it down:",notfound:"I searched the MANO library and that film isn't with us yet — we only add films that are legally free, and the library keeps growing. Here are the closest great choices:"},
fr:{rec:"Voici mes recommandations — touchez Regarder et le film démarre tout de suite :",more:"Bien sûr, voici d'autres choix :",near:"Je n'ai pas exactement ça, mais voici les choix les plus proches :",watch:"▶ Regarder",det:"Détails",yt:"▶ Via YouTube — des pubs peuvent apparaître",ar:"💬 En arabe / sous-titres arabes",free:"🆓 Gratuit • Sans pub",hello:"Bienvenue sur MANO CINEMA 🎬 Je suis votre assistant. Dites-moi votre humeur ou le genre de film — égyptien, comédie, horreur — et je vous recommande tout de suite.",thanks:"Avec plaisir 🎬 Bon film ! Si vous voulez une autre recommandation, je suis là.",who:"Je suis l'assistant de MANO CINEMA. Je recommande de vrais films de notre bibliothèque et j'aide pour tout problème du site.",fallback:"Compris. Voici des choix de la bibliothèque MANO — dites-moi un genre, un pays ou un acteur et j'affinerai :",notfound:"J'ai cherché dans la bibliothèque MANO : ce film n'y est pas encore. Voici les choix les plus proches :"},
es:{rec:"Aquí tienes mis recomendaciones — toca Ver y la película empieza al instante:",more:"Claro, aquí tienes otras opciones:",near:"No tengo exactamente eso, pero estas son las opciones más cercanas:",watch:"▶ Ver",det:"Detalles",yt:"▶ Vía YouTube — puede haber anuncios",ar:"💬 En árabe / subtítulos en árabe",free:"🆓 Gratis • Sin anuncios",hello:"Bienvenido a MANO CINEMA 🎬 Soy tu asistente. Dime tu ánimo o el tipo de película — egipcia, comedia, terror — y te recomiendo al instante.",thanks:"De nada 🎬 Disfruta la película; si necesitas otra recomendación, aquí estoy.",who:"Soy el asistente de MANO CINEMA. Recomiendo películas reales de nuestra biblioteca y ayudo con cualquier problema del sitio.",fallback:"Entendido. Aquí hay opciones de la biblioteca MANO — dime un género, un país o un actor y afino la búsqueda:",notfound:"Busqué en la biblioteca MANO y esa película aún no está. Aquí tienes las opciones más cercanas:"},
de:{rec:"Hier sind meine Empfehlungen — tippe auf Ansehen und der Film startet sofort:",more:"Gerne, hier sind andere Auswahlmöglichkeiten:",near:"Genau das habe ich nicht, aber das sind die nächsten tollen Treffer:",watch:"▶ Ansehen",det:"Details",yt:"▶ Über YouTube — Werbung möglich",ar:"💬 Auf Arabisch / arabische Untertitel",free:"🆓 Kostenlos • Keine Werbung",hello:"Willkommen bei MANO CINEMA 🎬 Ich bin dein Assistent. Sag mir deine Stimmung oder Filmart — ägyptisch, Komödie, Horror — und ich empfehle sofort.",thanks:"Gern geschehen 🎬 Viel Spaß beim Film; wenn du noch eine Empfehlung brauchst, bin ich da.",who:"Ich bin der MANO CINEMA Assistent. Ich empfehle echte Filme aus unserer Bibliothek und helfe bei Problemen.",fallback:"Verstanden. Hier sind Treffer aus der MANO Bibliothek — nenne Genre, Land oder Schauspieler und ich grenze ein:",notfound:"Ich habe in der MANO Bibliothek gesucht: Dieser Film ist noch nicht da. Hier sind die nächsten Treffer:"},
tr:{rec:"İşte önerilerim — İzle'ye dokun, film hemen başlasın:",more:"Tabii, işte farklı seçenekler:",near:"Tam o yok ama kütüphanedeki en yakın güzel seçenekler bunlar:",watch:"▶ İzle",det:"Detaylar",yt:"▶ YouTube üzerinden — reklam çıkabilir",ar:"💬 Arapça / Arapça altyazı",free:"🆓 Ücretsiz • Reklamsız",hello:"MANO CINEMA'ya hoş geldin 🎬 Ben asistanınım. Ruh halini ya da film türünü söyle — Mısır, komedi, korku — hemen önereyim.",thanks:"Rica ederim 🎬 İyi seyirler; başka öneri istersen buradayım.",who:"Ben MANO CINEMA asistanıyım. Kütüphanemizden gerçek filmler öneririm ve site sorunlarına yardım ederim.",fallback:"Anladım. İşte MANO kütüphanesinden seçenekler — tür, ülke ya da oyuncu söyle, daraltayım:",notfound:"MANO kütüphanesinde aradım, o film henüz yok. İşte en yakın seçenekler:"},
it:{rec:"Ecco i miei consigli — tocca Guarda e il film parte subito:",more:"Certo, ecco altre scelte:",near:"Non ho esattamente quello, ma queste sono le scelte più vicine:",watch:"▶ Guarda",det:"Dettagli",yt:"▶ Via YouTube — possono apparire annunci",ar:"💬 In arabo / sottotitoli arabi",free:"🆓 Gratis • Senza annunci",hello:"Benvenuto su MANO CINEMA 🎬 Sono il tuo assistente. Dimmi il tuo umore o il genere — egiziano, commedia, horror — e ti consiglio subito.",thanks:"Prego 🎬 Buon film! Se vuoi un altro consiglio, sono qui.",who:"Sono l'assistente di MANO CINEMA. Consiglio veri film dalla nostra biblioteca e aiuto con ogni problema del sito.",fallback:"Capito. Ecco scelte dalla biblioteca MANO — dimmi genere, paese o attore e restringo la ricerca:",notfound:"Ho cercato nella biblioteca MANO: quel film non c'è ancora. Ecco le scelte più vicine:"},
pt:{rec:"Aqui estão as minhas recomendações — toca em Ver e o filme começa já:",more:"Claro, aqui estão outras opções:",near:"Não tenho exatamente isso, mas estas são as opções mais próximas:",watch:"▶ Ver",det:"Detalhes",yt:"▶ Via YouTube — podem aparecer anúncios",ar:"💬 Em árabe / legendas em árabe",free:"🆓 Grátis • Sem anúncios",hello:"Bem-vindo ao MANO CINEMA 🎬 Sou o teu assistente. Diz-me o teu humor ou o género — egípcio, comédia, terror — e recomendo já.",thanks:"De nada 🎬 Bom filme! Se quiseres outra recomendação, estou aqui.",who:"Sou o assistente do MANO CINEMA. Recomendo filmes reais da nossa biblioteca e ajudo com qualquer problema do site.",fallback:"Entendido. Aqui estão opções da biblioteca MANO — diz-me género, país ou ator e afino a busca:",notfound:"Procurei na biblioteca MANO: esse filme ainda não está lá. Aqui estão as opções mais próximas:"},
id:{rec:"Ini rekomendasiku — ketuk Tonton dan film langsung mulai:",more:"Tentu, ini pilihan lain:",near:"Aku tidak punya persis itu, tapi ini pilihan terdekat:",watch:"▶ Tonton",det:"Detail",yt:"▶ Via YouTube — iklan mungkin muncul",ar:"💬 Bahasa Arab / subtitle Arab",free:"🆓 Gratis • Tanpa iklan",hello:"Selamat datang di MANO CINEMA 🎬 Aku asistenmu. Beritahu suasana hati atau genre film — Mesir, komedi, horor — dan aku rekomendasikan sekarang.",thanks:"Sama-sama 🎬 Selamat menonton! Kalau mau rekomendasi lain, aku di sini.",who:"Aku asisten MANO CINEMA. Aku merekomendasikan film asli dari perpustakaan kami dan membantu masalah situs apa pun.",fallback:"Paham. Ini pilihan dari perpustakaan MANO — sebut genre, negara, atau aktor dan aku persempit:",notfound:"Aku cari di perpustakaan MANO: film itu belum ada. Ini pilihan terdekat:"},
ru:{rec:"Вот мои рекомендации — нажми «Смотреть», и фильм начнётся сразу:",more:"Конечно, вот другие варианты:",near:"Точно такого нет, но вот самые близкие отличные варианты:",watch:"▶ Смотреть",det:"Подробнее",yt:"▶ Через YouTube — возможна реклама",ar:"💬 На арабском / арабские субтитры",free:"🆓 Бесплатно • Без рекламы",hello:"Добро пожаловать в MANO CINEMA 🎬 Я твой помощник. Скажи настроение или жанр — египетский, комедия, ужасы — и я сразу посоветую фильм.",thanks:"Пожалуйста 🎬 Приятного просмотра! Если нужна ещё рекомендация, я здесь.",who:"Я помощник MANO CINEMA. Советую настоящие фильмы из нашей библиотеки и помогаю с проблемами сайта.",fallback:"Понял. Вот варианты из библиотеки MANO — назови жанр, страну или актёра, и я уточню:",notfound:"Я поискал в библиотеке MANO: этого фильма пока нет. Вот самые близкие варианты:"},
uk:{rec:"Ось мої рекомендації — натисни «Дивитися», і фільм почнеться одразу:",more:"Звісно, ось інші варіанти:",near:"Точно такого немає, але ось найближчі чудові варіанти:",watch:"▶ Дивитися",det:"Деталі",yt:"▶ Через YouTube — можлива реклама",ar:"💬 Арабською / арабські субтитри",free:"🆓 Безкоштовно • Без реклами",hello:"Ласкаво просимо до MANO CINEMA 🎬 Я твій помічник. Скажи настрій або жанр — єгипетський, комедія, жахи — і я одразу пораджу фільм.",thanks:"Будь ласка 🎬 Приємного перегляду! Якщо потрібна ще рекомендація, я тут.",who:"Я помічник MANO CINEMA. Раджу справжні фільми з нашої бібліотеки й допомагаю з проблемами сайту.",fallback:"Зрозумів. Ось варіанти з бібліотеки MANO — назви жанр, країну або актора, і я уточню:",notfound:"Я пошукав у бібліотеці MANO: цього фільму ще немає. Ось найближчі варіанти:"},
hi:{rec:"ये मेरी पसंद हैं — देखें दबाओ और फिल्म तुरंत शुरू होगी:",more:"ज़रूर, ये दूसरे विकल्प हैं:",near:"ठीक वैसा नहीं है, लेकिन ये सबसे करीब बेहतरीन विकल्प हैं:",watch:"▶ देखें",det:"विवरण",yt:"▶ YouTube के ज़रिए — विज्ञापन आ सकते हैं",ar:"💬 अरबी में / अरबी उपशीर्षक",free:"🆓 मुफ़्त • बिना विज्ञापन",hello:"MANO CINEMA में स्वागत है 🎬 मैं तुम्हारा सहायक हूँ। अपना मूड या फिल्म की किस्म बताओ — मिस्री, कॉमेडी, डरावनी — और मैं तुरंत सलाह दूँगा।",thanks:"आपका स्वागत है 🎬 फिल्म का आनंद लो! और सलाह चाहिए तो मैं यहीं हूँ।",who:"मैं MANO CINEMA का सहायक हूँ। हमारी लाइब्रेरी की असली फिल्में सुझाता हूँ और साइट की हर समस्या में मदद करता हूँ।",fallback:"समझ गया। ये MANO लाइब्रेरी के विकल्प हैं — किस्म, देश या अभिनेता बताओ, मैं खोज छोटी कर दूँगा:",notfound:"मैंने MANO लाइब्रेरी में खोजा: वह फिल्म अभी नहीं है। ये सबसे करीब विकल्प हैं:"},
ur:{rec:"یہ میری پسند ہیں — دیکھیں دبائیں اور فلم فوراً شروع ہو جائے گی:",more:"ضرور، یہ دوسرے انتخاب ہیں:",near:"بالکل ویسا نہیں ہے، لیکن یہ سب سے قریبی بہترین انتخاب ہیں:",watch:"▶ دیکھیں",det:"تفصیلات",yt:"▶ یوٹیوب کے ذریعے — اشتہارات آ سکتے ہیں",ar:"💬 عربی میں / عربی سب ٹائٹلز",free:"🆓 مفت • بغیر اشتہار",hello:"MANO CINEMA میں خوش آمدید 🎬 میں آپ کا معاون ہوں۔ اپنا موڈ یا فلم کی قسم بتائیں — مصری، کامیڈی، ڈراؤنی — اور میں فوراً تجویز دوں گا۔",thanks:"خوش آمدید 🎬 فلم کا لطف اٹھائیں! اور تجویز چاہیے تو میں یہیں ہوں۔",who:"میں MANO CINEMA کا معاون ہوں۔ ہماری لائبریری کی اصل فلمیں تجویز کرتا ہوں اور سائٹ کی ہر مشکل میں مدد کرتا ہوں۔",fallback:"سمجھ گیا۔ یہ MANO لائبریری کے انتخاب ہیں — قسم، ملک یا اداکار بتائیں، میں تلاش محدود کر دوں گا:",notfound:"میں نے MANO لائبریری میں تلاش کیا: وہ فلم ابھی نہیں ہے۔ یہ سب سے قریبی انتخاب ہیں:"},
fa:{rec:"این پیشنهادهای من است — تماشا را بزن و فیلم فوراً شروع می‌شود:",more:"حتماً، این انتخاب‌های دیگر است:",near:"دقیقاً آن را ندارم، اما این‌ها نزدیک‌ترین انتخاب‌های خوب‌اند:",watch:"▶ تماشا",det:"جزئیات",yt:"▶ از طریق یوتیوب — ممکن است تبلیغ بیاید",ar:"💬 به عربی / زیرنویس عربی",free:"🆓 رایگان • بدون تبلیغ",hello:"به MANO CINEMA خوش آمدی 🎬 من دستیار توام. حالت یا نوع فیلم را بگو — مصری، کمدی، ترسناک — و فوراً پیشنهاد می‌دهم.",thanks:"خواهش می‌کنم 🎬 از فیلم لذت ببر! اگر پیشنهاد دیگری خواستی، اینجام.",who:"من دستیار MANO CINEMA هستم. فیلم‌های واقعی کتابخانه‌مان را پیشنهاد می‌دهم و در هر مشکل سایت کمک می‌کنم.",fallback:"فهمیدم. این انتخاب‌های کتابخانه MANO است — نوع، کشور یا بازیگر بگو تا دقیق‌تر کنم:",notfound:"در کتابخانه MANO گشتم: آن فیلم هنوز نیست. این نزدیک‌ترین انتخاب‌هاست:"},
nl:{rec:"Hier zijn mijn aanbevelingen — tik op Kijken en de film start meteen:",more:"Natuurlijk, hier zijn andere keuzes:",near:"Precies dat heb ik niet, maar dit zijn de dichtstbijzijnde keuzes:",watch:"▶ Kijken",det:"Details",yt:"▶ Via YouTube — advertenties mogelijk",ar:"💬 In het Arabisch / Arabische ondertiteling",free:"🆓 Gratis • Geen advertenties",hello:"Welkom bij MANO CINEMA 🎬 Ik ben je assistent. Vertel je stemming of genre — Egyptisch, komedie, horror — en ik raad meteen iets aan.",thanks:"Graag gedaan 🎬 Veel kijkplezier! Als je nog een tip wilt, ben ik hier.",who:"Ik ben de MANO CINEMA-assistent. Ik raad echte films uit onze bibliotheek aan en help bij elk siteprobleem.",fallback:"Begrepen. Hier zijn keuzes uit de MANO-bibliotheek — noem genre, land of acteur en ik verfijn:",notfound:"Ik heb in de MANO-bibliotheek gezocht: die film is er nog niet. Hier zijn de dichtstbijzijnde keuzes:"},
pl:{rec:"Oto moje propozycje — dotknij Oglądaj, a film zacznie się od razu:",more:"Jasne, oto inne opcje:",near:"Dokładnie tego nie mam, ale to najbliższe świetne opcje:",watch:"▶ Oglądaj",det:"Szczegóły",yt:"▶ Przez YouTube — mogą pojawić się reklamy",ar:"💬 Po arabsku / arabskie napisy",free:"🆓 Za darmo • Bez reklam",hello:"Witaj w MANO CINEMA 🎬 Jestem twoim asystentem. Powiedz nastrój lub gatunek — egipski, komedia, horror — a od razu coś polecę.",thanks:"Proszę bardzo 🎬 Miłego oglądania! Jeśli chcesz kolejną propozycję, jestem tutaj.",who:"Jestem asystentem MANO CINEMA. Polecam prawdziwe filmy z naszej biblioteki i pomagam w problemach ze stroną.",fallback:"Rozumiem. Oto opcje z biblioteki MANO — podaj gatunek, kraj lub aktora, a zawężę wybór:",notfound:"Szukałem w bibliotece MANO: tego filmu jeszcze nie ma. Oto najbliższe opcje:"},
el:{rec:"Ορίστε οι προτάσεις μου — πάτα Παρακολούθηση και η ταινία ξεκινά αμέσως:",more:"Φυσικά, ορίστε άλλες επιλογές:",near:"Δεν έχω ακριβώς αυτό, αλλά αυτές είναι οι πιο κοντινές επιλογές:",watch:"▶ Παρακολούθηση",det:"Λεπτομέρειες",yt:"▶ Μέσω YouTube — μπορεί να εμφανιστούν διαφημίσεις",ar:"💬 Στα αραβικά / αραβικοί υπότιτλοι",free:"🆓 Δωρεάν • Χωρίς διαφημίσεις",hello:"Καλώς ήρθες στο MANO CINEMA 🎬 Είμαι ο βοηθός σου. Πες μου διάθεση ή είδος — αιγυπτιακή, κωμωδία, τρόμου — και προτείνω αμέσως.",thanks:"Παρακαλώ 🎬 Καλή ταινία! Αν θέλεις άλλη πρόταση, είμαι εδώ.",who:"Είμαι ο βοηθός του MANO CINEMA. Προτείνω πραγματικές ταινίες από τη βιβλιοθήκη μας και βοηθώ σε κάθε πρόβλημα.",fallback:"Κατάλαβα. Ορίστε επιλογές από τη βιβλιοθήκη MANO — πες είδος, χώρα ή ηθοποιό και θα το στενέψω:",notfound:"Έψαξα στη βιβλιοθήκη MANO: αυτή η ταινία δεν υπάρχει ακόμη. Ορίστε οι πιο κοντινές επιλογές:"},
he:{rec:"הנה ההמלצות שלי — הקש צפה והסרט יתחיל מיד:",more:"בטח, הנה אפשרויות אחרות:",near:"אין לי בדיוק את זה, אבל אלה האפשרויות הקרובות ביותר:",watch:"▶ צפה",det:"פרטים",yt:"▶ דרך YouTube — ייתכנו פרסומות",ar:"💬 בערבית / כתוביות בערבית",free:"🆓 חינם • בלי פרסומות",hello:"ברוך הבא ל-MANO CINEMA 🎬 אני העוזר שלך. ספר לי מצב רוח או סוג — מצרי, קומדיה, אימה — ואמליץ מיד.",thanks:"בבקשה 🎬 תהנה מהסרט! אם תרצה המלצה נוספת, אני כאן.",who:"אני העוזר של MANO CINEMA. אני ממליץ על סרטים אמיתיים מהספרייה שלנו ועוזר בכל בעיה באתר.",fallback:"הבנתי. הנה אפשרויות מספריית MANO — ציין סוג, מדינה או שחקן ואצמצם:",notfound:"חיפשתי בספריית MANO: הסרט הזה עוד לא שם. הנה האפשרויות הקרובות ביותר:"},
th:{rec:"นี่คือคำแนะนำของฉัน — แตะ ดู แล้วหนังจะเริ่มทันที:",more:"ได้เลย นี่คือตัวเลือกอื่น:",near:"ฉันไม่มีแบบนั้นเป๊ะ ๆ แต่นี่คือตัวเลือกที่ใกล้ที่สุด:",watch:"▶ ดู",det:"รายละเอียด",yt:"▶ ผ่าน YouTube — อาจมีโฆษณา",ar:"💬 ภาษาอาหรับ / ซับไตเติลอาหรับ",free:"🆓 ฟรี • ไม่มีโฆษณา",hello:"ยินดีต้อนรับสู่ MANO CINEMA 🎬 ฉันคือผู้ช่วยของคุณ บอกอารมณ์หรือแนวหนัง — อียิปต์ ตลก สยอง — แล้วฉันจะแนะนำทันที",thanks:"ยินดีครับ 🎬 ขอให้สนุกกับหนัง! ถ้าต้องการคำแนะนำอีก ฉันอยู่ตรงนี้",who:"ฉันคือผู้ช่วยของ MANO CINEMA ฉันแนะนำหนังจริงจากห้องสมุดของเราและช่วยทุกปัญหาของเว็บ",fallback:"เข้าใจแล้ว นี่คือตัวเลือกจากห้องสมุด MANO — บอกแนว ประเทศ หรือนักแสดง แล้วฉันจะแคบลงให้:",notfound:"ฉันค้นในห้องสมุด MANO แล้ว: หนังเรื่องนั้นยังไม่มี นี่คือตัวเลือกที่ใกล้ที่สุด:"},
zh:{rec:"这是我的推荐 — 点“观看”，电影马上开始:",more:"当然，这是其他选择:",near:"我没有完全一样的，但这些是最接近的好选择:",watch:"▶ 观看",det:"详情",yt:"▶ 通过 YouTube — 可能出现广告",ar:"💬 阿拉伯语 / 阿拉伯语字幕",free:"🆓 免费 • 无广告",hello:"欢迎来到 MANO CINEMA 🎬 我是你的助手。告诉我你的心情或类型 — 埃及、喜剧、恐怖 — 我马上推荐。",thanks:"不客气 🎬 祝观影愉快!如果还想推荐，我在这里。",who:"我是 MANO CINEMA 的助手。我推荐我们片库里的真实电影，并帮助解决网站问题。",fallback:"明白了。这是 MANO 片库的选择 — 告诉我类型、国家或演员，我来缩小范围:",notfound:"我在 MANO 片库里找过了:那部电影还没有。这是最接近的选择:"},
ja:{rec:"おすすめはこちら — 「見る」をタップすると映画がすぐ始まります:",more:"もちろん、他の選択肢はこちら:",near:"ぴったりのはありませんが、最も近い良い選択肢はこちら:",watch:"▶ 見る",det:"詳細",yt:"▶ YouTube経由 — 広告が出る場合があります",ar:"💬 アラビア語 / アラビア語字幕",free:"🆓 無料 • 広告なし",hello:"MANO CINEMAへようこそ 🎬 私はあなたのアシスタントです。気分やジャンル — エジプト、コメディ、ホラー — を教えてください。すぐおすすめします。",thanks:"どういたしまして 🎬 映画をお楽しみください!別の提案が欲しければここにいます。",who:"私はMANO CINEMAのアシスタントです。ライブラリの実在の映画をおすすめし、サイトの問題を手伝います。",fallback:"分かりました。MANOライブラリの選択肢はこちら — ジャンル、国、俳優を教えてください。絞り込みます:",notfound:"MANOライブラリを探しました:その映画はまだありません。最も近い選択肢はこちら:"},
ko:{rec:"추천작입니다 — 보기를 누르면 영화가 바로 시작됩니다:",more:"물론이죠, 다른 선택지입니다:",near:"정확히 그건 없지만 가장 가까운 좋은 선택지입니다:",watch:"▶ 보기",det:"자세히",yt:"▶ YouTube를 통해 — 광고가 나올 수 있습니다",ar:"💬 아랍어 / 아랍어 자막",free:"🆓 무료 • 광고 없음",hello:"MANO CINEMA에 오신 것을 환영합니다 🎬 저는 당신의 도우미입니다. 기분이나 장르 — 이집트, 코미디, 공포 — 를 말해 주세요. 바로 추천하겠습니다.",thanks:"천만에요 🎬 영화 즐겁게 보세요! 다른 추천이 필요하면 여기 있습니다.",who:"저는 MANO CINEMA 도우미입니다. 우리 라이브러리의 실제 영화를 추천하고 사이트 문제를 돕습니다.",fallback:"알겠습니다. MANO 라이브러리 선택지입니다 — 장르, 국가, 배우를 말해 주면 좁혀 드리겠습니다:",notfound:"MANO 라이브러리를 찾았습니다: 그 영화는 아직 없습니다. 가장 가까운 선택지입니다:"}
};
function loc(key,arText){
var l=(ctx.lang&&L10N[ctx.lang])?L10N[ctx.lang]:(ctx.lang&&ctx.lang!=="ar"?L10N.en:null);
return l&&l[key]?l[key]:arText;
}
var GENRE_WORDS=[
["أكشن",["اكشن","قتال","ضرب","مطاردات","مطاردة","action","حماس","ادرينالين","انفجارات","حرب","معارك"]],
["كوميديا",["كوميدي","كوميديا","ضحك","اضحك","مضحك","هزار","فكاهي","comedy","funny","نكت","مسخره"]],
["رعب",["رعب","خوف","اخاف","مرعب","مخيف","horror","اشباح","شبح","زومبي","مصاص","فامباير","جن","عفاريت"]],
["دراما",["دراما","حزين","زعلان","مشاعر","drama","ابكي","عياط","مؤثر","انساني","اجتماعي"]],
["خيال علمي",["خيال علمي","فضاء","كائنات فضائيه","روبوت","مستقبل","sci fi","scifi","قمر","كواكب","سفر عبر الزمن"]],
["جريمة",["جريمه","عصابات","عصابه","crime","نوار","مافيا","سرقه","لصوص","محقق","بوليسي","شرطه"]],
["إثارة",["اثاره","تشويق","thriller","غموض","غامض","لغز","مفاجات","توتر"]],
["أنيميشن",["انيميشن","كرتون","animation","رسوم متحركه","انمي","anime"]],
["وثائقي",["وثائقي","وثائقيات","حقيقي","documentary","ناسا","تاريخي وثائقي","طبيعه","حيوانات"]],
["رومانسي",["رومانسي","رومانسيه","حب","عشق","romance","غرام","قلب"]],
["عائلي",["عائلي","اطفال","عيال","family","للعيله","مع العيله","ابني","بنتي","صغيرين"]],
["مغامرات",["مغامرات","مغامره","adventure","رحله","كنز","بحر","قراصنه","سفر"]],
["فانتازيا",["فانتازيا","سحر","fantasy","تنين","ساحر","اسطوري","خيالي"]]
];
var COUNTRY_WORDS=[
["مصر",["مصري","مصريه","مصر","egyptian","egypt","القاهره"]],
["تركيا",["تركي","تركيه","تركيا","turkish","turkey"]],
["الهند",["هندي","هنديه","الهند","bollywood","indian","india"]],
["أمريكا",["امريكي","امريكا","هوليوود","american","usa","hollywood"]],
["بريطانيا",["بريطاني","انجليزي","بريطانيا","british","england"]],
["فرنسا",["فرنسي","فرنسا","french","france"]],
["ألمانيا",["الماني","المانيا","german","germany"]],
["روسيا",["روسي","روسيا","russian","russia"]],
["إيطاليا",["ايطالي","ايطاليا","italian","italy"]],
["اليابان",["ياباني","اليابان","japanese","japan"]],
["الصين",["صيني","الصين","chinese","china"]],
["كوريا الجنوبية",["كوري","كوريا","korean","korea"]],
["إندونيسيا",["اندونيسي","اندونيسيا"]],
["ماليزيا",["ماليزي","ماليزيا"]],
["العراق",["عراقي","العراق"]],
["البرازيل",["برازيلي","البرازيل"]],
["كندا",["كندي","كندا"]],
["هولندا",["هولندي","هولندا"]]
];
function parseCriteria(q){
var c={genres:[],country:null,year:null,yearMin:null,yearMax:null,arOnly:false,ytOnly:false,short:false,feature:false,best:false,recent:false,classic:false,long:false};
GENRE_WORDS.forEach(function(g){if(has(q,g[1])&&c.genres.indexOf(g[0])<0)c.genres.push(g[0]);});
COUNTRY_WORDS.forEach(function(x){if(!c.country&&has(q,x[1]))c.country=x[0];});
var ym=q.match(/\b(19\d\d|20[0-2]\d)\b/);
if(ym)c.year=parseInt(ym[1],10);
var decades=[["الخمسينات",1950],["خمسينات",1950],["الستينات",1960],["ستينات",1960],["السبعينات",1970],["سبعينات",1970],["التمانينات",1980],["الثمانينات",1980],["التسعينات",1990],["تسعينات",1990],["الالفينات",2000],["العشرينات",2020]];
decades.forEach(function(d){if(has(q,[d[0]])){c.yearMin=d[1];c.yearMax=d[1]+9;}});
if(has(q,["حديث","جديد","احدث","جديده","recent","new","اخر افلام","لسه نازل"])){c.recent=true;c.yearMin=Math.max(c.yearMin||0,2024);}
if(has(q,["قديم","كلاسيك","كلاسيكي","ابيض واسود","زمان","classic","old"])){c.classic=true;c.yearMax=c.yearMax||1969;}
if(has(q,["قصير","قصيره","سريع","مفيش وقت","short","خفيف","قبل النوم"]))c.short=true;
if(has(q,["طويل","ساعتين","ملحمه","ملحمي","كامل طويل"]))c.long=true;
if(has(q,["مترجم","ترجمه عربي","ترجمه عربيه","subtitled","arabic subtitles","مدبلج"]))c.arOnly=true;
if(has(q,["بالعربي","عربي الحوار","حوار عربي","بيتكلم عربي"]))c.arOnly=true;
if(has(q,["يوتيوب","youtube"]))c.ytOnly=true;
if(has(q,["احسن","افضل","اقوي","اعلي تقييم","best","top","مشهور","مشهوره","معروف"]))c.best=true;
if(has(q,["زهقان","ملل","زهق","مبسوط","سهره","سهرة","اضحك","ضحك","فرفشه","مكتئب","حزين","متضايق"])) { if(!c.genres.length)c.genres.push("كوميديا"); }
if(has(q,["اعيّط","اعيط","ابكي","عياط","مؤثر","يوجع القلب"])) { if(!c.genres.length)c.genres.push("دراما"); }
if(has(q,["خايف","مرعوب","تشويق","اثاره","إثارة","شد اعصاب"])) { if(!c.genres.length)c.genres.push("إثارة"); }
if(has(q,["مع العيله","مع العائله","للاطفال","للأطفال","عائلي","اطفال","أطفال","kids","family"])) { if(c.genres.indexOf("عائلي")<0)c.genres.push("عائلي"); c.family=true; }
if(has(q,["بدون اعلانات","من غير اعلانات","بلاش اعلانات","no ads","without ads"])) c.noAds=true;
if(has(q,["اقل من ساعه ونص","أقل من ساعة ونص","ساعه ونص بالكتير","مش طويل","خفيف وسريع"])) c.maxMins=95;
if(has(q,["اقل من ساعتين","أقل من ساعتين"])) c.maxMins=120;
if(has(q,["اكتر من ساعتين","أكتر من ساعتين","طويل اوي"])) c.minMins=120;
var yr2=q.match(/(?:بعد|من بعد)\s*(19\d\d|20[0-2]\d)/); if(yr2)c.yearMin=parseInt(yr2[1],10)+1;
var yr3=q.match(/(?:قبل|لحد)\s*(19\d\d|20[0-2]\d)/); if(yr3)c.yearMax=parseInt(yr3[1],10)-1;
var yr4=q.match(/بين\s*(19\d\d|20[0-2]\d)\s*و\s*(19\d\d|20[0-2]\d)/); if(yr4){c.yearMin=parseInt(yr4[1],10);c.yearMax=parseInt(yr4[2],10);c.year=null;}
c.excludeGenres=[]; c.excludeCountry=null;
GENRE_WORDS.forEach(function(g){ g[1].forEach(function(w){ var nw=norm(w); ["مش عايز ","مش عاوز ","من غير ","بلاش ","مش ","لا "].forEach(function(pre){ if(q.indexOf(pre+nw)>=0&&c.excludeGenres.indexOf(g[0])<0)c.excludeGenres.push(g[0]); }); }); });
c.excludeGenres.forEach(function(g){ var ix=c.genres.indexOf(g); if(ix>=0)c.genres.splice(ix,1); });
return c;
}
function hasCriteria(c){return c.genres.length||c.country||c.year||c.yearMin||c.yearMax||c.arOnly||c.ytOnly||c.short||c.long||c.best||c.recent||c.classic;}
function lenMins(m){
var t=m.lenEn||"";var h=t.match(/(\d+)h/),mm=t.match(/(\d+)m/);
return (h?parseInt(h[1],10)*60:0)+(mm?parseInt(mm[1],10):0);
}
function isYtM(m){var w=(typeof WATCH!=="undefined")?WATCH[m.id]:null;return !!(w&&w.yt);}
function arOk(m){return !!((typeof AR_SUBS!=="undefined"&&AR_SUBS[m.id])||(typeof AR_DIALOGUE!=="undefined"&&AR_DIALOGUE[m.id]));}
function scoreFilm(m,c,qtoks){
var s=0;
if(c.country){if(m.country!==c.country)return -1;s+=30;}
if(c.year){if(m.year!==c.year)return -1;s+=30;}
if(c.yearMin&&m.year<c.yearMin)return -1;
if(c.yearMax&&m.year>c.yearMax)return -1;
if(c.arOnly&&!arOk(m))return -1;
if(c.ytOnly&&!isYtM(m))return -1;
if(c.noAds&&isYtM(m))return -1;
if(c.family&&(m.genres.indexOf("رعب")>=0||m.genres.indexOf("جريمة")>=0))return -1;
if(c.excludeGenres&&c.excludeGenres.some(function(g){return m.genres.indexOf(g)>=0;}))return -1;
if(c.maxMins&&lenMins(m)>c.maxMins)return -1;
if(c.minMins&&lenMins(m)<c.minMins)return -1;
if(c.short&&!(m.short||lenMins(m)<=35))return -1;
if(c.long&&lenMins(m)<110)return -1;
c.genres.forEach(function(g){if(m.genres.indexOf(g)>=0)s+=26+(m.genres[0]===g?8:0);});
if(c.genres.length&&s<26)return -1;
if(c.genres.indexOf("عائلي")>=0&&m.genres.indexOf("رعب")>=0)return -1;
if(!c.short&&m.short)s-=7;
if(c.recent)s+=Math.max(0,(m.year-2023))*7;
if(c.classic)s+=Math.max(0,(1970-m.year))/4;
if(c.best)s+=(m.rating||0)*9+(m.trend?Math.max(0,120-m.trend)/6:0);
if(m.country==="مصر")s+=4;
if(isYtM(m))s+=3;
if(arOk(m))s+=3;
if(!m.short)s+=2;
s+=Math.min(8,Math.max(0,(m.year-1950))/12);
if(qtoks&&qtoks.length){
var hay=norm(m.ar+" "+m.en+" "+(m.ov||"")+" "+(m.ovEn||"")+" "+m.genres.join(" ")+" "+(m.country||""));
qtoks.forEach(function(w){if(hay.indexOf(w)>=0)s+=6;});
}
return s;
}
function pickFilms(c,qtoks,excludeShown,limit){
var scored=[];
DATA.forEach(function(m){
if(excludeShown&&ctx.shown[m.id])return;
var s=scoreFilm(m,c,qtoks);
if(s>=0)scored.push({m:m,s:s});
});
scored.sort(function(a,b){return b.s-a.s||b.m.year-a.m.year||(a.m.trend||999)-(b.m.trend||999);});
return scored.slice(0,limit||3).map(function(x){return x.m;});
}
function titleSearch(q){
var toks=tokens(q).filter(function(w){return w.length>=3;}).filter(function(w){
return !GENRE_WORDS.some(function(g){return has(w,g[1]);})&&!COUNTRY_WORDS.some(function(x){return has(w,x[1]);})&&!/^\d{4}$/.test(w);
});
if(!toks.length)return null;
var phrase=toks.join(" ");
var best=null,bestScore=0;
DATA.forEach(function(m){
var ar=norm(m.ar),en=norm(m.en),s=0;
if(ar===phrase||en===phrase)s+=200;
else if(ar.indexOf(phrase)>=0||en.indexOf(phrase)>=0)s+=120;
toks.forEach(function(w){
if(ar.split(" ").indexOf(w)>=0)s+=34;
else if(ar.indexOf(w)>=0)s+=20;
if(en.split(" ").indexOf(w)>=0)s+=30;
else if(en.indexOf(w)>=0)s+=16;
});
if(toks.length>1&&s>0)s+=toks.length*4;
if(s>bestScore){bestScore=s;best=m;}
});
if(best&&bestScore>=34)return {film:best,score:bestScore,toks:toks};
return {film:null,score:bestScore,toks:toks,near:best};
}
function similarTo(m,limit){
return DATA.filter(function(x){return x.id!==m.id&&x.genres.some(function(g){return m.genres.indexOf(g)>=0;});})
.sort(function(a,b){
var sa=(a.country===m.country?3:0)+(isYtM(a)===isYtM(m)?1:0)+Math.min(4,Math.abs(a.year-m.year)<15?3:0);
var sb=(b.country===m.country?3:0)+(isYtM(b)===isYtM(m)?1:0)+Math.min(4,Math.abs(b.year-m.year)<15?3:0);
return sb-sa||b.year-a.year;
}).slice(0,limit||3);
}
/* ---------- كروت الأفلام ---------- */
function filmCards(list){
return list.map(function(m){
var w=(typeof WATCH!=="undefined")?WATCH[m.id]:null;
var badge=isYtM(m)?loc("yt","▶ عبر يوتيوب — قد تظهر إعلانات"):(arOk(m)?loc("ar","💬 بالعربية / مترجم عربي"):loc("free","🆓 مجاني • بدون إعلانات"));
var foreign=!!(ctx.lang&&ctx.lang!=="ar");
var ov=foreign?(m.ovEn||m.ov||""):(m.ov||""); if(ov.length>118)ov=ov.slice(0,118).trim()+"…";
var genres=foreign&&typeof GENRE_EN!=="undefined"?m.genres.map(function(g){return GENRE_EN[g]||g;}):m.genres;
return '<div class="mano-ai-film"><img data-pid="'+m.id+'" alt="" decoding="async">'
+'<span class="fi"><b>'+esc2(foreign?m.en:m.ar)+'</b>'
+'<small>'+m.year+' • '+esc2(foreign?(m.lenEn||m.len):m.len)+' • '+esc2(genres.join(foreign?", ":"، "))+' • '+((typeof COUNTRY_FLAG!=="undefined"&&COUNTRY_FLAG[m.country])||"🌍")+' '+esc2(foreign&&typeof COUNTRY_EN!=="undefined"?(COUNTRY_EN[m.country]||m.country||""):(m.country||""))+'<br>'+badge+'</small>'
+'<span class="ov">'+esc2(ov)+'</span>'
+'<span class="ov" style="color:#f5c518">'+esc2(loc("why","ليه اخترته لك: "))+(foreign?esc2(genres.join(", "))+" • "+m.year+" • "+esc2((typeof COUNTRY_EN!=="undefined"&&COUNTRY_EN[m.country])||m.country||""):esc2(m.genres.join(" و"))+" • "+m.year+" • "+esc2(m.country||"")+(isYtM(m)?" • عبر يوتيوب الرسمي":" • بدون إعلانات"))+'</span>'
+'<span class="fbtns"><button type="button" class="mano-ai-play" data-ai-play="'+m.id+'">'+loc("watch","▶ شاهد")+'</button>'
+'<button type="button" class="mano-ai-det" data-ai-det="'+m.id+'">'+loc("det","التفاصيل")+'</button></span></span></div>';
}).join("");
}
function actBtn(action,label){return '<button type="button" class="mano-ai-act" data-ai-act="'+action+'">'+label+'</button>';}
function remember(list,criteria){
if(criteria)ctx.lastCriteria=criteria;
ctx.list=list.slice();
list.forEach(function(m){ctx.shown[m.id]=1;});
if(criteria)ctx.criteria=criteria;
if(list.length)ctx.film=list[0];
}
function describeCriteria(c){
var parts=[];
if(c.country)parts.push(c.country==="مصر"?"مصرية":("من "+c.country));
if(c.genres.length)parts.push(c.genres.join(" و"));
if(c.year)parts.push("من "+c.year);
else if(c.recent)parts.push("حديثة");
else if(c.classic)parts.push("كلاسيكية");
if(c.arOnly)parts.push("بالعربية أو مترجمة عربي");
if(c.ytOnly)parts.push("عبر يوتيوب الرسمي");
if(c.short)parts.push("قصيرة");
if(c.long)parts.push("طويلة");
return parts.join(" ");
}
function recommend(c,q,excludeShown,intro){
var list=pickFilms(c,tokens(q),excludeShown,3);
if(!list.length&&excludeShown){ctx.shown={};list=pickFilms(c,tokens(q),false,3);
if(list.length)return {t:loc("more","خلصت الترشيحات اللي عندي بالمواصفات دي، فهنبدأ من الأول بأحسن اختيارات:"),a:filmCards(list),list:list,criteria:c,chips:"films"};}
if(!list.length){
var relaxed={genres:c.genres.slice(0,1),country:c.country,year:null,yearMin:null,yearMax:null,arOnly:false,ytOnly:false,short:false,long:false,best:true,recent:false,classic:false};
list=pickFilms(relaxed,[],false,3);
if(list.length)return {t:loc("near","بالمواصفات دي بالظبط مفيش عندي دلوقتي، بس دي أقرب حاجات حلوة ليها في المكتبة:"),a:filmCards(list),list:list,criteria:relaxed,chips:"films"};
list=pickFilms({genres:[],country:"مصر",best:true},[],false,3);
return {t:"خليني أرشح لك من المشهور المصري عندنا:",a:filmCards(list),list:list,criteria:c,chips:"films"};
}
var label=describeCriteria(c);
var defIntro=(ctx.lang&&ctx.lang!=="ar")?loc("rec",""):("تمام! دي ترشيحات "+(label?label+" ":"")+"من مكتبة MANO، دوس «شاهد» والفيلم يشتغل على طول:");
return {t:intro||defIntro,a:filmCards(list),list:list,criteria:c,chips:"films"};
}
/* ---------- الرد ---------- */
var TYPO={"كوميدى":"كوميديا","كومدي":"كوميديا","اكشنن":"اكشن","رعبب":"رعب","مصرى":"مصري","هندى":"هندي","تركى":"تركي","مترجمم":"مترجم","مدبلجه":"مدبلج","رومانسى":"رومانسي","درامى":"دراما","عائلى":"عائلي","حديثه":"حديث","جديده":"جديد","مشهوره":"مشهور","افلامم":"افلام","فيلمم":"فيلم","عاوزز":"عايز","عايزز":"عايز"};
function fixTypos(q){ return q.split(" ").map(function(w){ return TYPO[w]||w; }).join(" "); }
function reply(raw){
ctx.lang=detectLang(raw);
var q=fixTypos(translateQuery(norm(raw)));
if(has(q,["زي اخر مره","نفس طلب المره اللي فاتت","اخر طلب","اللي طلبته قبل كده","كرر الطلب"])&&ctx.lastCriteria){
return recommend(ctx.lastCriteria,q,true,loc("more","حاضر، زي آخر مرة بالظبط، دي اختيارات جديدة بنفس المواصفات:"));
}
if(has(q,["اطلب فيلم","طلب فيلم","عايز اطلب","نزلوا فيلم","ضيفوا فيلم"])){
return {t:"تمام، اكتب لي اسم الفيلم اللي عايزه وأنا أجمع طلبك، أو ابعته لصاحب الموقع من نموذج التواصل تحت وهيراجع إمكانية إضافته قانونياً مجاناً. ولو تحب أرشح لك بديل قريب منه دلوقتي قولي نوعه أو بلده.",a:actBtn("contact","✉️ ابعت طلبك للمنشئ"),chips:"main"};
}
if(!q)return {t:"اكتب لي طلبك، مثلاً: عايز فيلم مصري كوميدي، أو اسم فيلم معين، أو مشكلة واجهتك في الموقع.",chips:"main"};
/* متابعة السياق */
if(has(q,["غيرهم","غيره","تاني","كمان","بدلهم","مش عاجبني","مش عاجباني","حاجه تانيه","اختيارات تانيه","وريني غير"])&&ctx.criteria){
return recommend(ctx.criteria,q,true,loc("more","حاضر، دي اختيارات تانية غير اللي فاتت:"));
}
var ord=null;
if(has(q,["الاول","أول واحد","رقم واحد"]))ord=0;
else if(has(q,["التاني","الثاني","رقم اتنين"]))ord=1;
else if(has(q,["التالت","الثالث","رقم تلاته"]))ord=2;
if(ord!==null&&ctx.list[ord]){
if(has(q,["تفاصيل","قصه","قصته","عن ايه"]))return {t:"دي تفاصيل «"+ctx.list[ord].ar+"»:",a:filmCards([ctx.list[ord]]),list:[ctx.list[ord]],chips:"films",openDet:ctx.list[ord].id};
return {t:"تمام، بشغّل لك «"+ctx.list[ord].ar+"» دلوقتي 🎬",play:ctx.list[ord].id};
}
if(has(q,["شغله","شغلها","شغل ده","شغل الفيلم","افتحه","يلا بينا","موافق","تمام شغل"])&&(ctx.film||ctx.list[0])){
var pf=ctx.film||ctx.list[0];
return {t:"تمام، بشغّل لك «"+pf.ar+"» دلوقتي 🎬"+(isYtM(pf)?"\nخلي بالك: ده عبر يوتيوب الرسمي، فممكن تظهر إعلانات يوتيوب.":""),play:pf.id};
}
if(has(q,["زيه","مشابه","شبهه","نفس النوع","على نفس المزاج"])&&ctx.film){
var sim=similarTo(ctx.film,3);
return {t:"لو عجبك «"+ctx.film.ar+"» فدول أقرب حاجة لمزاجه:",a:filmCards(sim),list:sim,chips:"films"};
}
if(has(q,["قصته ايه","عن ايه الفيلم","تفاصيله","بيحكي عن ايه"])&&ctx.film){
return {t:"«"+ctx.film.ar+"» ("+ctx.film.year+") — "+(ctx.film.ov||""),a:filmCards([ctx.film]),list:[ctx.film],chips:"films"};
}
/* مشاكل وخدمات الموقع */
if(has(q,["مش بيشتغل","لا يعمل","مش شغال","واقف","بيعلق","بيقطع","تحميل","لودينج","loading","خطا","شاشه سودا","صوت بس","مفيش صوت","الصوت"])){
return {t:"خلينا نحلها خطوة خطوة:\n١) استنى ١٥ ثانية — المشغّل بيحوّل لوحده لجودة أخف لو النت ضعيف.\n٢) دوس زر «جودة خفيفة للنت الضعيف» تحت المشغّل.\n٣) اقفل المشغّل وافتح الفيلم تاني، واتأكد إن صوت الجهاز مش مكتوم.\n٤) جرّب فيلم تاني: لو اشتغل يبقى المشكلة في الفيلم ده، ابعت اسمه للمنشئ من نموذج التواصل وأنا أرشح لك بديل دلوقتي لو تحب.",a:actBtn("contact","✉️ ابعت للمنشئ"),chips:"main"};
}
if(has(q,["جوده","quality","hd","وضوح","الصوره وحشه","مبكسل"])){
return {t:"دوس زر «الجودة» تحت المشغّل واختار: في أفلام يوتيوب تقدر تطلب تلقائي أو 1080 أو 720 أو 480 أو 360، ويوتيوب ممكن يغيّرها حسب سرعة النت. وفي الأفلام العادية هتلاقي الجودات المتاحة فعلاً للفيلم — خفيفة للنت الضعيف أو عالية — والتبديل بيحافظ على وقت المشاهدة والترجمة العربية.",chips:"main"};
}
if(has(q,["ملء الشاشه","fullscreen","شاشه كامله","تكبير الشاشه"])){
return {t:"دوس زر «ملء الشاشة» فوق المشغّل، وعلى التليفون لفّ الجهاز بالعرض عشان الصورة تكبر. للخروج دوس نفس الزر أو اسحب من طرف الشاشة. في أفلام يوتيوب زر ملء الشاشة موجود كمان جوه مشغّل يوتيوب.",chips:"main"};
}
if(has(q,["ترجمه","الترجمه","subtitles","cc","كلام مكتوب"])&&!has(q,["عايز فيلم","رشح"])){
return {t:"الأفلام اللي عليها «مترجم عربي» ترجمتها العربية بتشتغل لوحدها في المشغّل، واللي عليها «بالعربية» حوارها عربي أصلاً زي الأفلام المصرية. تقدر تفلتر المكتبة بزر «مترجم عربي بس»، أو قولي نوع الفيلم وأرشح لك مترجم على طول.",a:actBtn("arfilter","💬 أفلام مترجمة عربي"),chips:"films"};
}
if(has(q,["تنزيل التطبيق","نزل التطبيق","تثبيت","ثبت","install","download","apk","ايفون","اندرويد","كمبيوتر","سفاري","iphone"])){
return {t:"في القائمة وتحت خالص هتلاقي أزرار التنزيل جنب بعض: «نزّل أندرويد» بينزّل التطبيق على طول، و«نزّل آيفون» بيشرح لك تضيفه للشاشة الرئيسية من سفاري، و«نزّل كمبيوتر» بيثبّته كتطبيق من كروم أو إيدج. بعد التثبيت أي أفلام جديدة بتظهر في التطبيق لوحدها من غير ما تنزّل نسخة جديدة.",a:actBtn("install","📲 ثبّت التطبيق"),chips:"main"};
}
if(has(q,["مشاركه","شارك","share","ابعت لصاحبي","لينك الموقع","رابط الموقع"])){
return {t:"دوس زر «شارك التطبيق» تحت خالص في الموقع، وهيفتح لك خيارات المشاركة على جهازك عشان تبعت MANO CINEMA لأي حد.",a:actBtn("share","📤 شارك الموقع"),chips:"main"};
}
if(has(q,["لغه","انجليزي","english","بدل اللغه"])){
return {t:"الموقع عربي افتراضياً، وتقدر تبدّل للإنجليزية من زر EN فوق، وترجع للعربية من نفس الزر. أنا هنا بكلمك بالعربي المصري على طول.",a:actBtn("lang","🌐 بدّل اللغة"),chips:"main"};
}
if(has(q,["ليلي","نهاري","الوضع المظلم","dark","light","الوان الموقع"])){
return {t:"بدّل بين الوضع الليلي والنهاري من أيقونة الشمس/القمر فوق في الموقع.",a:actBtn("theme","🌙 بدّل الوضع"),chips:"main"};
}
if(has(q,["تواصل","المنشئ","صاحب الموقع","ابعت رساله","شكوى","اقتراح","contact","اكلم مين"])){
return {t:"تقدر تبعت رسالة لصاحب الموقع من نموذج «ابعت رسالة» في قسم «منشئ الموقع» تحت خالص، وهتوصله على طول. ولو المشكلة في فيلم معين اكتب اسمه في الرسالة.",a:actBtn("contact","✉️ ابعت رسالة للمنشئ"),chips:"main"};
}
if(has(q,["اعلانات","مجاني","فلوس","اشتراك","مدفوع","سعر","ببلاش"])){
var ytCount=DATA.filter(isYtM).length;
return {t:"أغلب أفلام MANO CINEMA مجانية قانونياً وبدون أي إعلانات وبدون اشتراك أو حساب، وبتشتغل هنا بدوسة واحدة.\nالاستثناء الوحيد المعلّم بوضوح: أفلام مشهورة مصرية وهندية وتركية وغيرها بتشتغل عبر قنوات يوتيوب الرسمية لأصحاب الحقوق، ويوتيوب ممكن يعرض إعلاناته في الأفلام دي بس. كل فيلم منهم مكتوب عليه «عبر يوتيوب — قد تظهر إعلانات».",chips:"films"};
}
if(has(q,["كام فيلم","عدد الافلام","في كام","المكتبه فيها","احصائيات"])){
return {t:"مكتبة MANO فيها أفلام مصرية وهندية وتركية وعالمية، حديثة وكلاسيكية، وكثير منها بالعربية أو مترجم عربي، ولسه بنضيف أفلام جديدة على طول. تحب أرشح لك من أي قسم؟",chips:"main"};
}
if(has(q,["تقدر تعمل ايه","تساعدني في ايه","بتعمل ايه","ازاي استخدمك","مساعده","help","امكانياتك"])){
return {t:"أقدر أساعدك في حاجات كتير:\n🎬 أرشح لك فيلم بالنوع أو البلد أو السنة أو مزاجك — جرّب: «عايز فيلم مصري كوميدي» أو «رعب مترجم عربي» أو «حاجة تضحكني».\n🔎 أدوّر لك على فيلم باسمه العربي أو الإنجليزي أو باسم ممثل.\n🇪🇬 أجيب لك الأفلام المصرية المشهورة اللي عندنا.\n🔁 تقولي «غيرهم» أجيب اختيارات تانية، و«شغّله» أشغّل أول ترشيح.\n🛠️ وأحل مشاكل التشغيل والجودة وملء الشاشة والتثبيت.",chips:"main"};
}
if(has(q,["سلام","اهلا","هاي","hello","صباح الخير","مساء الخير","ازيك","عامل ايه"])){
return {t:loc("hello","أهلاً بيك في MANO CINEMA 🎬 أنا مساعد، جاهز أرشح لك فيلم على مزاجك أو أحل أي مشكلة في الموقع. تحب نتفرج على إيه النهارده؟"),chips:"main"};
}
if(has(q,["شكرا","تسلم","تمام كده","thanks","thank you","ممتاز","برافو"])){
return {t:loc("thanks","العفو، ده واجبي 🎬 استمتع بالمشاهدة، ولو احتجت ترشيح تاني أو واجهتك أي مشكلة أنا موجود هنا على الجنب."),chips:"main"};
}
if(has(q,["مين انت","انت مين","اسمك ايه","who are you"])){
return {t:loc("who","أنا مساعد موقع MANO CINEMA. شغلتي أرشح لك أفلام حقيقية من مكتبتنا وأساعدك في أي مشكلة في الموقع. قولي مزاجك إيه وأنا أظبطك بفيلم."),chips:"main"};
}
/* طلبات الأفلام */
var c=parseCriteria(q);
if(has(q,["فاجئني","اي حاجه","اختار انت","على ذوقك","مش عارف اتفرج","random","surprise"])){
var pool=DATA.filter(function(m){return !m.short&&!ctx.shown[m.id];});
var picks=[];
for(var i=0;i<3&&pool.length;i++){var j=Math.floor(Math.random()*pool.length);picks.push(pool.splice(j,1)[0]);}
return {t:"تمام، سبتها عليّا 🎲 دي ٣ اختيارات مختلفة من المكتبة، اختار اللي يشدك:",a:filmCards(picks),list:picks,criteria:{genres:[]},chips:"films"};
}
var ts=titleSearch(q);
var wantsTitle=has(q,["فيلم اسمه","اسمه","بتاع","بطوله","بطولة","تمثيل","اخراج","إخراج"])||(ts&&ts.score>=60);
if(ts&&ts.film&&(wantsTitle||!hasCriteria(c))){
var f=ts.film;
return {t:"لقيته عندنا 🎬 «"+f.ar+"» ("+f.year+") — "+(f.ov||"")+(isYtM(f)?"\nده بيشتغل عبر يوتيوب الرسمي، فممكن تظهر إعلانات يوتيوب.":""),a:filmCards([f]),list:[f],criteria:c,chips:"films"};
}
if(hasCriteria(c)){
/* مصري حديث مشهور: أحدث مصري عندنا عبر يوتيوب الرسمي */
if(c.country==="مصر"&&(c.recent||c.best)){
var egc={genres:c.genres,country:"مصر",best:true,ytOnly:false,arOnly:false};
var egl=pickFilms(egc,[],false,3);
return {t:(ctx.lang&&ctx.lang!=="ar")?loc("rec",""):("دي أشهر الأفلام المصرية عندنا، وبتشتغل كاملة عبر قنوات يوتيوب الرسمية لأصحاب الحقوق (روتانا والسبكي وأوسكار)، فممكن تظهر إعلانات يوتيوب فيها بس. الأفلام المصرية الأحدث من كده لسه مش متاحة رسمياً مجاناً على يوتيوب، وهنضيفها أول ما تتوفر:"),a:filmCards(egl),list:egl,criteria:egc,chips:"films"};
}
return recommend(c,q,false);
}
if(has(q,["بطوله","بطولة","تمثيل","اخراج","إخراج","الممثل","النجم"])&&ts&&ts.toks.length){
var nameToks=ts.toks;
var byActor=DATA.filter(function(m){
var hay=norm((m.ov||"")+" "+(m.ovEn||""));
return nameToks.every(function(w){return hay.indexOf(w)>=0;});
}).sort(function(a,b){return b.year-a.year;}).slice(0,3);
if(byActor.length)return {t:"لقيت لك أفلام "+nameToks.join(" ")+" اللي عندنا في المكتبة:",a:filmCards(byActor),list:byActor,criteria:c,chips:"films"};
}
if(ts&&ts.toks.length){
/* اسم مش موجود: رد مفيد دايماً ببدائل قريبة */
var KNOWN=[["ولاد رزق","أكشن"],["الحريفه","كوميديا"],["الهوى سلطان","رومانسي"],["سيكو سيكو","كوميديا"],["الدشاش","كوميديا"],["ريستارت","كوميديا"],["رحله 404","دراما"],["المشروع اكس","أكشن"],["عصابه الماكس","أكشن"],["اللعب مع العيال","كوميديا"],["breaking bad","جريمة"],["titanic","رومانسي"],["avengers","أكشن"],["playful kiss","رومانسي"]];
var hint=null;
KNOWN.forEach(function(k){if(q.indexOf(norm(k[0]))>=0)hint=k[1];});
var nearCriteria=hint?{genres:[hint],country:/[\u0600-\u06FF]/.test(q)?"مصر":null,best:true}:{genres:[],country:/[\u0600-\u06FF]/.test(q)?"مصر":null,best:true};
var nearList=pickFilms(nearCriteria,[],false,3);
if(!nearList.length)nearList=pickFilms({genres:[],best:true},ts.toks,false,3);
var searched=ts.toks.join(" ");
var nfText=(ctx.lang&&ctx.lang!=="ar")?loc("notfound",""):("دوّرت على «"+searched+"» في مكتبة MANO، والفيلم ده مش موجود عندنا دلوقتي — إحنا بنضيف بس الأفلام المتاحة قانونياً مجاناً، ولسه بنزوّد المكتبة على طول.\nبس دي أقرب اختيارات حلوة ممكن تعجبك، ولو تقولي نوعه أو بلده أرشح لك بديل أدق:");
return {t:nfText,a:filmCards(nearList),list:nearList,criteria:{genres:[],best:true},chips:"films"};
}
if(has(q,["فيلم","رشح","اقترح","اتفرج","اشوف","movie","سهره","الليله"])){
return recommend({genres:[],best:true},q,false,"على مزاجك إيه النهارده؟ دي ٣ اختيارات من أحسن ما عندنا عشان مشهورة وتقييمها عالي، وقولي: تحب تضحك ولا تخاف ولا دراما؟ ومن بلد معينة؟ وأنا أظبط الترشيح على طول:");
}
/* أي كلام تاني: بحث حر في المكتبة + ترشيح */
var freeList=pickFilms({genres:[],best:true},tokens(q),false,3);
return {t:loc("fallback","تمام، فهمت عليك. دي اختيارات من مكتبة MANO ممكن تناسبك، ولو عايز أدق قولي النوع أو البلد أو اسم ممثل بتحبه:"),a:filmCards(freeList),list:freeList,criteria:{genres:[],best:true},chips:"films"};
}
/* ---------- واجهة المحادثة ---------- */
var CHIP_SETS={
main:["🇪🇬 مصري مشهور","😂 عايز أضحك","😱 فيلم رعب","👨‍👩‍👧 فيلم عائلي","🆕 أحدث الأفلام","💬 مترجم عربي","🚫 بدون إعلانات","🎲 فاجئني"],
films:["🔁 غيرهم","▶️ شغّل الأول","🇮🇳 هندي مدبلج","🇹🇷 تركي مترجم","🆕 الأحدث","🎲 فاجئني"]
};
var CHIPS_L10N={
en:["🇪🇬 Famous Egyptian","😂 Comedy","😱 Horror","🇮🇳 Indian","🇹🇷 Turkish","🆕 Newest"],
fr:["🇪🇬 Égyptien célèbre","😂 Comédie","😱 Horreur","🇮🇳 Indien","🇹🇷 Turc","🆕 Nouveau"],
es:["🇪🇬 Egipcio famoso","😂 Comedia","😱 Terror","🇮🇳 Indio","🇹🇷 Turco","🆕 Nuevo"],
de:["🇪🇬 Ägyptisch berühmt","😂 Komödie","😱 Horror","🇮🇳 Indisch","🇹🇷 Türkisch","🆕 Neu"],
tr:["🇪🇬 Ünlü Mısır","😂 Komedi","😱 Korku","🇮🇳 Hint","🇹🇷 Türk","🆕 Yeni"],
it:["🇪🇬 Egiziano famoso","😂 Commedia","😱 Horror","🇮🇳 Indiano","🇹🇷 Turco","🆕 Nuovo"],
pt:["🇪🇬 Egípcio famoso","😂 Comédia","😱 Terror","🇮🇳 Indiano","🇹🇷 Turco","🆕 Novo"],
id:["🇪🇬 Mesir terkenal","😂 Komedi","😱 Horor","🇮🇳 India","🇹🇷 Turki","🆕 Baru"],
ru:["🇪🇬 Известный египетский","😂 Комедия","😱 Ужасы","🇮🇳 Индийский","🇹🇷 Турецкий","🆕 Новый"],
hi:["🇪🇬 प्रसिद्ध मिस्र","😂 कॉमेडी","😱 डरावनी","🇮🇳 भारतीय","🇹🇷 तुर्की","🆕 नया"]
};
function renderChips(kind){
chipsBox.innerHTML="";
var set=(ctx.lang&&CHIPS_L10N[ctx.lang])?CHIPS_L10N[ctx.lang]:(CHIP_SETS[kind]||CHIP_SETS.main);
set.forEach(function(c){
var b=document.createElement("button"); b.type="button"; b.className="mano-ai-chip"; b.textContent=c;
b.addEventListener("click",function(){ask(c.replace(/^[^\u00c0-\uffff]+/,""));});
chipsBox.appendChild(b);
});
}
renderChips("main");
function ask(text){
if(!text.trim())return;
addMsg(text,"me");
var typing=addMsg("","bot",'<span class="typing" aria-label="مساعد بيكتب"><i></i><i></i><i></i></span>');
setTimeout(function(){
typing.remove();
var r=reply(text);
if(r.list)remember(r.list,r.criteria);
addMsg(r.t,"bot",r.a||"");
renderChips(r.chips||"main");
if(r.play){setTimeout(function(){closePanel();playFree(r.play);},650);}
if(r.openDet){setTimeout(function(){closePanel();openModal(r.openDet);},650);}
},520);
}
form.addEventListener("submit",function(e){e.preventDefault();var v=input.value;input.value="";ask(v);});
msgs.addEventListener("click",function(e){
var play=e.target.closest("[data-ai-play]"), det=e.target.closest("[data-ai-det]"), act=e.target.closest("[data-ai-act]");
if(play){closePanel();playFree(play.getAttribute("data-ai-play"));return;}
if(det){closePanel();openModal(det.getAttribute("data-ai-det"));return;}
if(!act)return;
var a=act.getAttribute("data-ai-act"); closePanel();
if(a==="install"){var el=document.querySelector("[data-install-app]");if(el)el.click();}
else if(a==="share"){var el2=document.querySelector("[data-share-app]");if(el2)el2.click();}
else if(a==="lang"){document.getElementById("langToggle").click();}
else if(a==="theme"){document.getElementById("themeToggle").click();}
else if(a==="arfilter"){
var b=document.getElementById("arSubsToggle");
document.getElementById("library").scrollIntoView({behavior:"smooth"});
if(b&&b.getAttribute("aria-pressed")!=="true")setTimeout(function(){b.click();},450);
}
else if(a==="contact"){document.getElementById("creator").scrollIntoView({behavior:"smooth"});
setTimeout(function(){var n=document.getElementById("contactName");if(n)n.focus();},550);}
});
function placePanel(){
var r=btn.getBoundingClientRect(), pw=panel.offsetWidth||402, ph=panel.offsetHeight||612;
var x=Math.min(Math.max(10,r.left+r.width-pw),window.innerWidth-pw-10);
var y=r.top-ph-12; if(y<10)y=Math.min(r.bottom+12,window.innerHeight-ph-10);
panel.style.left=x+"px"; panel.style.top=Math.max(10,y)+"px";
}
function openPanel(){
panel.classList.add("open"); placePanel();
if(!greeted){greeted=true;
addMsg("أهلاً بيك في MANO CINEMA 🎬\nأنا مساعد. قولي مزاجك أو نوع الفيلم اللي عايزه — مصري، كوميدي، رعب، مترجم عربي — وأرشح لك من المكتبة على طول. ولو واجهتك مشكلة في الموقع اكتبهالي وأحلها معاك.","bot");}
setTimeout(function(){input.focus();},80);
}
function closePanel(){panel.classList.remove("open");}
document.getElementById("manoAiClose").addEventListener("click",closePanel);
/* السحب والدوسة في الصفحة نفسها عشان العلامة تشتغل قبل ما الملف ده يوصل */
window.__manoAiToggle=function(){panel.classList.contains("open")?closePanel():openPanel();};
window.__manoAiPlace=function(){if(panel.classList.contains("open"))placePanel();};
window.addEventListener("resize",function(){if(panel.classList.contains("open"))placePanel();});
/* اختفاء العلامة أثناء المشاهدة */
function syncWatching(){
var watching=document.getElementById("playerBack").classList.contains("open")||!!document.fullscreenElement;
document.body.classList.toggle("mano-watching",watching);
if(watching)closePanel();
}
new MutationObserver(syncWatching).observe(document.getElementById("playerBack"),{attributes:true,attributeFilter:["class"]});
document.addEventListener("fullscreenchange",syncWatching);
syncWatching();
})();
