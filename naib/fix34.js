/* ٣٫٣٤ (١٩-١٢-٢٠٢٦): (١) تحذير لو خانة رئيسية فاضية قبل المذكرة (فى index.html: review + goMiss)
   (٢) تحذير واضح لو الحفظ على اللاب فشل: فولدر المذكرات، أو نسخ البيانات للاب (القارئ 127.0.0.1:8765) */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣٤ · ١٩-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٤ — أُنشئت ١٩-١٢-٢٠٢٦\nالجديد: (١) قبل ما المذكرة تتعمل، لو خانة رئيسية فاضية (رقم الدعوى، السنة، الجلسة، الرول، اسم المدعي، المدعى عليهم، الطلبات، شرح الدعوى) بيطلعلك تحذير بأساميها، وتقدر تكمل برضه أو تدوس «لأ» فيوديك على أول خانة فاضية. (٢) لو حفظ المذكرة فى فولدر الجلسات على اللاب فشل، أو نسخ بيانات البرنامج للاب وقف، بيطلع شريط أحمر يقولك، بدل ما يحصل من غير ما تعرف.';
var bar=null;
function show(msg,ok){if(!bar){bar=document.createElement('div');bar.id='saveWarn';bar.setAttribute('role','alert');
 bar.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:99999;padding:10px 14px;border-radius:10px;font-weight:700;display:flex;gap:10px;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.25)';
 bar.innerHTML='<span id="saveWarnT" style="flex:1"></span><button type="button" id="saveWarnX" class="btn sec" style="padding:2px 10px">✕</button>';document.body.appendChild(bar);
 bar.querySelector('#saveWarnX').onclick=function(){bar.style.display='none'}}
 bar.style.background=ok?'#e7f6ea':'#fdecea';bar.style.color=ok?'#1e6b34':'#a11';bar.style.border='2px solid '+(ok?'#3c9a55':'#c0392b');
 bar.querySelector('#saveWarnT').textContent=msg;bar.style.display='flex';bar.dataset.kind=ok?'ok':'bad';
 if(ok)setTimeout(function(){if(bar.dataset.kind==='ok')bar.style.display='none'},6000)}
window.__saveWarn=show;
/* (أ) حفظ ملف المذكرة فى الفولدر */
var oS=window.__saveBlob;if(typeof oS==='function'){window.__saveBlob=async function(blob,name){window.__saveErr=null;var r=await oS.apply(this,arguments);
 if(!r&&window.__saveErr){var e=window.__saveErr;show('⚠ حفظ «'+name+'» فى فولدر «'+e.dir+'» على اللاب فشل، فالملف اتنزل فى التنزيلات بدل كده. اتأكد إن الفولدر لسه موجود ومفتوح للبرنامج، أو اختاره تانى من «اختيار مجلد».');
  setTimeout(function(){var g=$('genMsg');if(g&&g.textContent.indexOf('فشل الحفظ فى الفولدر')<0)g.textContent+=' — ⚠ فشل الحفظ فى الفولدر، اتنزل فى التنزيلات'},600)}
 return r}}
/* (ب) نسخ البيانات للاب (القارئ) */
var L=window.__LAP;
if(L){var seen=!!L.ok,e0=L.err||0,down=false;
 function dirtyN(){try{return Object.keys(JSON.parse(localStorage.getItem('__lapDirty')||'{}')).length}catch(_){return 0}}
 setInterval(function(){if(L.ok)seen=true;var e=L.err||0;
  if(e>e0&&seen&&!down){down=true;show('⚠ حفظ بيانات البرنامج على اللاب وقف (القارئ اللى على اللاب مش بيرد). شغلك متسجل فى المتصفح مؤقتاً وهيتبعت للاب أول ما القارئ يرجع — متقفلش المتصفح وشغّل القارئ.')}
  e0=e;if(down&&!(L.pend>0)&&dirtyN()===0&&L.ok){down=false;show('✓ رجع الحفظ على اللاب واتبعت كل اللى كان مستنى',true)}},2000)}
/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٣٤',e)}})();
