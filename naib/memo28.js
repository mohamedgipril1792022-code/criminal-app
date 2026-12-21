/* ٣٫٢٨: كل مذكرة بتتعمل بتتحفظ كاملة فى البرنامج (الخانات + الدفوع وترتيبها + التكييف والتطبيق والسند المعدّلين + الحافظة)
   وتتفتح تانى بكل بياناتها من «📂 المذكرات المحفوظة». نفس رقم الدعوى والسنة = نفس المذكرة (بتتحدّث، مش بتتكرر).
   التخزين: IndexedDB (naib_memos) — مفيش حد ٥ ميجا زى localStorage، وبيتنسخ على اللاب مع باقى بيانات البرنامج، وبيدخل فى النسخة الاحتياطية. */
(function(){try{
var VT='نسخة ٣٫٢٨ · ١٤-١٢-٢٠٢٦';
var VH='نسخة ٣٫٢٨ — أُنشئت ١٤-١٢-٢٠٢٦\nالجديد: أى مذكرة بتطلّعها بتتحفظ كاملة فى البرنامج: كل الخانات، الدفوع اللى اخترتها وترتيبها، التكييف والتطبيق والأحكام بعد تعديلك، وبيانات الحافظة. دوس «📂 المذكرات المحفوظة» فوق ← دوّر بالرقم أو الاسم أو التاريخ ← «✏ افتح» تلاقيها زى ما كانت. لو عدّلت وطلّعتها تانى بنفس الرقم والسنة بتتحدّث نفس المذكرة (مش نسخة جديدة).';
var $=function(i){return document.getElementById(i)},AR='٠١٢٣٤٥٦٧٨٩';
var toAr=function(x){return String(x==null?'':x).replace(/[0-9]/g,function(d){return AR[d]})};
var toEn=function(x){return String(x==null?'':x).replace(/[٠-٩]/g,function(d){return AR.indexOf(d)})};
var nz=function(x){return String(x||'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[‎‏‪-‮]/g,'').replace(/\s+/g,' ').trim()};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var F=['regInfo','regCases','reqMode','regN','lawyerG','sifa2Name','type','num','year','session','roll','g','names','prisoner','defN','defName','defLabel','birth','requests','zaem','reply','mufawwad','report','resDate','prevCase','prevDate','prevRuling','lawyer','fileDate','miaadFact','maslahaFact','dst','prevMaw','qType','miaadDate','tazDate','tazRep','maslahaKind','maslahaDate','xman','via','momAcqDate','crimCase','deadParent','deathDate','hfDocs','hfPages','fathAtt'],
    K=['stamp','sifa','lajna','waqf','saqit','applied','art2','reason','photos','urgent','momAcq','taaliq','prevP','prevM','prevS','mahjouza','sifa2','urg7','hfOn','fathOn'];
function idOf(num,year){var n=toEn(num).replace(/\D/g,''),y=toEn(year).replace(/\D/g,'');return n?n+'|'+y:''}
function curId(){return idOf(($('num')||{}).value,($('year')||{}).value)}
function typeLabel(t){try{return (ENG.TYPES[t]||{}).label||t||''}catch(_){return t||''}}
function dStr(t){var d=new Date(t);return toAr(d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear())}

/* ===== التخزين ===== */
var DBN='naib_memos',ST='m',dbP=null,CACHE={},ready=null,MEMO=false;
function db(){if(!dbP)dbP=new Promise(function(res,rej){var q=indexedDB.open(DBN,1);q.onupgradeneeded=function(){if(!q.result.objectStoreNames.contains(ST))q.result.createObjectStore(ST,{keyPath:'id'})};q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)}});return dbP}
function tx(mode,fn){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction(ST,mode),s=t.objectStore(ST),r=fn(s);t.oncomplete=function(){res(r&&r.result)};t.onerror=function(){rej(t.error)};t.onabort=function(){rej(t.error||new Error('abort'))}})})}
function warn(msg){try{var b=$('memoWarn');if(!b){b=document.createElement('div');b.id='memoWarn';b.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#b00020;color:#fff;padding:10px 16px;font-weight:700;text-align:center;cursor:pointer';b.onclick=function(){b.remove()};document.body.appendChild(b)}b.textContent=msg}catch(_){}}
function putRec(r){CACHE[r.id]=r;if(MEMO)return Promise.resolve();return tx('readwrite',function(s){return s.put(r)}).catch(function(e){console.error('٣٫٢٨',e);warn('⚠ المذكرة اتعملت بس بياناتها ما اتحفظتش فى البرنامج ('+(e&&e.name||'خطأ')+') — اعمل نسخة احتياطية دلوقتى وبلّغنى')})}
function delRec(id){delete CACHE[id];if(MEMO)return Promise.resolve();return tx('readwrite',function(s){return s.delete(id)}).catch(function(e){console.error(e)})}
function loadAll(){if(!window.indexedDB){MEMO=true;warn('⚠ المتصفح ده مش بيسمح بحفظ المذكرات — هتتحفظ لحد ما تقفل البرنامج بس');return Promise.resolve()}
 return tx('readonly',function(s){return s.getAll()}).then(function(a){(a||[]).forEach(function(r){if(r&&r.id)CACHE[r.id]=r})}).catch(function(e){console.error(e);MEMO=true;warn('⚠ مقدرتش أفتح مخزن المذكرات المحفوظة ('+(e&&e.name||'')+') — المذكرات الجديدة هتتحفظ لحد ما تقفل البرنامج بس')})}
function migrate(){if(localStorage.getItem('naib_memos_mig')==='1')return Promise.resolve();var L=[];try{L=JSON.parse(localStorage.getItem('naib_log')||'[]')||[]}catch(_){}
 var P=[];L.slice().reverse().forEach(function(x){var id=idOf(x.num,x.year);if(!id||CACHE[id]||!x.o)return;P.push(putRec({id:id,num:toEn(x.num),year:toEn(x.year),names:x.names||'',type:x.type||'',session:x.session||'',t:x.t||Date.now(),created:x.t||Date.now(),n:1,o:x.o,chosen:x.defs||[],rv:null,old:true}))});
 return Promise.all(P).then(function(){try{localStorage.setItem('naib_memos_mig','1')}catch(_){}})}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(_){}
ready=loadAll().then(migrate).then(function(){draw();note()});
window.__memosDump=function(){return ready.then(function(){return Object.keys(CACHE).map(function(k){return CACHE[k]})})};
window.__memosLoad=function(arr){return ready.then(function(){var P=[];(arr||[]).forEach(function(r){if(!r||!r.id)return;var c=CACHE[r.id];if(!c||(r.t||0)>(c.t||0))P.push(putRec(r))});return Promise.all(P)})};
window.__memos=function(){return CACHE};

/* ===== لقطة كاملة من الشاشة ===== */
function snapAll(){var o={};F.forEach(function(f){var e=$(f);if(e)o[f]=e.value});K.forEach(function(f){var e=$(f);if(e)o[f]=e.checked});
 var g=$('g');var rv=null;try{rv=window.__reviewSnap?window.__reviewSnap():null}catch(_){}
 var ch=[];try{ch=window.__chosen()}catch(_){}
 var id=idOf(o.num,o.year),old=CACHE[id],now=Date.now();
 return {id:id,num:toEn(o.num).replace(/\D/g,''),year:toEn(o.year).replace(/\D/g,''),names:(o.names||'').trim(),type:o.type||'',session:o.session||'',t:now,created:old&&old.created||now,n:(old&&old.n||0)+1,
  o:o,chosen:ch,rv:rv,gman:!!(g&&g.dataset.manual==='1'),tab:(localStorage.getItem('naib_tab')==='reg'?'reg':'mt'),ver:'٣٫٢٨'}}
/* بعد ما المذكرة تطلع بنجاح (قبل ما الشاشة تتمسح) */
var pend=0;
document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('#gen');if(t)pend=Date.now()},true);
var md=window.__rollMarkDone;
window.__rollMarkDone=function(num,year){var rec=null;try{if(pend&&Date.now()-pend<6e5){pend=0;rec=snapAll();if(!rec.id)rec=null}}catch(e){console.error('٣٫٢٨',e)}
 try{return md&&md.apply(this,arguments)}finally{if(rec){putRec(rec).then(function(){draw();note();var m=$('genMsg');if(m&&m.textContent.indexOf('اتحفظت فى المذكرات')<0)m.textContent+=' · اتحفظت فى «المذكرات المحفوظة»'+(rec.n>1?' (اتحدّثت)':'')})}}};

/* ===== فتح مذكرة محفوظة ===== */
function setVal(f,v){var e=$(f);if(!e||v==null)return;if(e.type==='checkbox')e.checked=!!v;else e.value=v}
function openMemo(id){var r=CACHE[id];if(!r)return;
 var cid=curId(),has=(($('num')||{}).value||($('names')||{}).value||'').trim();
 if(has&&cid!==id&&!confirm('هتتفتح مذكرة '+toAr(r.num)+' لسنة '+toAr(r.year)+' ('+r.names+') مكان اللى على الشاشة دلوقتى (مسودتها بتفضل محفوظة). تكمل؟'))return;
 var o=r.o||{};
 try{window.__newMemo()}catch(e){console.error(e)}
 var reg=false;try{reg=window.__isReg(o.type)}catch(_){}
 try{window.__setTab&&window.__setTab(reg?'reg':'mt',true)}catch(e){console.error(e)}
 try{var rvb=$('review');if(rvb)rvb.innerHTML=''}catch(_){}
 F.forEach(function(f){if(f!=='hfDocs'&&f!=='hfPages'&&f!=='fathAtt')setVal(f,o[f])});K.forEach(function(f){if(f!=='hfOn'&&f!=='fathOn')setVal(f,o[f])});
 var g=$('g');if(g&&o.g)g.dataset.manual='1'; /* النوع (مدعى/مدعية) اتحدد وقت ما المذكرة اتعملت */
 try{window.__mfSync&&window.__mfSync()}catch(_){}try{window.__vis()}catch(_){}try{window.__regVis&&window.__regVis()}catch(_){}
 try{window.__sug()}catch(_){}
 var S=window.__state;if(S&&r.chosen&&r.chosen.length){var ch=r.chosen.filter(function(k){return S.defs.indexOf(k)>=0});if(ch.length){S.defs=ch.concat(S.defs.filter(function(k){return ch.indexOf(k)<0}));S.on={};ch.forEach(function(k){S.on[k]=true});try{if(o.xman==null)window.__xfrom(ch)}catch(_){}try{window.__renderDefs()}catch(_){}}}
 document.dispatchEvent(new Event('input'));
 setTimeout(function(){setVal('hfDocs',o.hfDocs);setVal('hfPages',o.hfPages);if(!reg&&o.hfOn!=null){setVal('hfOn',o.hfOn);try{$('hfOn').dispatchEvent(new Event('change'))}catch(_){}}if(o.fathOn!=null)setVal('fathOn',o.fathOn);if(o.fathAtt)setVal('fathAtt',o.fathAtt);
  try{if(r.rv)window.__reviewRestore(r.rv)}catch(e){console.error(e)}
  try{window.__goStep&&window.__goStep(4)}catch(_){}
  var m=$('genMsg');if(m)m.textContent='✏ اتفتحت مذكرة '+toAr(r.num)+' لسنة '+toAr(r.year)+' بكل بياناتها'+(r.old&&!r.rv?' (دى من قبل نسخة ٣٫٢٨: الخانات والدفوع بس، من غير تعديلات التكييف والتطبيق)':'')+' — عدّل ودوس «إنشاء المذكرة» وهتتحدّث نفس المذكرة';
  note();hide()},450)}
window.__openMemo=openMemo;

/* ===== شاشة المذكرات المحفوظة ===== */
var top=$('topNew'),btn=document.createElement('button');btn.type='button';btn.className='btn sec';btn.id='memosBtn';btn.textContent='📂 المذكرات المحفوظة';btn.style.marginInlineStart='6px';
var nb=$('newMemoBtn');if(nb&&nb.parentNode)nb.parentNode.insertBefore(btn,nb.nextSibling);else if(top)top.appendChild(btn);
var pn=document.createElement('section');pn.className='card';pn.id='memosP';pn.style.cssText='display:none;border:2px solid var(--acc,#1f5f8b)';
pn.innerHTML='<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:17px">📂 المذكرات المحفوظة</b> <span class="note" id="memosN"></span><span style="flex:1"></span><button type="button" class="btn sec" id="memosX">✕ قفل</button></div>'+
 '<div class="row" style="margin-top:6px"><input id="memosQ" placeholder="دوّر برقم الدعوى أو اسم المدعى أو النوع أو التاريخ (مثال: ١٢٣٤ أو محمد أو ٢٠/١٢/٢٠٢٦)" style="flex:1"></div>'+
 '<div id="memosT" style="max-height:440px;overflow:auto;margin-top:6px"></div>';
if(top&&top.parentNode)top.parentNode.insertBefore(pn,top.nextSibling);
function show(){pn.style.display='';draw();setTimeout(function(){try{$('memosQ').focus()}catch(_){}pn.scrollIntoView({behavior:'smooth',block:'start'})},30)}
function hide(){pn.style.display='none'}
btn.onclick=function(){if(pn.style.display==='none')show();else hide()};$('memosX').onclick=hide;
function hay(r){var o=r.o||{};var s=[r.num,r.year,toAr(r.num),toAr(r.year),r.names,typeLabel(r.type),r.type,r.session,toEn(r.session),dStr(r.t),toEn(dStr(r.t)),dStr(r.created),toEn(dStr(r.created)),o.prisoner,o.roll].join(' ');return nz(toEn(s))}
function qm(r,q){if(!q)return true;var h=hay(r);return q.split(' ').every(function(w){return h.indexOf(w)>=0})}
function draw(){var T=$('memosT');if(!T)return;var q=nz(toEn(($('memosQ')||{}).value||'')),A=Object.keys(CACHE).map(function(k){return CACHE[k]}).sort(function(a,b){return (b.t||0)-(a.t||0)});
 var L=A.filter(function(r){return qm(r,q)});$('memosN').textContent='('+toAr(A.length)+' مذكرة'+(q?' · لقيت '+toAr(L.length):'')+')';
 if(!A.length){T.innerHTML='<p class="note">لسه مفيش مذكرات محفوظة — أى مذكرة تطلّعها من دلوقتى هتتحفظ هنا لوحدها.</p>';return}
 var td=function(v,st){return '<td style="border:1px solid #ccc;padding:4px'+(st||'')+'">'+v+'</td>'};
 var h='<table style="width:100%;border-collapse:collapse;font-size:13px;text-align:center"><tr style="background:#dbe7f0">'+['آخر تعديل','رقم الدعوى','المدعى','النوع','الجلسة','',''].map(function(x){return '<th style="border:1px solid #ccc;padding:4px">'+x+'</th>'}).join('')+'</tr>';
 L.slice(0,150).forEach(function(r){var cur=r.id===curId();h+='<tr'+(cur?' style="background:#fff7d6"':'')+'>'+td(dStr(r.t)+(r.n>1?'<br><small style="color:#777">اتعدّلت '+toAr(r.n-1)+'×</small>':''))+td('<b>'+toAr(r.num)+'</b> / '+toAr(r.year))+td(esc(r.names))+td(esc(typeLabel(r.type)))+td(esc(toAr(r.session||'')))+
  td(r.old&&!r.rv?'<small style="color:#a0522d" title="اتعملت قبل نسخة ٣٫٢٨: الخانات والدفوع بس">بيانات بس</small>':'<small style="color:#2e8b57">كاملة</small>')+
  td('<button type="button" class="btn" data-mo="'+esc(r.id)+'" style="padding:2px 10px">✏ افتح</button> <button type="button" class="btn sec" data-md="'+esc(r.id)+'" title="امسح المذكرة دى من المحفوظات" style="padding:2px 6px">🗑</button>','white-space:nowrap')+'</tr>'});
 if(L.length>150)h+='<tr><td colspan="7" class="note" style="padding:6px">فيه '+toAr(L.length-150)+' كمان — اكتب فى البحث عشان تلاقيها</td></tr>';
 if(!L.length)h+='<tr><td colspan="7" class="note" style="padding:6px">مفيش مذكرة بالبحث ده</td></tr>';
 T.innerHTML=h+'</table>';
 T.querySelectorAll('[data-mo]').forEach(function(b){b.onclick=function(){openMemo(b.dataset.mo)}});
 T.querySelectorAll('[data-md]').forEach(function(b){b.onclick=function(){var r=CACHE[b.dataset.md];if(!r)return;if(!confirm('تمسح مذكرة '+toAr(r.num)+' لسنة '+toAr(r.year)+' ('+r.names+') من المذكرات المحفوظة؟ (ملف الوورد نفسه مش هيتمسح)'))return;delRec(r.id).then(function(){draw();note()})}})}
$('memosQ').addEventListener('input',draw);

/* ملاحظة جنب زرار الإنشاء: الدعوى دى ليها مذكرة محفوظة */
var nt=document.createElement('div');nt.id='memoNote';nt.className='note';nt.style.cssText='margin:4px 0;display:none';
var gb=$('gen');if(gb){var row=gb.closest('.row')||gb.parentNode;row.parentNode.insertBefore(nt,row)}
function note(){var id=curId(),r=CACHE[id];if(!r){nt.style.display='none';return}nt.style.display='';
 nt.innerHTML='🗂 الدعوى دى ليها مذكرة محفوظة (آخر تعديل '+dStr(r.t)+') — لما تطلّعها هتتحدّث نفس المذكرة. ';
 var ob=document.createElement('button');ob.type='button';ob.className='btn sec';ob.style.padding='1px 8px';ob.textContent='افتح المحفوظة';ob.onclick=function(){openMemo(id)};nt.appendChild(ob)}
['num','year'].forEach(function(f){var e=$(f);if(e){e.addEventListener('input',function(){setTimeout(note,50)});e.addEventListener('change',function(){setTimeout(note,50)})}});
var nm=window.__newMemo;window.__newMemo=function(){var r=nm&&nm.apply(this,arguments);setTimeout(note,50);return r};

/* زرار «افتح» فى سجل المذكرات القديم ← يفتح المذكرة كاملة */
document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('#logT [data-o]');if(!b)return;var L=[];try{L=JSON.parse(localStorage.getItem('naib_log')||'[]')}catch(_){}var x=L[+b.dataset.o];if(!x)return;var id=idOf(x.num,x.year);if(!CACHE[id])return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openMemo(id)},true);
var lc=document.querySelector('#logc summary h2');if(lc)lc.title='«افتح» هنا بقت بتفتح المذكرة كاملة — والأسهل: «📂 المذكرات المحفوظة» فوق';

/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٢٨ المذكرات المحفوظة',e)}})();
