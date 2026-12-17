/* ٣٫٢٦: فقرة «ومن ثم فإنه يتعذر- والحال هكذا- …» فى آخر كل دفع انتفاء قرار إدارى، فى كل الأنواع (طلب الأستاذ جبريل ١٣-١٢-٢٠٢٦) */
(function(){try{
var PAR='ومن ثم فإنه يتعذر- والحال هكذا- أن ينسب لجهة الإدارة أى رفض أو امتناع عن اتخاذ إجراء أوجبه القانون عليها؛ الأمر الذي يكون معه سكوت الجهه الإدارية وامتناعها عن إصدار هذا القرار لا يُمثل في حد ذاته قرارًا إداريًا سلبيًا- وفقًا لمفهوم الفقرة الأخيرة من المادة (10) من قانون مجلس الدولة المشار إليه ،ومن ثم يضحى دفعنا الماثل قد صادف صحيح الواقع والقانون متعيناً قبوله والقضاء بموجبه.';
var VT='نسخة ٣٫٢٦ · ١٣-١٢-٢٠٢٦';
var VH='نسخة ٣٫٢٦ — أُنشئت ١٣-١٢-٢٠٢٦\nالجديد: فى آخر أى دفع انتفاء قرار إدارى، فى كل الأنواع، بتتكتب فقرتك «ومن ثم فإنه يتعذر- والحال هكذا- أن ينسب لجهة الإدارة أى رفض أو امتناع…». جملة «ومن ثم يكون دفعنا فى محله جدير بالقبول» اللى كانت قبلها اتشالت علشان ماتتكررش، وفى الإفراج الشرطى فقرتك خدت مكان الفقرة الشبيهة';
function $$(id){return document.getElementById(id)}
function toAr(s){try{return ENG.toAr(s)}catch(_){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}}
function pT(p){return (p.r||[]).map(function(r){return r[0]}).join('')}
function nz(s){return String(s).replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْـ]/g,'').replace(/\s+/g,' ').trim()}
function hn(s){return nz(s).replace(/[:\-–_.،,()]/g,' ').replace(/\s+/g,' ').trim()}
var HAS=nz('سكوت الجهه الإدارية وامتناعها عن إصدار هذا القرار');
var MFE=/\s*[،,]\s*(وهو\s+(?:ذاته\s+)?ما\s+انتهى\s+إلي[هة]\s+تقرير\s+هيئة\s+مفوض[ىي]\s+الدولة(?:\s+ف[ىي]\s+البند\s+\S+)?)\s*\.?\s*$/;
var CON=/(?:\s*[،,]\s*|\s+)(?:و?من\s+ثم\s+|مما\s+|و)?(?:يضح[ىي](?:\s+معه)?|يكون)\s+(?:دفعنا|الدفع)[^.،,]*?(?:بالقبول|بقبوله|والقانون)(?:\s*والحكم\s+بمقتضاه)?\s*\.?\s*$/;
var FS=/^\s*ومن\s+ثم\s+يتعذر\s*[–-]\s*والحال\s+كذلك/;
function isHead(p){var f=(p.r&&p.r[0])||[];return !!(p.kn&&f[1]===32&&f[4]===1)}
function fix(ps,c){var defs=(c&&c.defs)||[],ix=defs.indexOf('انتفاء');if(ix<0)return ps;
 if(c.parSkip)return ps; /* ٣٫٣١: شلت الفقرة بإيدك من المراجعة */
 /* ٣٫٣٠: رأس دفع الانتفاء بيتلاقى بنصه («…لانتفاء القرار الإداري») مش بعدّ الرؤوس — فى التسجيل سطر من قالبك بعد رأس دفع تانى كان بياخد شكل الرأس فيتحسب رأس، والفقرة كانت بتروح آخر دفع الرفض */
 var d0=-1,bn=ps.length;
 for(var i=0;i<ps.length;i++){var f=(ps[i].r&&ps[i].r[0])||[],t=pT(ps[i]);
  if(d0<0){if(f[1]===40&&/الدف/.test(t))d0=i;continue}
  if(/^بنـ?اء عليه$/.test(t.trim())){bn=i;break}}
 if(d0<0)return ps;
 var H=[];for(i=d0+1;i<bn;i++)if(isHead(ps[i]))H.push(i);
 var hk=function(k){var x='';try{x=(c.heads&&c.heads[k])?toAr(c.heads[k]):ENG.hd(c,ENG.DEF_HEAD[k])}catch(_){}x=hn(x);return x.length>6?x:''};
 var whose=function(i){var t=hn(pT(ps[i]));for(var q=0;q<defs.length;q++){var x=hk(defs[q]);if(x&&t.indexOf(x)>=0)return defs[q]}return /انتفاء ال?قرار/.test(t)?'انتفاء':''};
 var st=-1,q2;for(q2=0;q2<H.length;q2++)if(whose(H[q2])==='انتفاء'){st=H[q2];break}
 if(st<0){if(H.length>ix)st=H[ix];else return ps} /* زى الأول (بالعدّ) لو النص اتغير */
 var en=bn,later=defs.slice(ix+1),allNamed=later.every(function(k){return H.some(function(h){return h>st&&whose(h)===k})});
 for(var j=st+1;j<bn;j++){if(!isHead(ps[j]))continue;var w=whose(j);if(allNamed?(w&&w!=='انتفاء'):true){en=j;break}}
 var last=-1;for(var k=en-1;k>st;k--){if(pT(ps[k]).trim()){last=k;break}}
 if(last<0)return ps;
 for(var q=st+1;q<en;q++){var fq=(ps[q].r&&ps[q].r[0])||[];if(fq[1]!==30&&nz(pT(ps[q])).indexOf(HAS)>=0)return ps} /* ٣٫٣٠: نص حكم (٣٠) فيه نفس الكلام مايمنعش الفقرة */ /* موجودة خلاص (اتكتبت بإيدك فى المراجعة) */
 var lp=ps[last],txt=pT(lp),suf='',m=txt.match(MFE);
 if(m){suf=m[1];txt=txt.slice(0,m.index)}
 var out=ps.slice(),add=PAR,rm=false;
 if(FS.test(txt)){ /* الإفراج الشرطى: الفقرة الشبيهة بتتشال وفقرتك مكانها */
  if(/انتهت\s+هيئة\s+مفوض[ىي]\s+الدولة\s+ف[ىي]\s+تقريرها/.test(txt)&&!suf)suf='وهو ما انتهى إليه تقرير هيئة مفوضى الدولة';rm=true}
 else{var m2=txt.match(CON);if(m2){txt=txt.slice(0,m2.index).replace(/[\s،,.]+$/,'')+' .'}else if(m){txt=txt.replace(/[\s،,]+$/,'');if(!/[.:]$/.test(txt))txt+=' .'}}
 if(suf)add=add.replace(/\s*\.\s*$/,'')+'، '+suf+' .';
 var f0=(lp.r&&lp.r[0])||['',32,1,1];
 var np={r:[[toAr(add),f0[1],f0[2],f0[3],f0[4]]],jc:lp.jc,sb:lp.sb,sa:lp.sa,kn:lp.kn};
 if(rm){out[last]=np}else{var cp={};for(var key in lp)cp[key]=lp[key];cp.r=lp.r.slice();cp.r[0]=lp.r[0].slice();
  if(lp.r.length===1){cp.r[0][0]=txt}else if(txt!==pT(lp)){cp.r=[[txt,f0[1],f0[2],f0[3],f0[4]]]}
  out[last]=cp;out.splice(last+1,0,np)}
 return out}
var oB=ENG.build;ENG.build=function(c){var ps=oB.apply(this,arguments);try{return fix(ps,c)}catch(e){console.warn('٣٫٢٦ انتفاء',e);return ps}};
/* ٣٫٣١: نفس التعديل على سطور التطبيق (عشان الفقرة تبان فى خانة المراجعة) — يرجّع null لو مفيش تغيير */
function txt(A){var L=(A||[]).map(String).filter(function(x){return x.trim()});if(!L.length)return null;
 for(var i=0;i<L.length;i++)if(nz(L[i]).indexOf(HAS)>=0)return null;
 var last=L.length-1,t=L[last].trim(),suf='',m=t.match(MFE),add=PAR,rm=false;
 if(m){suf=m[1];t=t.slice(0,m.index)}
 if(FS.test(t)){if(/انتهت\s+هيئة\s+مفوض[ىي]\s+الدولة\s+ف[ىي]\s+تقريرها/.test(t)&&!suf)suf='وهو ما انتهى إليه تقرير هيئة مفوضى الدولة';rm=true}
 else{var m2=t.match(CON);if(m2){t=t.slice(0,m2.index).replace(/[\s،,.]+$/,'')+' .'}else if(m){t=t.replace(/[\s،,]+$/,'');if(!/[.:]$/.test(t))t+=' .'}}
 if(suf)add=add.replace(/\s*\.\s*$/,'')+'، '+suf+' .';
 add=toAr(add);if(rm)L[last]=add;else{L[last]=t;L.push(add)}return L}
window.__intifa26={fix:fix,PAR:PAR,txt:txt,has:function(s){return nz(s).indexOf(HAS)>=0}};
var V=$$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٢٦ انتفاء',e)}})();
