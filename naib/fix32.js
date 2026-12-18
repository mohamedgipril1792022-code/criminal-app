/* ٣٫٣٢ (١٨-١٢-٢٠٢٦): طلبات الأستاذ جبريل ١٨-١٢
   - عدد القضايا (قضية/قضيتين/قضايا) + اختيار يدوى + تنبيه لو مفيش قضية
   - المراجعة من غير سطر فاضى بين الفقرات
   - «على غير ذى صفة» مع الرفض ← أولاً/ثانياً
   - فقرة «بصفة مستعجلة» كخيار جنب دفع ٧ لسنة ٢٠٠٠
   - دفع سند الوكالة للمحامية */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣٢ · ١٨-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٢ — أُنشئت ١٨-١٢-٢٠٢٦\nالجديد: (١) عدد القضايا بيتحسب صح: كل قضية بعد فصلة أو «و» أو ترقيم = قضية تانية، و«المقيد برقم» و«المستأنف برقم» و«رد اعتبار رقم» نفس القضية. (٢) اختيار «العدد فى المذكرة» (قضية / قضيتين / قضايا) جنب خانة القضايا لو التلقائى غلط. (٣) تنبيه أحمر لو مفيش رقم قضية فى الطلبات، وكمان فى مراجعة قبل التحميل. (٤) خانة مراجعة التطبيق من غير سطر فاضى بين الفقرات. (٥) «رفعها على غير ذى صفة» مع الرفض بيطلعوا أولاً وثانياً فى المذكرة وفى بناء عليه. (٦) فقرة «بصفة مستعجلة» كخيار جنب دفع ٧ لسنة ٢٠٠٠، بتتعلم لوحدها لو الطلبات فيها «بصفة مستعجلة» إلغاء من غير وقف تنفيذ. (٧) دفع سند الوكالة بصيغة المؤنث لو المحامية ست.';
function nr(t){return String(t||'').replace(/[\u064B-\u0652\u0670\u0640\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}

/* ===== عدد القضايا اليدوى ===== */
var rn=$('regN');
if(rn)rn.addEventListener('change',function(){try{window.__regVis&&window.__regVis()}catch(_){}setTimeout(function(){try{window.__sug&&window.__sug()}catch(_){}},150)});

/* ===== فقرة «بصفة مستعجلة» فى دفع ٧ لسنة ٢٠٠٠ ===== */
var P4='ولا ينال من ذلك أن طلبات{h} الختامية تضمنت الحكم بصفة مستعجلة إلغاء القرار المطعون فيه ، إذ إن حقيقة طلبات{h} هى طلبات موضوعية خلت من طلب وقف التنفيذ ، والمحكمة الإدارية العليا قد استقرت في أحكامها على أن طلب {P} الحكم بصفة مستعجلة لا يغني عن طلب وقف التنفيذ صراحة ، حيث إن طلب {P} في ختام دعوا{h} الحكم بصفة مستعجلة ليس إلا حثاً للمحكمة على سرعة الفصل في القضية ، ومن ثم يكون دفعنا الماثل قد جاء متفقاً وصحيح الواقع والقانون .';
var KEY='ولا ينال من ذلك أن طلبات';
function p4(c){try{return ENG.fill(P4,c.g)}catch(_){return P4}}
function urgApp(A,c){A=(A||[]).slice();if(!A.length)return A;if(A.join(' ').indexOf(KEY)>=0)return A;
 var L=A.length-1,x=String(A[L]);
 x=x.replace(/\s*[،,]?\s*(?:و?من\s*ثم|مما)\s+يكون(?:\s+معه)?\s+دفعنا\s+الماثل\s+قد\s+جاء\s+متفق\S*\s+وصحيح\s+الواقع\s+والقانون\s*\.?\s*$/,' .');
 var sp=x.indexOf('، وإذ خلت الأوراق');if(sp>0)A.splice(L,1,x.slice(0,sp).replace(/\s+$/,'')+' ،',x.slice(sp+2).trim());else A[L]=x;
 A.push(p4(c));return A}
var oA=ENG.app;ENG.app=function(c,k){var A=oA.apply(this,arguments);
 try{if(k==='لجنة'&&c&&c.urg7)A=urgApp(A,c);if(k==='وكالة'&&c&&isFem(c.lawyer))A=A.map(fem)}catch(e){console.warn('٣٫٣٢',e)}return A};
var U=$('urg7');
function urgAuto(){var c=window.__ctx(),t=nr(c.requests);if(!/بصف[ةه]\s*(مستعجل|عاجل)/.test(t))return false;
 var m=c.reg&&window.__regMode?window.__regMode(c):(/(وقف|ايقاف)\s*(ال)?تنفيذ/.test(t)?'waqf':'ilgha');return m==='ilgha'}
function revTa(){return document.querySelector('#review textarea[data-k="لجنة"]')}
function syncRev(){var ta=revTa();if(!ta)return;var c=window.__ctx();try{c.defs=window.__chosen()}catch(_){}
 c.urg7=false;var A0=ENG.app(c,'لجنة').join('\n');c.urg7=true;var A1=ENG.app(c,'لجنة').join('\n');var v=ta.value.trim();
 if(U.checked){if(v===A0.trim())ta.value=A1;else if(v.indexOf(KEY)<0)ta.value=v+'\n'+p4(c)}
 else{if(v===A1.trim())ta.value=A0;else if(v.indexOf(KEY)>=0)ta.value=v.split('\n').filter(function(l){return l.indexOf(KEY)<0}).join('\n')}}
function setU(on){if(!U||U.checked===on)return;U.checked=on;pxSync();syncRev();try{window.__save&&window.__save()}catch(_){}}
function recalc(){if(!U||U.dataset.man==='1')return;try{setU(urgAuto())}catch(_){}}
function pxSync(){var p=document.getElementById('urg7Px');if(p)p.checked=U.checked}
/* الخيار بيظهر جوه صف دفع ٧ لسنة ٢٠٠٠ */
function place(){var box=$('defs');if(!box||!U)return;if(box.querySelector('#urg7Px'))return;
 var row=null;box.querySelectorAll('.def b').forEach(function(b){if(b.textContent.trim()==='٧ لسنة ٢٠٠٠')row=b.closest('.def')});if(!row)return;
 var l=document.createElement('label');l.style.cssText='display:flex;gap:6px;align-items:center;flex:1 1 100%;margin-top:4px;font-size:.92em;color:#1d5a8a';
 l.innerHTML='<input type="checkbox" id="urg7Px" style="width:auto"><span>فقرة «بصفة مستعجلة» (المدعى طلب الإلغاء بصفة مستعجلة ومطلبش وقف تنفيذ)</span>';
 row.appendChild(l);try{row.style.flexWrap='wrap'}catch(_){}
 var px=l.querySelector('input');px.checked=U.checked;px.addEventListener('click',function(e){e.stopPropagation()});
 px.addEventListener('change',function(e){e.stopPropagation();U.dataset.man='1';U.checked=px.checked;syncRev();try{window.__save&&window.__save()}catch(_){}})}
if(U){U.addEventListener('change',function(){U.dataset.man='1';pxSync();syncRev()});
 var D=$('defs');if(D){new MutationObserver(place).observe(D,{childList:true});place()}
 ['requests','reqMode','type','regCases'].forEach(function(id){var e=$(id);if(e){e.addEventListener('input',recalc);e.addEventListener('change',recalc)}});
 var hadKey=false;try{hadKey=Object.prototype.hasOwnProperty.call(JSON.parse(localStorage.getItem('naib_last')||'{}'),'urg7')}catch(_){}
 if(!hadKey)setTimeout(recalc,600);
 /* لو حد (المذكرات المحفوظة) غيّر القيمة من غير ما يدوس */
 setInterval(pxSync,1000)}

/* ===== سند الوكالة للمحامية ===== */
var LG=$('lawyerG');
function isFem(name){var g=LG?LG.value:'auto';if(g==='f')return true;if(g==='m')return false;
 var s=String(name||'').trim();if(!s)return false;if(/^(ال)?[اأ]ستاذ[ةه]/.test(s))return true;if(/^(ال)?[اأ]ستاذ\b|^(ال)?[اأ]ستاذ\s|^أ\s*\//.test(s))s=s.replace(/^(ال)?[اأ]ستاذ\s*\/?\s*|^أ\s*\/\s*/,'');
 try{return window.__guessG&&window.__guessG(s)==='f'}catch(_){return false}}
function fem(x){return String(x).replace('أقامها الأستاذ / ','أقامتها الأستاذة / ').replace('الأستاذة / الأستاذة ','الأستاذة / ').replace(/الأستاذة \/ ال?[اأ]ستاذ[ةه]\s*\/?\s*/,'الأستاذة / ')
 .replace(' المحامى موقعة منه بصفته وكيلاً عن',' المحامية موقعة منها بصفتها وكيلةً عن').replace('إلا أنه تقاعس عن تقديم سند وكالته','إلا أنها تقاعست عن تقديم سند وكالتها')
 .replace('فليس لهذا المحامى المطالبة','فليس لهذه المحامية المطالبة').replace('أو أن يحل محله','أو أن تحل محله').replace('بتنصيب نفسه مكانه','بتنصيب نفسها مكانه')}
function wakRev(){var ta=document.querySelector('#review textarea[data-k="وكالة"]');if(!ta)return;var c=window.__ctx();try{c.defs=window.__chosen()}catch(_){}
 var f=isFem(c.lawyer),v=ta.value;var nv=f?v.split('\n').map(fem).join('\n'):v;
 if(!f){var A=ENG.app(c,'وكالة').join('\n');var F=A.split('\n').map(fem).join('\n');if(v.trim()===F.trim())nv=A}
 if(nv!==v)ta.value=nv}
if(LG){LG.addEventListener('change',wakRev);var lw=$('lawyer');if(lw)lw.addEventListener('change',wakRev)}

/* ===== مذكرة جديدة ===== */
var nm=window.__newMemo;window.__newMemo=function(){try{nm&&nm.apply(this,arguments)}catch(e){console.error(e)}
 try{if(rn)rn.value='auto';if(LG)LG.value='auto';if(U){U.checked=false;delete U.dataset.man;pxSync()}}catch(_){}};

/* ===== رقم النسخة ===== */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٣٢',e)}})();
