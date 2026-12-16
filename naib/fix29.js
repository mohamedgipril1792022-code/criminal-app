/* ٣٫٢٩ (١٦-١٢-٢٠٢٦): ملاحظات الأستاذ جبريل على مذكرة التسجيل
   (١) لما تكتب الطلبات وفيها وقف تنفيذ، دفع ٧ لسنة ٢٠٠٠ (اللجنة) بيتشال من المقترح لوحده، ولو الطلبات بقت وقف تنفيذ بس يتعلّم «عدم الاقتران»
   (٢) مذكرة التسجيل بتتحفظ فى فولدر «التسجيل» جوه فولدر الجلسة حسب نوع المذكرة (التعديل فى الصفحة نفسها)
   (٣) رقم الرول بيتكتب فى رأس مذكرة التسجيل (التعديل فى الصفحة نفسها) */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٢٩ · ١٦-١٢-٢٠٢٦';
var VH='نسخة ٣٫٢٩ — أُنشئت ١٦-١٢-٢٠٢٦\nالجديد فى مذكرة التسجيل: (١) أول ما تكتب الطلبات وفيها وقف تنفيذ، دفع ٧ لسنة ٢٠٠٠ بيتشال من الدفوع المقترحة لوحده (قبل كده الاقتراح كان بيتعمل والطلبات فاضية وما بيتحدّثش) · (٢) المذكرة بتتحفظ فى فولدر «التسجيل» جوه فولدر الجلسة بدل «المتنوع» · (٣) رقم الرول بيتكتب فى رأس المذكرة «موضوعى تسجيل رول ( … )»';
/* الدفوع اللى بتتغير مع الطلبات */
var DEP=['لجنة','اقتران'];
function upd(){var st=window.__state;if(!st||!window.ENG||!window.__ctx)return;var c=window.__ctx(),s;try{s=ENG.suggest(c)}catch(e){return}
 var want=s.list,ch=false,O=ENG.ORDER;
 DEP.forEach(function(k){var w=want.indexOf(k)>=0,on=!!st.on[k];if(w===on)return;ch=true;st.on[k]=w;
  var d=st.defs.filter(function(x){return x!==k}),at=-1,lastOn=-1;
  d.forEach(function(x,i){if(st.on[x]){lastOn=i;if(at<0&&O.indexOf(x)>O.indexOf(k))at=i}});
  if(!w||at<0)at=lastOn+1;d.splice(at,0,k);st.defs=d});
 if(!ch)return;
 try{$('why').innerHTML=s.why.map(function(w){return '<li>'+w+'</li>'}).join('')}catch(_){}
 try{if(st.dirty&&$('review').children.length){window.__renderDefs();window.__syncReview()}else{st.apps=null;$('review').innerHTML='';window.__renderDefs()}}catch(e){console.warn('٣٫٢٩',e)}}
var T=null;function later(){clearTimeout(T);T=setTimeout(upd,600)}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='requests')later()});
document.addEventListener('change',function(e){if(e.target&&(e.target.id==='requests'||e.target.id==='waqf'))later()});
document.addEventListener('paste',function(e){if(e.target&&e.target.id==='requests')setTimeout(later,50)});
window.__fix29=upd;
/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٢٩',e)}})();
