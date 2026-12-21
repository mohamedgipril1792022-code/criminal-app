/* ٣٫٣٦ (٢١-١٢-٢٠٢٦): (١) جنب «تلقائى» فى عدد القضايا: ← قضية / قضيتين / قضايا
   (٢) «📌 خلّيه الأساسى» فى التسجيل: القضية وتصرفها بيتحفظوا كخانة بتتملى من كل دعوى، مش بأرقام الدعوى اللى اتثبت منها (الخطاطيف فى index.html: __cuTok · __cuFix · __cuNote · __cuWarn · __nBadge) */
(function(){try{
var $=function(i){return document.getElementById(i)},A=ENG.toAr;
var VT='نسخة ٣٫٣٦ · ٢١-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٦ — أُنشئت ٢١-١٢-٢٠٢٦\nالجديد: (١) فى تاب «تسجيل»، جنب «تلقائى» فى عدد القضايا بيظهر البرنامج عدّها إيه: قضية أو قضيتين أو قضايا، ولو مفيش رقم قضية بيظهر «مش محدد» بالأحمر. (٢) لما تعمل «📌 خلّيه الأساسى» لتطبيق فيه القضية وتصرفها، مكانهم بيتملى من خانة «القضايا» فى كل دعوى بدل ما رقم القضية القديم يطلع فى المذكرات الجاية. ولو عندك نص متثبت من قبل كده وفيه رقم قضية، البرنامج بينبهك فى المراجعة وقبل ما المذكرة تتعمل.';
/* (١) */
window.__nBadge=function(n,man,warn){var s=$('regN');if(!s)return;var b=$('regNb');
 if(!b){b=document.createElement('b');b.id='regNb';b.style.cssText='display:inline-block;margin-inline-start:8px;padding:4px 12px;border-radius:8px;font-size:15px;white-space:nowrap';
  var w=document.createElement('span');w.style.cssText='display:flex;align-items:center;flex-wrap:nowrap';s.style.width='auto';s.parentNode.insertBefore(w,s);w.appendChild(s);w.appendChild(b)}
 b.hidden=!!man;b.style.background=warn?'#fdeaea':'#e3f4e8';b.style.color=warn?'#b42318':'#1e7b3c';b.textContent=warn?'← مش محدد':'← '+(n===1?'قضية':n===2?'قضيتين':'قضايا')};
try{window.__regVis&&window.__regVis()}catch(_){}
/* (٢) */
var NONE='القضية رقم .... لسنة ....';
function isR(c){return !!(c&&window.__isReg&&window.__isReg(c.type))}
function cs(c){try{return window.__regCases(c)||[]}catch(_){return []}}
function seq(L){var o=[];L.forEach(function(x,i){o.push((L.length>1?A(i+1)+'- ':'')+x.t);if(x.tf)o.push(x.tf)});return o}
function nz(t){return A(String(t)).replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim()}
var LIT=/(?:قضي[ةه]|قضيت[اي]ن|قضايا|جنح[ةه]|جناي[ةه])\s+(?:رقم\s+)?[\d٠-٩]+\s+لسن[ةه]\s+[\d٠-٩]+/;
window.__cuTok=function(c,t){t=String(t);if(!isR(c))return t;var L=cs(c);
 if(L.length){var S=seq(L).map(nz),T=t.split('\n'),N=T.map(nz),at=-1;for(var i=0;i+S.length<=N.length&&at<0;i++){var ok=true;for(var j=0;j<S.length;j++)if(N[i+j]!==S[j]){ok=false;break}if(ok)at=i}
  if(at>=0){T.splice(at,S.length,'{CASES}');t=T.join('\n')}
  if(L.length===1)t=t.split(L[0].t).join('{CASE}')}
 if(LIT.test(t))alert('⚠ النص فيه رقم قضية مكتوب بإيدك، وهيفضل زى ما هو فى المذكرات الجاية.\nلو ده رقم الدعوى دى، اكتب القضية وتصرفها فى خانة «القضايا» وسيب سطورها زى ما البرنامج كتبها، وبعدها ثبّت.');return t};
window.__cuFix=function(c,t){t=String(t);if(t.indexOf('{CASE')<0)return t;var L=cs(c);
 return t.split('\n').map(function(x){return x.trim()==='{CASES}'?(L.length?seq(L).join('\n'):NONE):x}).join('\n').split('{CASE}').join(L.length?L.map(function(x){return x.t}).join(' ، '):NONE)};
function lit(c,t){t=nz(t);cs(c).forEach(function(x){t=t.split(nz(x.t)).join(' ');if(x.tf)t=t.split(nz(x.tf)).join(' ')});var m=LIT.exec(t);return m?m[0]:''}
function dif(c,n){if(!n||!isR(c))return false;var k=window.__regCount(c);return Math.min(n,3)!==Math.min(k,3)}
var W3=['','قضية','قضيتين','قضايا'];
window.__cuNote=function(c,cu){if(!isR(c))return '';var o='',l=lit(c,cu.t);
 if(l)o+=' ⚠ النص ده فيه «'+l+'» مكتوبة جواه — لو مش قضية الدعوى دى عدّلها وثبّت من تانى';
 if(dif(c,cu.n))o+=' ⚠ النص اتكتب لـ«'+W3[Math.min(cu.n,3)]+'» — راجع المفرد والجمع';return o};
window.__cuWarn=function(c,defs,W){if(!isR(c))return;(defs||[]).forEach(function(k){var ta=document.querySelector('#review [data-k="'+k+'"]'),r=window.__revText(c,k);if(!r.pin)return;
 var l=lit(c,ta?ta.value:r.t);if(l)W.push('النص الأساسى 📌 لتطبيق «'+k+'» فيه «'+l+'» ومش مكتوبة فى خانة القضايا — اتأكد إنها قضية الدعوى دى');
 if(!ta&&dif(c,r.n))W.push('النص الأساسى 📌 لتطبيق «'+k+'» مكتوب لـ«'+W3[Math.min(r.n,3)]+'» والدعوى دى فيها '+W3[Math.min(window.__regCount(c),3)]+' — راجع المفرد والجمع')})};
/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var B=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=B;return B.call(window,VH+'\n\n'+msg)}return B.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=B}}}}
}catch(e){console.warn('٣٫٣٦',e)}})();
