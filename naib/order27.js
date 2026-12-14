/* ٣٫٢٧: أحكام العليا بالترتيب من الأحدث للأقدم فى البرنامج كله (طلب الأستاذ جبريل ١٤-١٢-٢٠٢٦) */
(function(){try{
var $$=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٢٧ · ١٤-١٢-٢٠٢٦';
var VH='نسخة ٣٫٢٧ — أُنشئت ١٤-١٢-٢٠٢٦\nالجديد: (١) التواريخ فى ملف الوورد بقت بتظهر صح: اليوم على اليمين ثم الشهر ثم السنة، بالأرقام الهندية (زى ١٩/١٢/٢٠٢٦)، فى تاريخ الجلسة والطلبات وتواريخ الأحكام وكل تاريخ فى المذكرة. (٢) أحكام المحكمة الإدارية العليا بتترتب من الأحدث للأقدم: فى نصوص كل دفع، والأحكام المحفوظة، والأحكام المقترحة. الحكم اللى ورا نص قانون معين بيفضل مع النص بتاعه.';
function la(s){return String(s).replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632})}
var MON={'يناير':1,'فبراير':2,'مارس':3,'أبريل':4,'ابريل':4,'إبريل':4,'مايو':5,'يونيو':6,'يونية':6,'يوليو':7,'يولية':7,'أغسطس':8,'اغسطس':8,'سبتمبر':9,'أكتوبر':10,'اكتوبر':10,'نوفمبر':11,'ديسمبر':12};
var W='[\\s\\u200E\\u200F]*',SP=W+'[\\/\\-–.]'+W;
var DR=new RegExp('([0-9٠-٩]{1,4})'+SP+'([0-9٠-٩]{1,2})'+SP+'([0-9٠-٩]{1,4})');
var DM=new RegExp('([0-9٠-٩]{1,2})\\s*(?:من\\s*)?('+Object.keys(MON).join('|')+')\\s*(?:سنة\\s*)?([0-9٠-٩]{4})');
function val(y,mo,d){return (y>=1900&&y<=2100&&mo>=1&&mo<=12&&d>=1&&d<=31)?y*10000+mo*100+d:null}
function one(t){var m=t.match(DR),r=null,p=1e9;
 if(m){r=dmy(m);if(r)p=m.index}
 var n=t.match(DM);if(n&&n.index<p){var v=val(+la(n[3]),MON[n[2]],+la(n[1]));if(v)r=v}
 return r}
function dmy(m){var a=la(m[1]),b=+la(m[2]),c=la(m[3]),y,mo,d;
 if(a.length===4){y=+a;mo=b;d=+c}else if(c.length===4||c.length===2){y=c.length===2?(+c<=50?2000+ +c:1900+ +c):+c;d=+a;mo=b;if(mo>12&&d<=12){var x=d;d=mo;mo=x}}else return null;
 return val(y,mo,d)}
/* تاريخ الحكم: بعد «جلسة/بتاريخ» لو موجودة */
function dateOf(s){s=String(s||'');var i=s.search(/(جلسة|بتاريخ|تاريخ الجلسة)/);return (i>=0&&one(s.slice(i)))||one(s)}
function isCite(l){l=String(l||'');if(!l.trim()||l.length>(/^\s*[(*\[]/.test(l)?900:450)||(/^\s*["“”]/.test(l)&&!/^\s*["“”]\s*(\*|\(|\[|الطعن|حكم|يراجع)/.test(l)))return false;
 if(/(الطعن|الطعنين|الطعون|طعن|الدعوى|الدعويين)\s*(رقم|رقمى|رقمي|رقما)/.test(l)&&(/(جلسة|بتاريخ)/.test(l)||dateOf(l)))return !/^\s*(و?\s*(حيث|من حيث|لما|إذ))/.test(l);
 return /^\s*[(*]/.test(l)&&/(الإدارية\s*ال[عع]ُ?ليا|الكنز فى|الكنز في)/.test(l)&&l.length<300}
function isLead(l){l=String(l||'');if(!l.trim()||/^\s*["“”]/.test(l)||isStat(l))return false;
 return /(قضت|قضاء|استقر|جرى|تواتر|ذهبت|حكم حديث)/.test(l.slice(0,160))}
function isStat(l){return /^\s*(و\s*)?(حيث\s*)?(كما\s*)?(تنص|نصت|ونصت|وتنص)/.test(l)}
function isStrong(l){l=String(l||'').trim();return isLead(l)&&l.length<220&&/(:|بأن|بانه|بأنه|أن|ان|إن)\s*[-ـ]*\s*$/.test(l)}
/* الحكم = سطر المقدمة («وقد قضت المحكمة الإدارية العليا بأن :») + نصه + سطر الطعن والجلسة */
function units(L){var U=[],start=0;
 for(var i=0;i<L.length;i++){if(!isCite(L[i]))continue;
  var st=-1,wk=-1;for(var j=i-1;j>=start;j--){var x=L[j];if(!String(x).trim()||isCite(x)||isStat(x))break;if(st<0&&isStrong(x)){st=j;break}if(wk<0&&isLead(x))wk=j}
  var a=st>=0?st:wk;if(a>=0)U.push({a:a,b:i});
  start=i+1}
 return U}
function court(L,u){var c=String(L[u.b]),h=String(L[u.a]).slice(0,200),X=/(الدستورية|النقض|القضاء الإدار[ىي]|القضاء الادار[ىي])/,Y=/(الإدارية|الادارية)\s*ال[عع]ُ?ليا|عُ?ليا|ق\s*\.?\s*ع(?![ء-ي])/;
 var c0=c.slice(0,140);if(Y.test(c0))return 'sac';if(X.test(c0))return 'x';if(Y.test(h))return 'sac';if(X.test(h))return 'x';return X.test(c)?'x':'sac'}
var MISS=[];
function sortLines(L){if(!Array.isArray(L)||L.length<3)return L;var U=units(L);if(U.length<2)return L;
 var G=[],g=[U[0]];for(var k=1;k<U.length;k++){var p=g[g.length-1],q=U[k],gap=true;for(var x=p.b+1;x<q.a;x++)if(String(L[x]).trim()){gap=false;break}
  if(gap)g.push(q);else{G.push(g);g=[q]}}G.push(g);
 var out=L.slice(),chg=false;
 G.forEach(function(g){if(g.length<2)return;
  var S=[],slots=[];g.forEach(function(u,i){if(court(L,u)!=='sac')return;var d=dateOf(L[u.b]);if(!d){if(MISS.length<300)MISS.push(L[u.b]);return}S.push({u:u,d:d,i:i});slots.push(i)});
  if(S.length<2)return;var srt=S.slice().sort(function(a,b){return b.d-a.d||a.i-b.i});
  if(srt.every(function(s,i){return s===S[i]}))return;chg=true;
  /* نبنى المجموعة من جديد: كل خانة حكم عليا بتاخد الحكم بالترتيب، والباقى فى مكانه */
  var seq=g.map(function(u){return u}),pos=0;slots.forEach(function(si){seq[si]=srt[pos++].u});
  var a0=g[0].a,b0=g[g.length-1].b,blk=[];
  g.forEach(function(u,i){var v=seq[i];var gapEnd=i+1<g.length?g[i+1].a:b0+1;
   blk=blk.concat(L.slice(v.a,v.b+1));for(var x=u.b+1;x<gapEnd;x++)blk.push(L[x])});
  out.splice.apply(out,[a0,b0-a0+1].concat(blk));
  /* splice بنفس الطول فالفهارس اللى بعدها ثابتة */
 });
 return chg?out:L}
window.__order27={sortLines:sortLines,dateOf:dateOf,units:units,court:court,miss:MISS};
/* (١) نصوص كل دفع */
if(window.ENG&&ENG.legal){var oL=ENG.legal;ENG.legal=function(){var r=oL.apply(this,arguments);try{return sortLines(r)}catch(e){return r}}}
/* (٢) وقت عمل المذكرة: اللى فى مستطيل المراجعة كمان */
if(window.ENG&&ENG.build){var oB=ENG.build;ENG.build=function(c){try{if(c&&c.legal)Object.keys(c.legal).forEach(function(k){if(Array.isArray(c.legal[k]))c.legal[k]=sortLines(c.legal[k])})}catch(e){console.warn('٣٫٢٧ ترتيب',e)}return oB.apply(this,arguments)}}
/* (٣) مستطيل المراجعة لما يتملى أول مرة */
var seen=new WeakSet();function rv(){var R=$$('review');if(!R)return;R.querySelectorAll('textarea[data-l]').forEach(function(t){if(seen.has(t))return;seen.add(t);var v=t.value;if(!v)return;var n=sortLines(v.split('\n')).join('\n');if(n!==v)t.value=n})}
var R=$$('review');if(R){var pd=0;new MutationObserver(function(){if(pd)return;pd=1;setTimeout(function(){pd=0;rv()},0)}).observe(R,{childList:true,subtree:true});rv()}
/* (٤) الأحكام المقترحة */
try{var SL=window.__sug25&&window.__sug25.list;if(SL){var ix=SL.map(function(r,i){return {r:r,i:i,d:dateOf(r.cite)||(r.d&&one(r.d))||0}});ix.sort(function(a,b){return (b.d-a.d)||(a.i-b.i)});ix.forEach(function(o,i){SL[i]=o.r})}}catch(e){console.warn('٣٫٢٧ مقترحة',e)}
/* (٥) الأحكام المحفوظة: الترتيب بالتاريخ كامل مش بالسنة بس */
try{var raw=localStorage.getItem('naib_rulings');if(raw){var A=JSON.parse(raw);if(Array.isArray(A)&&A.length>1){var B=A.map(function(r,i){return {r:r,i:i,d:dateOf(r&&r.cite)||0}}).sort(function(a,b){return (b.d-a.d)||(a.i-b.i)}).map(function(o){return o.r});
 if(B.some(function(r,i){return r!==A[i]}))localStorage.setItem('naib_rulings',JSON.stringify(B))}}}catch(e){console.warn('٣٫٢٧ محفوظة',e)}
/* رقم النسخة */
var V=$$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٢٧ ترتيب',e)}})();
