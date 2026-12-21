/* ٣٫٣٥ (٢١-١٢-٢٠٢٦): كارت لكل دفع إضافى + حساب الميعاد + شروط سابقة الفصل + أسباب زوال المصلحة
   (التعديلات اللى فى index.html: الخانات الجديدة، المنطوق الفاضى «....»، الاقتراح والمراجعة بيسألوا __xstat) */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣٥ · ٢١-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٥ — أُنشئت ٢١-١٢-٢٠٢٦\nالجديد فى «الدفوع الإضافية»: (١) كارت لكل دفع: علّم عليه يدخل المذكرة، وبيقولك جاهز ولا ناقص إيه، ومعاه معاينة الفقرة. (٢) منطوق الحكم السابق لو فاضى بيتكتب «....» ومابيتألفش. (٣) سابقة الفصل مابتتضافش لمجرد تشابه الاسم: بتسألك عن الخصوم والطلبات والسبب، والحكم فصل فى الموضوع ولا لأ. (٤) الميعاد بيتحسب: ستين يوم من العلم، ومعاه التظلم، وبينبهك لو القرار سلبى أو الدعوى مرفوعة فى الميعاد. (٥) أسباب زوال المصلحة من قايمة والصياغة بتتملى بالتاريخ.';
var X=['سابقة فصل','وكالة','ميعاد','مصلحة','تعليقى'];
window.__xnew=['prevMaw','qType','miaadDate','tazDate','tazRep','maslahaKind','maslahaDate','xman'];
var tr=function(x){return String(x==null?'':x).trim()},toAr=ENG.toAr;
var en=function(x){return String(x||'').replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632})};
var nz=function(t){return String(t||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* ===== التواريخ: يوم/شهر/سنة أو سنة/شهر/يوم ===== */
var DAY=864e5;
function pd(t){var m=/^\s*(\d{1,4})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,4})\s*م?\s*$/.exec(en(t).replace(/[\u200e\u200f\u202a-\u202e]/g,''));if(!m)return null;
 var y,d,o=+m[2];if(m[1].length===4){y=+m[1];d=+m[3]}else if(m[3].length===4){y=+m[3];d=+m[1]}else return null;
 var T=Date.UTC(y,o-1,d),D=new Date(T);return D.getUTCFullYear()===y&&D.getUTCMonth()===o-1&&D.getUTCDate()===d&&y>1900&&y<2100?T:null}
function ds(T){var D=new Date(T);return toAr(D.getUTCDate()+'/'+(D.getUTCMonth()+1)+'/'+D.getUTCFullYear())}
function dn(n){return n===1?'يوم واحد':n===2?'يومين':toAr(n)+(n<=10?' أيام':' يوم')}
/* ===== الميعاد ===== */
function neg(c){if(c.qType)return c.qType==='n';return /(القرار|قرار)\s*ال?سلبي|بالامتناع|امتناع/.test(nz(c.requests))}
function calc(c){var r={err:[]};['miaadDate','fileDate','tazDate','tazRep'].forEach(function(f){r[f]=pd(c[f]);if(tr(c[f])&&r[f]===null)r.err.push(f)});
 var a=r.miaadDate,t=r.tazDate;if(a===null)return r;
 r.base=a;r.taz='';
 if(t!==null){if(t<a)r.err.push('tazOrder');else if(t>a+60*DAY)r.taz='late';
  else{r.taz='ok';r.lapse=t+60*DAY;r.rep=r.tazRep!==null&&r.tazRep>=t&&r.tazRep<=r.lapse;r.base=r.rep?r.tazRep:r.lapse;if(r.tazRep!==null&&r.tazRep<t)r.err.push('repOrder')}}
 r.dead=r.base+60*DAY;var wd=new Date(r.dead).getUTCDay();r.ext=wd===5?2:wd===6?1:0;r.dead+=r.ext*DAY;
 if(r.fileDate!==null){if(r.fileDate<a)r.err.push('fileOrder');r.late=Math.round((r.fileDate-r.dead)/DAY)}
 return r}
window.__miaadCalc=calc;
/* النص لحد «ستون يوماً من …» — من غير تظلم هو نفس نص النسخ اللى فاتت */
window.__miaadTxt=function(c){var r=calc(c),d=tr(c.miaadDate),f=tr(c.miaadFact);
 if(!f)f='{P} قد علم بالقرار المطعون فيه علماً يقينياً بتاريخ '+(d||'....');
 else if(d&&!/\d\s*[\/\-.]\s*\d/.test(en(f)))f=f.replace(/[\s.،]+$/,'')+' بتاريخ '+d;
 var from='من هذا التاريخ',x='';
 if(r.taz==='ok')x=' ، وكان التظلم من القرار قد قُدم بتاريخ '+ds(r.tazDate)+(r.rep?' ، ورُفض بتاريخ '+ds(r.tazRep):' ، وانقضى ستون يوماً على تقديمه دون إجابة بتاريخ '+ds(r.lapse)+' بما يعد بمثابة رفضه');
 else if(r.taz==='late'){x=' ، وكان التظلم من القرار قد قُدم بتاريخ '+ds(r.tazDate)+' أى بعد فوات ستين يوماً على العلم به فلا ينقطع به الميعاد';from='من تاريخ العلم بالقرار'}
 return f+x+' ، ومن ثم كان يتوجب علي{h} أن يبادر بإقامة دعوا{h} الماثلة فى ميعاد غايته ستون يوماً '+from};
/* ===== سابقة الفصل: الحكم فصل فى الموضوع؟ ===== */
function maw(c){if(c.prevMaw)return c.prevMaw;var t=nz(c.prevRuling);if(!t.trim())return '';
 if(/عدم\s*(قبول|جواز|اختصاص)|ترك|انقطاع|كان لم تكن|اعتبار|سقوط|شطب|وقف الدعوي|احال|(رفض|قبول)\s*طلب\s*وقف/.test(t))return 'n';
 if(/رفض|الغاء|بثبوت|باحقي|بالزام/.test(t))return 'y';return ''}
/* ===== حالة كل دفع: ok = يتقترح لوحده · miss = خانات ناقصة · bad = الدفع مش هينفع ===== */
function stat(c,k){if(X.indexOf(k)<0)return null;var r={ok:false,miss:[],bad:'',info:[]},need=function(f,n){if(!tr(c[f]))r.miss.push([f,n])};
 if(k==='وكالة'){need('lawyer','اسم المحامى');r.ok=!r.miss.length}
 else if(k==='تعليقى'){r.ok=!!c.taaliq;if(!tr(c.dst))r.info.push(['warn','الخانة فاضية، فهيتكتب الرقم المعتاد: ١٤٩ لسنة ٣٥ ق دستورية'])}
 else if(k==='سابقة فصل'){need('prevCase','رقم الدعوى السابقة');need('prevDate','جلسة الحكم');need('prevRuling','منطوق الحكم');
  var m=maw(c);if(m==='n'){r.bad='الحكم السابق مافصلش فى الموضوع، فمالوش حجية تمنع نظر الدعوى';r.fix='prevMaw'}
  else if(!m&&tr(c.prevRuling))r.miss.push(['prevMaw','الحكم فصل فى الموضوع ولا لأ']);
  [['prevP','اتحاد الخصوم'],['prevM','اتحاد الطلبات'],['prevS','اتحاد السبب']].forEach(function(p){if(!c[p[0]])r.miss.push(p)});
  r.ok=!r.bad&&!r.miss.length}
 else if(k==='مصلحة'){need('maslahaFact','النص');if(/\.{4}/.test(c.maslahaFact||''))r.miss.push([tr(c.maslahaDate)?'maslahaFact':'maslahaDate','التاريخ']);if(tr(c.maslahaDate)&&pd(c.maslahaDate)===null)r.info.push(['warn','التاريخ مش مفهوم — اكتبه زى ١/٢/٢٠٢٦']);r.ok=!r.miss.length}
 else if(k==='ميعاد'){need('miaadDate','تاريخ العلم');need('fileDate','تاريخ رفع الدعوى');var q=calc(c),N={miaadDate:'تاريخ العلم',fileDate:'تاريخ رفع الدعوى',tazDate:'تاريخ التظلم',tazRep:'تاريخ رفض التظلم'};
  q.err.forEach(function(e){if(N[e])r.miss.push([e,N[e]+' مكتوب صح (يوم/شهر/سنة)']);else r.miss.push(e==='tazOrder'?['tazDate','تاريخ التظلم قبل تاريخ العلم — راجعه']:e==='repOrder'?['tazRep','رفض التظلم قبل تقديمه — راجعه']:['fileDate','رفع الدعوى قبل العلم بالقرار — راجعه'])});
  if(q.dead!=null&&!q.err.length){r.info.push(['',(q.taz==='ok'?(q.rep?'من رفض التظلم ':'من الرفض الضمنى للتظلم ')+ds(q.base)+' + ٦٠ يوم':'من العلم '+ds(q.base)+' + ٦٠ يوم')+' ← آخر يوم '+ds(q.dead)+(q.ext?' (اتمد لأن آخر يوم كان '+(q.ext===2?'جمعة':'سبت')+')':'')]);
   if(q.taz==='late')r.info.push(['warn','التظلم متقدم بعد الستين يوم، فمابيقطعش الميعاد']);
   if(q.late!=null){if(q.late>0){r.late=q.late;r.info.push([q.late<=10?'warn':'ok','الدعوى مرفوعة بعد الميعاد بـ'+dn(q.late)+(q.late<=10?' — الفرق قليل، اتأكد إن آخر يوم ماكانش إجازة رسمية':'')])}
    else{r.bad='الدعوى مرفوعة فى الميعاد'+(q.late<0?' (قبل آخر يوم بـ'+dn(-q.late)+')':' (فى آخر يوم)');r.fix='fileDate'}}}
  if(c.lajna)r.info.push(['warn','الدعوى فيها طلب للجنة التوفيق، وتقديمه بيوقف الميعاد — مش داخل فى الحساب، راجعه بنفسك']);
  if(neg(c)){r.bad='القرار سلبى، وميعاده مفتوح طول ما الامتناع مستمر'+(c.qType?'':' (اتعرف من الطلبات — لو غلط غيّر «نوع القرار»)');r.fix='qType'}
  r.ok=!r.bad&&!r.miss.length&&r.late>0}
 return r}
window.__xstat=stat;
/* ===== اختيارك بإيدك بيفضل ===== */
function man(){try{return JSON.parse($('xman').value||'{}')||{}}catch(_){return {}}}
function setMan(k,v){if(X.indexOf(k)<0)return;var m=man();m[k]=v?1:0;$('xman').value=JSON.stringify(m);try{$('xman').dispatchEvent(new Event('input',{bubbles:true}))}catch(_){}}
window.__xset=setMan;
window.__xfrom=function(ch){var m={};X.forEach(function(k){m[k]=ch.indexOf(k)>=0?1:0});$('xman').value=JSON.stringify(m)};
var oS=ENG.suggest;ENG.suggest=function(c){var r=oS.apply(this,arguments),m={};try{m=JSON.parse(c.xman||'{}')||{}}catch(_){}
 var L=r.list.slice();X.forEach(function(k){var i=L.indexOf(k);if(m[k]===1&&i<0){L.push(k);r.why.push('«'+NM[k]+'» ← علّمت عليه بنفسك')}else if(m[k]===0&&i>=0)L.splice(i,1)});
 if(L.length!==r.list.length||L.some(function(k){return r.list.indexOf(k)<0}))r.list=ENG.ORDER.filter(function(k){return L.indexOf(k)>=0}).concat(L.filter(function(k){return ENG.ORDER.indexOf(k)<0}));return r};
var NM={'سابقة فصل':'سابقة الفصل','وكالة':'سند الوكالة','ميعاد':'بعد الميعاد','مصلحة':'زوال المصلحة','تعليقى':'وقف تعليقى'};
/* لما خانة فى كارت تتغير: الدفوع الإضافية بس اللى تتراجع، من غير ما يلخبط ترتيبك أو باقى اختياراتك */
function apply(){var st=window.__state,c=window.__ctx(),s=ENG.suggest(c),ch=false,O=ENG.ORDER;
 X.forEach(function(k){var w=s.list.indexOf(k)>=0;if(w===!!st.on[k])return;ch=true;st.on[k]=w;var d=st.defs.filter(function(x){return x!==k}),at=-1,last=-1;
  d.forEach(function(x,i){if(st.on[x]){last=i;if(at<0&&O.indexOf(x)>O.indexOf(k))at=i}});if(!w||at<0)at=last+1;d.splice(at,0,k);st.defs=d});
 if(ch){$('why').innerHTML=s.why.map(function(w){return '<li>'+esc(w)+'</li>'}).join('');window.__renderDefs();window.__syncReview()}else cards()}
/* ===== الكروت ===== */
var BOX=$('xcards'),was={},GEN={};
function el(k){return BOX.querySelector('.xc[data-x="'+k+'"]')}
function open(k,v){var e=el(k);if(!e)return;e.querySelector('.xb').hidden=!v;e.querySelector('.xt').setAttribute('aria-expanded',v?'true':'false')}
window.__xopen=function(k){$('xdefs').open=true;var st=$('xdefs').closest('details.step');if(st&&!st.open)try{window.__goStep(3,false)}catch(_){}open(k,true)};
var DATA={'سابقة فصل':['prevCase','prevDate','prevRuling'],'وكالة':['lawyer'],'ميعاد':['miaadDate','fileDate','tazDate','miaadFact'],'مصلحة':['maslahaFact','maslahaDate'],'تعليقى':['dst']};
function cards(){var c=window.__ctx(),st=window.__state;c.defs=window.__chosen();
 X.forEach(function(k){var e=el(k);if(!e)return;var on=!!st.on[k],r=stat(c,k);e.classList.toggle('on',on);e.querySelector('.xon').checked=on;
  if(was[k]!==on){open(k,on);was[k]=on}
  var has=DATA[k].some(function(f){return tr(c[f])}),s=e.querySelector('.xs'),t='',cl='';
  if(on||has){if(r.bad){t='⛔ '+(k==='ميعاد'?(neg(c)?'قرار سلبى':'مرفوعة فى الميعاد'):'مافصلش فى الموضوع');cl='bad'}else if(r.miss.length){t='ناقص: '+r.miss.slice(0,2).map(function(x){return x[1]}).join('، ')+(r.miss.length>2?' و'+toAr(r.miss.length-2)+' كمان':'');cl='miss'}else{t='✓ جاهز';cl='ok'}
   if(!on)t+=' · مش داخل المذكرة'}
  s.textContent=t;s.className='xs '+cl;
  var ta=document.querySelector('#review textarea[data-k="'+k+'"]'),g='',pin=false;try{var RT=window.__revText(c,k);g=RT.t;pin=RT.pin}catch(_){}
  /* أول سطر (وهديا بما تقدم…) بيتظبط من التكييف لوحده، فمابيتحسبش تعديل */
  var edited=false;if(ta){if(GEN[k]!=null&&g!==GEN[k]&&same(ta.value,GEN[k]))ta.value=merge(ta.value,g);edited=!same(ta.value,g)}
  GEN[k]=g;
  var I=r.info.slice();if(pin)I.push(['warn','فيه نص أساسى 📌 متثبت للدفع ده فى النوع ده، فخانات الكارت مش بتدخل فيه — راجع البيانات اللى جواه']);if(r.bad)I.push(['bad',r.bad]);if(r.miss.length>2)I.push(['warn','ناقص: '+r.miss.map(function(x){return x[1]}).join('، ')]);
  e.querySelector('.xi').innerHTML=I.map(function(x){return '<div class="'+x[0]+'">'+esc(x[1])+'</div>'}).join('')+(on&&edited?'<div class="warn">الفقرة متعدلة بإيدك فى المراجعة، فالخانات مش بتغيّرها. <button type="button" class="btn sec xr" style="padding:4px 12px">ارجع للنص من الخانات</button></div>':'');
  var b=e.querySelector('.xr');if(b)b.onclick=function(){ta.value=merge(ta.value,GEN[k]);ta.dispatchEvent(new Event('input',{bubbles:true}));cards()};
  e.querySelector('.xpt').textContent=ta?ta.value:g})}
function hl(l){return /^\s*وهديا/.test(l||'')}
function body(t){var L=String(t).trim().split('\n');return (hl(L[0])?L.slice(1):L).join('\n').trim()}
function same(a,b){return body(a)===body(b)}
function merge(old,g){var a=String(old).trim().split('\n')[0],L=String(g).split('\n');if(hl(a)&&hl(L[0]))L[0]=a;return L.join('\n')}
window.__xcards=cards;
BOX.addEventListener('click',function(e){var t=e.target.closest('.xt');if(t)open(t.closest('.xc').dataset.x,t.getAttribute('aria-expanded')!=='true')});
BOX.addEventListener('change',function(e){var t=e.target;if(t.classList.contains('xon')){var k=t.closest('.xc').dataset.x;setMan(k,t.checked);was[k]=t.checked;open(k,t.checked);apply();return}
 if(t.id==='maslahaKind'||t.id==='maslahaDate')maslaha();apply()});
var T=null;document.addEventListener('input',function(e){if(e.target&&(BOX.contains(e.target)||/^(requests|names|prisoner)$/.test(e.target.id)||(e.target.dataset&&X.indexOf(e.target.dataset.k)>=0))){if(e.target.id==='maslahaDate')maslaha();clearTimeout(T);T=setTimeout(cards,250)}});
['requests','g','lajna','names','prisoner','qType'].forEach(function(i){var e=$(i);if(e)e.addEventListener('change',function(){if(i==='g'||i==='prisoner')maslaha(true);setTimeout(apply,0)})});
/* ===== زوال المصلحة ===== */
var MK={muda:'ولما كان الثابت بالأوراق أن مدة القرار المطعون فيه قد انتهت بتاريخ {D} ، فلم يعد منتجاً لأى أثر قانونى .',
 ijaba:'ولما كان الثابت بالأوراق أن جهة الإدارة قد أجابت {Pn} إلى طلبات{h} بتاريخ {D} .',
 ifraj:'ولما كان الثابت بالأوراق أنه قد تم الإفراج عن {S} بتاريخ {D} .',
 raf3:'ولما كان الثابت بالأوراق أن جهة الإدارة قد رفعت اسم {Pn} من القوائم بتاريخ {D} .'};
function mtx(k,g,D,S){return ENG.fill(MK[k].replace('{S}',function(){return S||'{Pn}'}),g).replace('{D}',D)}
var MR=Object.keys(MK).map(function(k){return new RegExp('^'+MK[k].replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\w+\}/g,'.*?')+'$')});
function ready(v){v=tr(v);return !v||MR.some(function(x){return x.test(v)})}
function maslaha(quiet){var k=$('maslahaKind').value,F=$('maslahaFact');if(!MK[k]){return}
 var c=window.__ctx(),S=k==='ifraj'?tr(c.prisoner):'',n=mtx(k,c.g,toAr(tr(c.maslahaDate))||'....',S);if(F.value===n)return;
 if(!ready(F.value)){if(quiet)return;if(!confirm('خانة النص فيها كلام كاتبه بنفسك. أكتب الصياغة الجاهزة مكانه؟'))return}
 F.value=n;F.dispatchEvent(new Event('input',{bubbles:true}))}
/* ===== نفس الاسم ليه دعوى سابقة: سؤال بس ===== */
window.__prevAsk=function(r,h){if(!h)return;var sp=h.querySelector('.ph');if(!sp){sp=document.createElement('div');sp.className='ph';h.appendChild(sp)}
 var n=toAr(r.num)+' لسنة '+toAr(r.year)+' ق',m=maw({prevRuling:r.ruling});
 sp.textContent='⚖ نفس الاسم ليه دعوى سابقة '+n+'، منطوقها: '+r.ruling+(m==='n'?' (مافصلش فى الموضوع، فمش سابقة فصل)':' — الدفع مااتضافش، راجع الخصوم والطلبات والسبب الأول. ');
 if(m==='n')return;var b=document.createElement('button');b.type='button';b.className='btn sec';b.style.cssText='padding:4px 12px';b.textContent='راجعها فى كارت سابقة الفصل';
 b.onclick=function(){if(tr($('prevCase').value)&&tr($('prevCase').value)!==n&&!confirm('الكارت فيه دعوى تانية ('+$('prevCase').value+'). أحط '+n+' مكانها؟'))return;
  $('prevCase').value=n;$('prevDate').value=toAr(r.date||'');$('prevRuling').value=r.ruling;$('prevMaw').value='';['prevP','prevM','prevS'].forEach(function(i){$(i).checked=false});
  $('prevCase').dispatchEvent(new Event('input',{bubbles:true}));apply();try{window.__goStep(3,false)}catch(_){}window.__xopen('سابقة فصل');setTimeout(function(){el('سابقة فصل').scrollIntoView({behavior:'smooth',block:'center'})},80)};sp.appendChild(b)};
/* ===== مذكرة جديدة ===== */
var nm=window.__newMemo;window.__newMemo=function(){was={};GEN={};return nm&&nm.apply(this,arguments)};
var RV=$('review');if(RV){var p=0;new MutationObserver(function(){if(p)return;p=1;setTimeout(function(){p=0;cards()},50)}).observe(RV,{childList:true})}
try{window.__sug()}catch(_){}cards();
/* ===== رقم النسخة ===== */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٣٥',e)}})();
