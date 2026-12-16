/* ٣٫٣٠ (١٦-١٢-٢٠٢٦): فقرة «ومن ثم فإنه يتعذر- والحال هكذا- …» فى آخر دفع الانتفاء فى مذكرات التسجيل كمان
   (التعديل فى intifa26.js: رأس دفع الانتفاء بيتلاقى بنصه، مش بعدّ الرؤوس) — الملف ده رقم النسخة بس */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣٠ · ١٦-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٠ — أُنشئت ١٦-١٢-٢٠٢٦\nالجديد: فقرة «ومن ثم فإنه يتعذر- والحال هكذا- أن ينسب لجهة الإدارة أى رفض أو امتناع…» بقت تتكتب فى آخر دفع الانتفاء فى مذكرات التسجيل كمان. قبل كده لو فيه سطر من قالب التسجيل بعد رأس دفع تانى، البرنامج كان بيحسبه رأس دفع والفقرة كانت بتروح آخر دفع الرفض بدل الانتفاء. ولو حكم منقول فى الانتفاء فيه نفس الكلام، الفقرة بتتكتب برضه';
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٣٠',e)}})();
