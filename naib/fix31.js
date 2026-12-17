/* ٣٫٣١ (١٧-١٢-٢٠٢٦): فقرة «ومن ثم فإنه يتعذر- والحال هكذا- …» بتبان فى خانة المراجعة فى آخر تطبيق دفع الانتفاء، فى كل الأنواع
   - لو موجودة فى المراجعة، المذكرة بتطلع بيها مرة واحدة (intifa26 بيلاقيها وما يضيفهاش تانى)
   - لو مسحتها أو غيّرت كلامها بإيدك فى المراجعة، المذكرة بتطلع زى ما كتبت (مابتتضافش لوحدها)
   - لو التطبيق جوه السند القانونى (مفيش خانة تطبيق)، بتتضاف وقت الوورد زى ٣٫٢٦ */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣١ · ١٧-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣١ — أُنشئت ١٧-١٢-٢٠٢٦\nالجديد: فقرة «ومن ثم فإنه يتعذر- والحال هكذا- أن ينسب لجهة الإدارة أى رفض أو امتناع…» بقت تبان فى خانة المراجعة فى آخر تطبيق دفع الانتفاء، فى كل الأنواع. تقدر تعدّلها أو تمسحها من هناك، والمذكرة بتطلع زى ما سبتها، والفقرة بتتكتب مرة واحدة بس';
var I=window.__intifa26;if(!I||!I.txt||!window.ENG)return;
var SEL='#review textarea[data-k="انتفاء"]';
function put(ta){if(!ta||ta.dataset.par31)return;ta.dataset.par31='1';var v=ta.value||'';if(!v.trim()||v.trim().charAt(0)==='(')return; /* التطبيق جوه السند */
 var L=I.txt(v.split(/\n+/));if(L)ta.value=L.join('\n\n')}
function scan(){document.querySelectorAll(SEL).forEach(put)}
var R=$('review');if(R){new MutationObserver(scan).observe(R,{childList:true,subtree:true});scan();
 R.addEventListener('input',function(e){var t=e.target;if(!t||!t.matches||!t.matches(SEL)||!t.dataset.par31)return;
  if(I.has(t.value))delete t.dataset.parDel;else t.dataset.parDel='1'})}
/* شلتها بإيدك → المذكرة من غيرها */
var oB=ENG.build;ENG.build=function(c){try{if(c&&(c.defs||[]).indexOf('انتفاء')>=0){var t=document.querySelector(SEL);if(t&&t.dataset.parDel==='1'&&t.closest('details').style.display!=='none')c.parSkip=true}}catch(_){}return oB.apply(this,arguments)};
/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٣١',e)}})();
