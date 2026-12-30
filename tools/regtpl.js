/* التسجيل الجنائي ٢٫٤٦–٢٫٤٨ (ملف الدفوع + ملف القوالب + قواعد البرنامج على نص الزميل): «قالب مذكرة بشكلك» — ترفع مذكرة Word لنوع، والمذكرات الجديدة من النوع ده تطلع بنفس شكلها ونصوصها.
   البرنامج بيغيّر بس: رقم الدعوى والسنة، اسم المدعي، تاريخ الجلسة، فقرات الوقائع، وفقرات التطبيق. الباقي زي ما هو. */
(function(){try{
if(!window.ENG||!document.getElementById('gen'))return;
var $=function(i){return document.getElementById(i)},E=window.ENG,AR='٠١٢٣٤٥٦٧٨٩';
var toAr=function(x){return String(x==null?'':x).replace(/[0-9]/g,function(d){return AR[d]})};
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')};
var dec=function(s){return String(s).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&')};
var N=function(t){return String(t||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim()};
var PRE=/<w:p[ >](?:(?!<w:p[ >])[\s\S])*?<\/w:p>/g;
var ptx=function(p){var s='';p.replace(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g,function(m,t){s+=dec(t)});return s};
var RX={
 facts:/^["“”«»(\s]*(?:الوقائع|الواقعات|وقائع الدعوي|الموضوع\s*[:：]?\s*$)/,
 def:/^["“”«»(\s]*(?:الدفاع|الدفوع|دفاع الحكومه|دفاع الدوله|دفاع الهيئه)/,
 end:/^["“”«»(\s]*(?:بناء\s*عليه|بناءا\s*عليه|لهذه الاسباب|لكل ما تقدم|لذلك\s*[:؛-]*$)/,
 sec:/^[-–*\s]*(?:اصليا|اولا|ثانيا|ثالثا|رابعا|خامسا|سادسا|سابعا|ثامنا|تاسعا|عاشرا|احتياطيا|ومن\s*باب\s*الاحتياط|من\s*باب\s*الاحتياط|وعلي\s*سبيل\s*الاحتياط|علي\s*سبيل\s*الاحتياط|نطلب\s*الحكم)/,
 app:/^[^\u0621-\u064A]*(?:و\s*)?(?:علي\s+هدي\s+(?:ما|ذلك)|لما\s+كان\s+(?:ذلك|ما\s+تقدم|الثابت|البين|المستقر)|تطبيقا?\s+(?:لما|علي\s+ما|لذلك|علي\s+ذلك)|هديا?\s+(?:بما|لما|علي\s+ما)|بتطبيق\s+(?:ما\s+تقدم|ذلك)|بانزال\s+(?:ما\s+تقدم|ذلك)|بالبناء\s+علي\s+ما\s+تقدم|(?:من\s+)?حيث\s+(?:ان[هه]?\s+)?(?:و\s*)?ب?تطبيق)/,
 num:/(?:الدعوي|الطعن)\s*رقم/,
 pl:/^[(\s]*(?:ال)?مدع(?:ي|يه|يان|يين|ون|ين|يات)?[\s)]*$|(?:المقامه|المقدمه|مقامه|مقدمه|المرفوعه)\s+من|^(?:ال)?مدع(?:ي|يه|يان|يين|ون|ين|يات)\s*[:：]/,
 ses:/جلس/};
var DT=/[\d٠-٩]{1,2}[\s\u200e\u200f]*[\/\-.][\s\u200e\u200f]*[\d٠-٩]{1,2}[\s\u200e\u200f]*[\/\-.][\s\u200e\u200f]*[\d٠-٩]{2,4}/;
var DT2=/(?:[\d٠-٩]{1,2}[\s\u200e\u200f]*)?\/[\s\u200e\u200f]*[\d٠-٩]{0,2}[\s\u200e\u200f]*\/[\s\u200e\u200f]*[\d٠-٩]{2,4}/;
function paras(x){var P=[];x.replace(PRE,function(m,i){P.push({x:m,i:i,t:ptx(m),n:N(ptx(m))});return m});return P}
function nonE(p){return !!p.n}
/* تحليل القالب: أماكن الوقائع والتطبيقات والرأس */
function scan(x){var P=paras(x),r={P:P,miss:[],note:[],apps:[]};
 var fi=-1,di=-1,ei=-1,k;
 for(k=0;k<P.length;k++)if(P[k].n.length<40&&RX.facts.test(P[k].n)){fi=k;break}
 for(k=fi+1;fi>=0&&k<P.length;k++)if(P[k].n.length<40&&RX.def.test(P[k].n)){di=k;break}
 for(k=P.length-1;k>(di>=0?di:fi);k--)if(P[k].n.length<40&&RX.end.test(P[k].n)){ei=k;break}
 if(ei<0&&di>=0)for(k=di+1;k<P.length;k++)if(P[k].n.length<40&&RX.end.test(P[k].n)){ei=k;break}
 r.fi=fi;r.di=di;r.ei=ei;
 if(fi<0)r.miss.push('لم أجد عنوان «الوقائع» — اكتب كلمة «الوقائع» وحدها في سطر قبل الوقائع.');
 else if(di<0)r.miss.push('لم أجد عنوان «الدفاع» — اكتب كلمة «الدفاع» وحدها في سطر بعد آخر الوقائع.');
 else{var a=fi+1,b=di-1;while(a<di&&!nonE(P[a]))a++;while(b>fi&&!nonE(P[b]))b--;
  if(a>b)r.miss.push('لا توجد فقرات بين «الوقائع» و«الدفاع» — اكتب فقرة الوقائع بينهما.');else{r.fa=a;r.fb=b}}
 if(di>=0&&ei<0)r.miss.push('لم أجد «بناء عليه» — اكتبها وحدها في سطر قبل الطلبات الختامية.');
 if(di>=0&&ei>di){var secs=[],s=di+1;for(k=di+1;k<=ei;k++)if(k===ei||RX.sec.test(P[k].n)){if(k>s)secs.push([s,k]);s=k}
  secs.forEach(function(q){var last=-1;for(var j=q[0];j<q[1];j++)if(RX.app.test(P[j].n))last=j;if(last<0)return;var e=q[1]-1;while(e>last&&!nonE(P[e]))e--;r.apps.push([last,e,P[q[0]].n])});
}
 r.ni=P.findIndex(function(p){return RX.num.test(p.n)&&/[\d٠-٩]/.test(p.t)&&/سن/.test(p.n)});
 r.pi=P.findIndex(function(p,i){return (fi<0||i<fi)&&RX.pl.test(p.n)});
 r.si=P.findIndex(function(p,i){return (fi<0||i<fi)&&RX.ses.test(p.n)&&DT2.test(p.t)});
 if(r.ni<0)r.note.push('لم أجد رقم الدعوى — لو عايزه يتكتب، اكتب سطر «الدعوى رقم ١ لسنة ١ ق».');
 if(r.pi<0)r.note.push('لم أجد اسم المدعي — لو عايزه يتكتب، اكتب سطر «المقامة من : الاسم».');
 if(r.si<0)r.note.push('لم أجد تاريخ الجلسة — لو عايزه يتكتب، اكتب سطر «جلسة ١ / ١ / ٢٠٢٧».');
 return r}
/* استبدال نص داخل فقرة مع الحفاظ على تنسيق الحروف */
function repl(p,re,val){var T=[];p.replace(/(<w:t(?:\s[^>]*)?>)([^<]*)(<\/w:t>)/g,function(m,o,t,c,i){T.push({i:i,l:m.length,t:dec(t)});return m});
 var full=T.map(function(z){return z.t}).join(''),m=re.exec(full);if(!m)return p;
 var a=m.index,b=m.index+m[0].length,pos=0,put=false;if(a===b)return p;
 T.forEach(function(z){var s=pos,e=pos+z.t.length;pos=e;z.n=z.t;if(e<=a||s>=b)return;
  var pre=a>s?z.t.slice(0,a-s):'',post=b<e?z.t.slice(b-s):'';if(!put){z.n=pre+val+post;put=true}else z.n=pre+post;z.ch=1});
 if(!put){return p}
 for(var k=T.length-1;k>=0;k--){var z=T[k];if(!z.ch)continue;p=p.slice(0,z.i)+'<w:t xml:space="preserve">'+esc(z.n)+'</w:t>'+p.slice(z.i+z.l)}
 return p}
function mkPara(base,text){var pp=(base.match(/<w:pPr>[\s\S]*?<\/w:pPr>/)||[''])[0].replace(/<w:sectPr[\s\S]*?<\/w:sectPr>/,''),r=(base.match(/<w:r[ >](?:(?!<\/w:r>)[\s\S])*?<w:t[ >][\s\S]*?<\/w:r>/)||[''])[0],rp=(r.match(/<w:rPr>[\s\S]*?<\/w:rPr>/)||[''])[0].replace(/<w:highlight [^>]*\/>/,'');
 var op=(base.match(/^<w:p(?:\s[^>]*)?>/)||['<w:p>'])[0].replace(/\s+w14:paraId="[^"]*"|\s+w14:textId="[^"]*"/g,'');
 return op+pp+(text?'<w:r>'+rp+'<w:t xml:space="preserve">'+esc(text)+'</w:t></w:r>':'')+'</w:p>'}
/* نصوص المذكرة من البرنامج: الوقائع والتطبيقات */
function pieces(ps){var T=function(p){return (p.r||[]).map(function(s){return s[0]}).join('')},nT=function(p){return N(T(p))};
 var fi=ps.findIndex(function(p){return /^"?\s*الواقعات/.test(nT(p).replace(/\s/g,''))||/الواقع/.test(nT(p))&&nT(p).length<30}),
  di=ps.findIndex(function(p,i){return i>fi&&/^الدفاع/.test(nT(p).replace(/\s/g,''))}),
  bi=ps.findIndex(function(p,i){return i>di&&/^بناءعليه/.test(nT(p).replace(/\s/g,''))});
 var facts=ps.slice(fi+1,di).map(T);while(facts.length&&!facts[0].trim())facts.shift();while(facts.length&&!facts[facts.length-1].trim())facts.pop();
 var H=[];for(var i=di+1;i<bi;i++){var p=ps[i];if(p.kn&&p.r&&p.r.length===1&&p.r[0][4])H.push(i)}
 var heads=H.map(function(h){return N(T(ps[h]))});
 var apps=H.map(function(h,j){var e=j+1<H.length?H[j+1]:bi,k=e-1;while(k>h&&!T(ps[k]).trim())k--;var A=[];while(k>h&&T(ps[k]).trim()){A.unshift(T(ps[k]));k--}return A});
 return {facts:facts,apps:apps,heads:heads}}
/* كل تطبيق في القالب يتربط بدفع البرنامج اللي عنوانه شبهه (ولو مفيش شبه: بالترتيب) */
var STOP={'الدفع':1,'الدعوي':1,'بعدم':1,'عدم':1,'قبول':1,'الحكم':1,'نطلب':1,'اولا':1,'ثانيا':1,'ثالثا':1,'رابعا':1,'خامسا':1,'سادسا':1,'احتياطيا':1,'باب':1,'الاحتياط':1,'سبيل':1,'علي':1,'لسنه':1,'رقم':1,'ومن':1,'وعلي':1,'الكلي':1,'الجزئي':1,'اصليا':1};
function toks(t){var o={};N(t).replace(/[^\u0621-\u064A0-9٠-٩ ]/g,' ').split(' ').forEach(function(w){if(!w||STOP[w])return;var b=w.replace(/^(?:و|ف)?(?:بال|لل|ال|ب|ل)/,'');if(b.length>=3||/[0-9٠-٩]/.test(b))o[b]=1});return o}
function match(th,ph){var n=th.length,map=new Array(n),used={},S=[];th.forEach(function(a,i){var A=toks(a);ph.forEach(function(b,j){var B=toks(b),sc=0;Object.keys(A).forEach(function(w){if(B[w])sc++});if(sc)S.push([sc,i,j])})});
 S.sort(function(a,b){return b[0]-a[0]});S.forEach(function(x){if(map[x[1]]==null&&!used[x[2]]){map[x[1]]=x[2];used[x[2]]=1}});
 var free=ph.map(function(_,j){return j}).filter(function(j){return !used[j]});for(var i=0;i<n;i++)if(map[i]==null)map[i]=free.shift();return map}
var ORDN=['أولاً','ثانياً','ثالثاً','رابعاً','خامساً','سادساً','سابعاً','ثامناً','تاسعاً','عاشراً','حادي عشر','ثاني عشر'];
var ORDX=/^[\s"“«(]*(?:(?:أ|ا)ولا|ثانيا|ثالثا|رابعا|خامسا|سادسا|سابعا|ثامنا|تاسعا|عاشرا|حادي عشر|ثاني عشر)[ًٌ]?\s*[:：\-–ـ]*\s*/;
/* ===== ٢٫٤٨: قواعد البرنامج على نص الزميل ===== */
var AL='[\\u0621-\\u064A]',NB='(?<!'+AL+')',NA='(?!'+AL+')';
var fx=function(f){return f.replace(/ة/g,'[ةه]').replace(/ي(?=$|\s)/g,'[يى]').replace(/[إأا](?=ل?[ء-ي])/g,function(m,i){return i===0?'[إأا]':m})};
/* كل جزء من الفقرة: [بداية,نهاية,نص جديد] — والتنسيق يفضل زي ما هو */
function editP(p,ed){if(!ed.length)return p;ed=ed.slice().sort(function(a,b){return a[0]-b[0]});
 var T=[];p.replace(/(<w:t(?:\s[^>]*)?>)([^<]*)(<\/w:t>)/g,function(m,o,t,c,i){T.push({i:i,l:m.length,t:dec(t),n:''});return m});
 var R=[],full='';T.forEach(function(z,r){for(var q=0;q<z.t.length;q++)R.push(r);full+=z.t});
 var j=0,k=0;while(j<full.length){while(k<ed.length&&ed[k][0]<j)k++;if(k<ed.length&&ed[k][0]===j){T[R[j]].n+=ed[k][2];j=ed[k][1];k++;continue}T[R[j]].n+=full[j];j++}
 for(var q=T.length-1;q>=0;q--){var z=T[q];if(z.n===z.t)continue;p=p.slice(0,z.i)+'<w:t xml:space="preserve">'+esc(z.n)+'</w:t>'+p.slice(z.i+z.l)}
 return p}
var PF=[['المدعي','المدعية','المدعيان','المدعون','المدعيتان','المدعيات'],['المدعي','المدعية','المدعيين','المدعين','المدعيتين','المدعيات']];
var VF=[['ذكره','ذكرته','ذكره','ذكره','ذكرته','ذكرته'],['أورده','أوردته','أورده','أورده','أوردته','أوردته'],['أقام','أقامت','أقام','أقام','أقامت','أقامت'],['يبتغي','تبتغي','يبتغي','يبتغي','تبتغي','تبتغي'],['يطلب','تطلب','يطلب','يطلب','تطلب','تطلب'],['لم يقدم','لم تقدم','لم يقدم','لم يقدم','لم تقدم','لم تقدم'],['كان','كانت','كان','كان','كانت','كانت'],['لم يتقدم','لم تتقدم','لم يتقدم','لم يتقدم','لم تتقدم','لم تتقدم']];
var SF=[['أقام','أقامت','أقاما','أقاموا','أقامتا','أقمن'],['وطلب','وطلبت','وطلبا','وطلبوا','وطلبتا','وطلبن'],['يطلب','تطلب','يطلبان','يطلبون','تطلبان','يطلبن'],['يبتغي','تبتغي','يبتغيان','يبتغون','تبتغيان','يبتغين'],['لم يقدم','لم تقدم','لم يقدما','لم يقدموا','لم تقدما','لم يقدمن'],['لم يتقدم','لم تتقدم','لم يتقدما','لم يتقدموا','لم تتقدما','لم يتقدمن'],['تقدم','تقدمت','تقدما','تقدموا','تقدمتا','تقدمن'],['كان','كانت','كانا','كانوا','كانتا','كن'],['عجز','عجزت','عجزا','عجزوا','عجزتا','عجزن']];
var HS=['ه','ها','هما','هم','هما','هن'],HN=['دعوا','بيانات','حقوق','حريت','طلبات','أحقيت','حق','اسم','تمتع','منح','إقامت','جنسيت','والدت','والد','قيد','حرمان','ذوي','صالح','صحيفة دعوا','نجل','موكل'];
var NOUN=new RegExp(NB+'([وف]?)(بال|كال|ال|لل)مدع(يتان|يتين|يات|يين|يان|ية|يه|ين|ون|ي|ى|ة)'+NA+'(?!\\s+عل[يى]ه(?:م|ما)?'+NA+')','g');
function sfx(s){return /^يت(?:ان|ين)$/.test(s)?4:s==='يات'?5:/^(?:ي|ى)$/.test(s)?0:/^(?:ية|يه|ة)$/.test(s)?1:/^(?:يان|يين|يتان)$/.test(s)?2:3}
var Q3=[['القضية المقيدة','القضيتين المقيدتين','القضايا المقيدة'],['القضية الواردة','القضيتين الواردتين','القضايا الواردة'],['القضية المبينة','القضيتين المبينتين','القضايا المبينة'],['القضية المسجلة','القضيتين المسجلتين','القضايا المسجلة'],['القضية سالفة البيان','القضيتين سالفتي البيان','القضايا سالفة البيان'],['القضية المشار إليها','القضيتين المشار إليهما','القضايا المشار إليها'],['القضية المذكورة','القضيتين المذكورتين','القضايا المذكورة'],['تلك القضية','هاتين القضيتين','تلك القضايا'],['هذه القضية','هاتين القضيتين','هذه القضايا'],['القضية','القضيتين','القضايا']];
function qrx(f){var a=f.split(' '),h=a[0],t=a.slice(1).map(fx).join('\\s+');
 var hh=/^ال/.test(h)?'([وف]?[بك]?)(?:ال|(?<=ل)ل)'+fx(h.slice(2)):'([وف]?)'+fx(h);return new RegExp(NB+hh+(t?'\\s+'+t:'')+NA,'g')}
function isQuote(t){t=t.trim();return /^["“”«(]|^\*+\s*["“«(]?\s*(?:حكم|الطعن|المحكمه|المحكمة)/.test(t)||/عليا/.test(t)&&/جلس/.test(t)&&/طعن/.test(t)}
/* يعرف صيغة الزميل (مذكر/مؤنث/مثنى/جمع، وعدد القضايا) من نصه كله */
function srcOf(txt){var g=[0,0,0,0,0,0],q=[0,0,0],m;NOUN.lastIndex=0;while((m=NOUN.exec(txt)))g[sfx(m[3])]++;
 Q3.forEach(function(r){r.forEach(function(f,i){var re=qrx(f);while(re.exec(txt))q[i]++})});
 var gi=g.indexOf(Math.max.apply(null,g)),qi=q.indexOf(Math.max.apply(null,q));return {g:Math.max.apply(null,g)?gi:0,q:Math.max.apply(null,q)?qi:-1}}
function ctxOf(c){var reg=!!(window.__isReg&&window.__isReg(c.type)),n=0,md='';
 if(reg){try{n=window.__regCount(c)}catch(e){n=0}try{md=window.__regREQ(c)||''}catch(e){}}
 else if(!(E.TYPES[c.type]||{}).nat){var r=String(c.requests||''),w=/وقف\s*(ال)?تنفيذ/.test(r),l=/[إا]لغاء/.test(r);md=w&&l?'بوقف تنفيذ ثم إلغاء':l?'بإلغاء':w?'بوقف تنفيذ':''}
 return {g:E.gi(c.g),reg:reg,n:n?(n>=3?2:n-1):-1,md:md}}
function rules(p,cx,src){var t=ptx(p);if(!t.trim()||isQuote(t))return p;var ed,m,re;
 if(src.g!==cx.g){ed=[];NOUN.lastIndex=0;while((m=NOUN.exec(t))){if(sfx(m[3])!==src.g)continue;var pn=/^(?:بال|لل|كال)$/.test(m[2])?1:0,w=PF[pn][cx.g].slice(2);ed.push([m.index,m.index+m[0].length,m[1]+m[2]+w])}p=editP(p,ed);t=ptx(p);
  ed=[];SF.forEach(function(r){re=new RegExp('(?<=مدع(?:يتان|يتين|يات|يين|يان|ية|يه|ين|ون|ي|ى|ة)\\s+(?:قد\\s+)?)([وف]?)'+r[src.g]+NA,'g');while((m=re.exec(t)))ed.push([m.index,m.index+m[0].length,m[1]+r[cx.g]])});p=editP(p,ed);t=ptx(p);
  ed=[];VF.forEach(function(r){re=new RegExp(NB+'([وف]?)'+r[src.g]+'(?=\\s+(?:ال|لل)مدع)','g');while((m=re.exec(t)))ed.push([m.index,m.index+m[0].length,m[1]+r[cx.g]])});p=editP(p,ed);t=ptx(p);
  ed=[];HN.forEach(function(s){re=new RegExp(NB+'([وفبلك]{0,2})('+fx(s)+')'+HS[src.g]+NA,'g');while((m=re.exec(t)))ed.push([m.index,m.index+m[0].length,m[1]+m[2]+HS[cx.g]])});p=editP(p,ed);t=ptx(p)}
 if(cx.n>=0&&src.q>=0&&src.q!==cx.n){ed=[];var used=[];Q3.forEach(function(r){re=qrx(r[src.q]);while((m=re.exec(t))){var a=m.index,b=a+m[0].length;if(used.some(function(u){return a<u[1]&&b>u[0]}))continue;used.push([a,b]);ed.push([a,b,m[1]+r[cx.n]])}});p=editP(p,ed);t=ptx(p)}
 if(cx.g>=2){ed=[];re=/(?<=(?:^|\s)(?:إن|أن|ان|ٍإن|من|عن|على|علي|إلى|الى|حرية|حق|اسم|بين|ضد|قبل|مطاعن|إجابة|لإجابة)\s+)(ال)?مدع(ون|يان|يتان)(?![\u0621-\u064A])/g;while((m=re.exec(t)))ed.push([m.index,m.index+m[0].length,(m[1]||'')+(m[2]==='ون'?'مدعين':m[2]==='يان'?'مدعيين':'مدعيتين')]);p=editP(p,ed);t=ptx(p)}
 if(cx.md){ed=[];re=/(?<![\u0621-\u064A])ب(?:وقف\s+(?:ال)?تنفيذ(?:\s+(?:ثم\s+|و\s*)(?:ب)?[إا]لغاء)?|[إا]لغاء)(?=\s+(?:ال)?قرار(?!ات))/g;while((m=re.exec(t)))if(m[0]!==cx.md)ed.push([m.index,m.index+m[0].length,cx.md]);p=editP(p,ed)}
 return p}
/* نوع الدفع من عنوانه (عشان البرنامج يختار ويرتب زي مذكراتك) */
var KEYS=[['اقتران',/اقتران/],['بطلان',/بطلان/],['صفة عليه',/علي\s+غير\s+ذ[يى]?\s*صفه/],['وكالة',/(?:سند|عدم\s+تقديم)\s+(?:ال)?وكال/],['صفة',/(?:من\s+)?غير\s+ذ[يى]?\s*صفه|انتفاء\s+الصفه/],['سابقة فصل',/سابق[هة]\s+الفصل|عدم\s+جواز\s+نظر/],['تعليقى',/تعليقي/],['ولائى',/ولائي|عدم\s+اختصاص/],['لجنة',/(?:7|٧)\s+لسنه\s+(?:2000|٢٠٠٠)|لجان?\s+التوفيق|لجنه\s+التوفيق|الطريق\s+الذي\s+رسمه/],['ميعاد',/الميعاد|المواعيد/],['مصلحة',/المصلحه/],['انتفاء',/انتفاء\s+القرار|لانتفاء|انتفاء/],['رفض',/رفض/]];
function keyOf(t){t=N(t);for(var i=0;i<KEYS.length;i++)if(KEYS[i][1].test(t))return KEYS[i][0];return ''}
var PRF=['أصليا : ','احتياطياً : ','على سبيل الاحتياط : ','ومن باب الاحتياط الكلى : '],PRB=['اصليا : ','احتياطيا : ','على سبيل الاحتياط : ','ومن باب الاحتياط الكلى : '];
function pref(L,i,n){if(i<2)return L[i];if(n>=4&&i===n-1)return L[3];return i===2?L[2]:L[3].replace(' الكلى','')}
var PRX=/^\s*(?:(?:أ|ا)صلي[اًا]*|احتياطي[اًا]*|(?:و\s*)?(?:عل[يى]\s+سبيل\s+الاحتياط|من\s+باب\s+الاحتياط)(?:\s+(?:الكل[يى]|الشامل|البعيد|الابعد|الأبعد))*)\s*[:：\-–]+\s*/;
/* نصوص البرنامج لكل دفع اختاره (العنوان والنص القانوني والتطبيق) وطلبات «بناء عليه» */
function progDefs(ps,c){var T=function(p){return (p.r||[]).map(function(s){return s[0]}).join('')},nT=function(p){return N(T(p)).replace(/\s/g,'')};
 var di=ps.findIndex(function(p){return /^الدفاع/.test(nT(p))}),bi=ps.findIndex(function(p,i){return i>di&&/^بناءعليه/.test(nT(p))});if(bi<0)bi=ps.length;
 var H=[];for(var i=di+1;i<bi;i++){var p=ps[i];if(p.kn&&p.r&&p.r.length===1&&p.r[0][4])H.push(i)}
 var D={},ks=c.defs||[];H.forEach(function(h,j){var e=j+1<H.length?H[j+1]:bi,k=e-1;while(k>h&&!T(ps[k]).trim())k--;var A=[];while(k>h&&T(ps[k]).trim()){A.unshift(T(ps[k]));k--}
  var L=[];for(var q=h+1;q<=k;q++)L.push(T(ps[q]));while(L.length&&!L[L.length-1].trim())L.pop();while(L.length&&!L[0].trim())L.shift();
  if(ks[j])D[ks[j]]={h:T(ps[h]).replace(PRX,'').replace(ORDX,'').trim(),L:L,A:A}});
 var bl={},q=bi+1;while(q<ps.length&&!/^نطلبالحكم/.test(nT(ps[q])))q++;q++;var j=0;while(q<ps.length&&T(ps[q]).trim()&&j<ks.length){/* ٢٫٩٢: «صفة عليه» و«رفض» بيتكتبوا أولاً/ثانياً تحت عنوان واحد — سطر العنوان لوحده وسطر «مع إلزام» مش دفع */var bz=T(ps[q]).replace(/^\s*[^:：]{3,40}[:：]\s*$/,'').replace(PRX,'').replace(ORDX,'').replace(/\s*مع\s+إلزام[\s\S]*$/,'').replace(/\s*[.،]\s*$/,'').replace(/[\s:：\-–]+$/,'').trim();q++;if(!bz)continue;bl[ks[j]]=bz;j++}
 return {D:D,bl:bl}}
/* دفع الزميل: العنوان + النص القانوني + التطبيق (بيبدأ بعد آخر حكم بأي صيغة «ولما كان ذلك» …) */
function splitDef(d){var x=d.x,a=-1,b=-1;if(d.a)b=d.a;else for(var j=1;j<x.length;j++){var t=ptx(x[j]),n=N(t);if(RX.app.test(n)&&!isQuote(t)){a=j;if(/مدع/.test(n)){b=j;break}}}if(b>0)a=b;
 var L=x.slice(1,a>0?a:x.length),A=a>0?x.slice(a):[];while(L.length&&!ptx(L[L.length-1]).trim())L.pop();while(A.length&&!ptx(A[A.length-1]).trim())A.pop();
 return {raw:!!d.a,h:x[0],L:L,A:A,ab:a>0?x[a]:null,lb:L.filter(function(p){return ptx(p).trim()})[0]||null}}
function setHead(h,pre){var T=[];h.replace(/(<w:t(?:\s[^>]*)?>)([^<]*)(<\/w:t>)/g,function(m,o,t,c,ix){T.push({i:ix,l:m.length,t:dec(t)});return m});
 var full=T.map(function(z){return z.t}).join(''),m=ORDX.exec(full)||PRX.exec(full)||/^[-–*\s]+/.exec(full),cut=m?m[0].length:0,left=cut,first=true;
 T.forEach(function(z){var k=Math.min(left,z.t.length);left-=k;z.n=z.t.slice(k);if(first&&(z.n.trim()||z===T[T.length-1])){z.n=pre+z.n;first=false}});
 for(var k=T.length-1;k>=0;k--){var z=T[k];if(z.n===z.t)continue;h=h.slice(0,z.i)+'<w:t xml:space="preserve">'+esc(z.n)+'</w:t>'+h.slice(z.i+z.l)}return h}
/* دفوع القالب نفسه (لو مفيش ملف دفوع): كل قسم يبدأ بـ «أولاً/أصلياً/احتياطياً…» أو بعنوان بخط عريض */
var HSH=/^[-–*\s]*(?:(?:ن)?دفع\s|الدفع|ب(?:عدم|رفض|بطلان|انتفاء|سقوط)|عدم\s|رفض\s|انتفاء\s|بطلان\s)/;
function tplDefs(P,a,b){var S=[];for(var k=a;k<b;k++){var n=P[k].n;if(!n)continue;if(/^[-–*\s]*نطلب\s*الحكم/.test(n)&&n.length<25)continue;var rs=N(P[k].t.replace(/\u0640/g,'').replace(/^[-–*\s]+/,'').replace(ORDX,'').replace(PRX,''));if(n.length<160&&HSH.test(rs)&&(RX.sec.test(n)||isHead(P[k].x)))S.push(k)}
 return S.map(function(s,i){var e=i+1<S.length?S[i+1]:b,x=P.slice(s,e).map(function(p){return p.x});while(x.length>1&&!ptx(x[x.length-1]).trim())x.pop();return {t:P[s].t.replace(/\u0640/g,'').replace(/^[-–*\s]+/,'').replace(ORDX,'').replace(PRX,'').replace(/[\s:：\-–]+$/,'').trim(),x:x}}).filter(function(d){return d.x.length>1})}
/* ٢٫٥٢: أرقام القضايا في تطبيق الزميل تتبدل بقضايا الدعوى (الأولى بالأولى…، والأخيرة تاخد الباقي) */
var CRX=/(?:ال)?(?:قضي[ةه]|قضيت[اي]ن|قضايا|جنح[ةه]|جناي[ةه])\s+(?:رقم|رقمي|أرقام|ارقام)\s+[\d٠-٩]+\s+لسن[ةه]\s+[\d٠-٩]+(?:\s+(?:جنح|جنايات|جناية|جنحة|مخالفات|إداري|اداري)(?:\s+(?!و|والمقيد|والمقيدة|وقضي|وعارض|المقيد)[^\s،,.:؛()\-–]+){0,3})?/g;
function caseRefs(p,c,from){var L=[];try{L=JSON.parse(c.regCases||'[]').map(function(z){return String(z&&z.t||'').trim()}).filter(Boolean)}catch(e){}
 if(!L.length)return {p:p,n:from};var t=ptx(p),ed=[],m,i=from;CRX.lastIndex=0;var ms=[];while((m=CRX.exec(t)))ms.push(m);
 ms.forEach(function(m,k){if(i>=L.length)return;var last=k===ms.length-1,r=last?L.slice(i).join('، '):L[i];if(last)i=L.length;else i++;ed.push([m.index,m.index+m[0].length,toAr(r)])});
 return {p:ed.length?editP(p,ed):p,n:i}}
/* ٢٫٨٨: القضايا وتصرفها من خانة «القضايا» مكان {CASES}، والضمائر {h} و{q} و{qh} */
function casesTxt(c){var L=[];try{L=window.__regCases(c)||[]}catch(e){}if(!L.length)return 'القضية رقم .... لسنة ....';
 return L.map(function(x,i){return (L.length>1?toAr(i+1)+'- ':'')+toAr(x.t)+(x.tf?' ( '+toAr(x.tf).replace(/[\s.،,]+$/,'')+' )':'')}).join(' ، ')}
function s2(c){return toAr(String(c.sifa2Name||'').trim())||'المدعى عليه ....'}
/* ٢٫٩٢: سطور رأس المذكرة في القوالب المدمجة */
function headTok(p,c){var g=E.gi(c.g),V={ROLL:String(c.roll||'').trim()||'         ',NUM:c.num||'....',YEAR:c.year||'....',SES:String(c.session||'').trim()||'    /    /',HPL:(c.hon?c.hon+' / ':E.G&&E.G.hon?E.G.hon[g]:'')+(c.names||'....'),PLK:['مدع','مدعية','مدعيان','مدعون','مدعيتان','مدعيات'][g]};
 return p.replace(/\{(ROLL|NUM|YEAR|SES|HPL|PLK)\}/g,function(m,k){return esc(toAr(V[k]))})}
/* ٢٫٩٥: سقوط العقوبة — تقسيم القضايا حسب «التصرف»: S سقوط، O مفيش عقوبة (انقضاء/براءة/حفظ)، J عقوبة جنحة، G عقوبة جناية، E فاضي أو مش مفهوم */
function lastIx(t,re){var m,k=-1;re.lastIndex=0;while((m=re.exec(t)))k=m.index;return k}
var DEXA='[\\d٠-٩]{1,4}\\s*[\\/\\-]\\s*[\\d٠-٩]{1,2}\\s*[\\/\\-]\\s*[\\d٠-٩]{1,4}',PEN=/حبس|سجن|غرام|مءبد|مؤبد|موبد|اشغال|اعدام/g,SQ=/سقوط\s+(?:حكم\s+)?(?:ال)?عقوب|سقط(?:ت)?\s+(?:ال)?عقوب|عقوب[هة][^،,.]{0,25}سقط/;
function kindTf(tf){var t=N(tf||'').trim();if(!t)return 'E';if(SQ.test(t))return 'S';
 var c=lastIx(t,PEN),o=lastIx(t,/براء|انقضاء|انقضت|حفظ|لا\s*وجه|تصالح|شخص\s+[اآ]خر/g);if(c<0&&o<0)return 'E';if(o>c)return 'O';return /سجن|مءبد|مؤبد|موبد|اشغال|اعدام/.test(t)?'G':'J'}
/* تاريخ قرار السقوط من خانة التصرف: اللي بعد «سقوط» مباشرة، وإلا آخر تاريخ قبلها لو مفيش عقوبة بينهم */
function sqDate(tf){var t=toAr(tf||''),n=N(t);if(n.length!==t.length)n=t;var m=/سق(?:وط|ط)/.exec(n);if(!m)return '';var a=new RegExp('^[^،,.؛]{0,45}?(?:بتاريخ|بجلسة|بجلسه|فى|في|من)\\s*('+DEXA+')').exec(t.slice(m.index));if(a)return a[1].replace(/\s/g,'');
 var b=t.slice(0,m.index),re=new RegExp(DEXA,'g'),k,L=null;while((k=re.exec(b)))L=k;if(!L)return '';PEN.lastIndex=0;return PEN.test(N(b.slice(L.index+L[0].length)))?'':L[0].replace(/\s/g,'')}
function grp(c){var L=[],g={S:[],O:[],J:[],G:[],E:[]};try{L=window.__regCases(c)||[]}catch(e){}L.forEach(function(x,i){g[kindTf(x.tf)].push(i)});
 g.L=L;g.fb=!(g.S.length+g.O.length+g.J.length+g.G.length);if(g.fb)g.S=L.length?L.map(function(_,i){return i}):[0];g.C=g.S.concat(g.J,g.G).sort(function(a,b){return a-b});g.n=Math.max(L.length,1);return g}
function gN(a){return a.length>=3?2:Math.max(a.length-1,0)}
function gRef(g,a){var n=gN(a);if(a.length>=g.n)return ['القضية سالفة البيان','القضيتين سالفتي البيان','القضايا سالفة البيان'][n];
 return ['القضية الواردة بالبند رقم','القضيتين الواردتين بالبندين','القضايا الواردة بالبنود'][n]+' ( '+a.map(function(i){return toAr(i+1)}).join(' – ')+' ) '+['سالفة البيان','سالفتي البيان','سالفة البيان'][n]}
function gTok(k,c){var g=grp(c),x=k.slice(-1),a=g[x];
 if(k[0]==='?')return '';if(k==='LO')return gRef(g,g.O).replace(/^ال/,'لل');if(k==='NO')return ['القضية','القضيتين','القضايا'][gN(g.O)];if(k[0]==='R')return gRef(g,a);if(k[0]==='q')return ['ها','هما','ها'][gN(a)];
 var n=gN(g.S),T=g.S.map(function(i){return g.L[i]?g.L[i].tf||'':''}),hk=!g.fb&&T.every(function(t){return /قض[يى]|حكم/.test(t.slice(Math.max(0,t.search(/سق(?:وط|ط)/)-40)))&&!/قرار/.test(t)});
 if(k==='THS')return (hk?['هذا الحكم','هذين الحكمين','هذه الأحكام']:['هذا القرار','هذين القرارين','هذه القرارات'])[n];
 var D=T.map(sqDate),u=D.filter(function(d,i){return D.indexOf(d)===i}),w=(hk?['حكم','حكمان','أحكام']:['قرار','قراران','قرارات'])[n];
 if(D.some(function(d){return !d}))return w;return u.length===1?w+' بتاريخ '+u[0]:w+(n===1?' بتاريخي ':' بتواريخ ')+D.join(' و ')+' على التوالي'}
/* فقرة تبدأ بـ {?S} تتكتب بس لو فيه قضايا من النوع ده */
function condA(A,c){if(!A.some(function(p){return /^\s*\{\?/.test(ptx(p))}))return A;var g=grp(c);return A.filter(function(p){var m=/^\s*\{\?([A-Z])\}/.exec(ptx(p));return !m||g[m[1]].length})}
function toks2(p,c,cx){var t=ptx(p),ed=[],m,re=/\{(_|CASES|h|q|qh|ms|t|S2|LS2|\?[SOJGC]|R[SJGC]|q[SJG]|LO|NO|DEC|THS)\}/g,n=cx.n>0?cx.n:0;
 while((m=re.exec(t)))ed.push([m.index,m.index+m[0].length,m[1]==='_'?'':m[1]==='CASES'?casesTxt(c):/^(?:\?|R|q[SJG]|LO|NO|DEC|THS)/.test(m[1])?gTok(m[1],c):m[1]==='S2'?s2(c):m[1]==='LS2'?s2(c).replace(/^ال/,'لل').replace(/^(?!لل)/,'ل'):m[1]==='h'?HS[cx.g]:m[1]==='t'?(cx.g===1||cx.g>3?'ت':''):m[1]==='q'?['ها','هما','ها'][n]:m[1]==='ms'?['المسجلة','المسجلتين','المسجلة'][n]:['هي','هما','هي'][n]]);return editP(p,ed)}
/* دفع الزميل لكل مفتاح: اللي مكتوب للنوع ده بالذات قبل العام */
function pickK(L,S,own,c){var b={},sc={};L.forEach(function(d,i){var kk=keyOf(d.t),f=own||!d.ty||d.ty==='*'?1:(d.ty===c.type?2:0);if(kk&&f&&(!b[kk]||f>sc[kk])){b[kk]=S[i];sc[kk]=f}});return b}
/* الدفوع المكتوبة لنوع بعينه (d.a = بداية التطبيق): نصوص القوانين والأحكام المقتبسة ماتتلمسش */
function legX(s,c,cx,src){return s.L.map(function(p){return s.raw&&ptx(p).indexOf('{')<0?p:toks2(rules(p,cx,src),c,cx)})}
function appX(s,c,cx,src){var n=0;return condA(s.A,c).map(function(p){var q=caseRefs(rules(p,cx,src),c,n);n=q.n;/* ٣٫١٧: أرقام فقرات التطبيق هندية دايماً */return toks2(q.p,c,cx).replace(/(<w:t(?:\s[^>]*)?>)([^<]*)(<\/w:t>)/g,function(m,o,t,z){return o+t.replace(/&#?\w+;|[0-9]/g,function(d){return d.length>1?d:toAr(d)})+z})})}
var ln=function(a){return (a||[]).map(function(t){return toAr(t).replace(/\s+/g,' ').trim()}).filter(Boolean)};
/* ٢٫٨٨: تعديل الزميل في خانة التطبيق (أو اللي ثبّته بـ 📌) هو اللي يطلع في المذكرة، بشكل فقراته */
function useEdit(mine,c,k){var W=ln(c.apps&&c.apps[k]),M=mine.map(function(p){return ln([ptx(p)])[0]||''});if(!W.length||W.join('\n')===M.filter(Boolean).join('\n'))return mine;
 if(oApp){var P0=[];try{P0=oApp(c,k)||[]}catch(e){}if(W.join('\n')===ln(P0).join('\n'))return mine;try{var P1=oTxt&&oTxt(P0);if(P1&&W.join('\n')===ln(P1).join('\n'))return mine}catch(e){}}
 var base=mine.filter(function(p){return ptx(p).trim()})[0];return W.map(function(t,i){var j=M.indexOf(t);return j>=0?mine[j]:mkPara(mine[i]&&M[i]?mine[i]:base,t)})}
var oApp=null,oTxt=null;
/* شكل نص البرنامج: أول فقرة عادية (مش تحتها خط) من نصوص الزميل */
function plainL(S){for(var i=0;i<S.length;i++)for(var j=0;j<S[i].L.length;j++){var p=S[i].L[j],t=ptx(p).trim();if(t.length>60&&!/<w:u w:val="(?!none)/.test(p)&&!/<w:highlight|<w:jc w:val="center"/.test(p))return p}return null}
var NOTE=[];
/* ٣٫٧٤: «رفعها على غير ذى صفة» مع الرفض («من غير ذى صفة» دفع لوحده: أصلياً/احتياطياً) ← أولاً / ثانياً تحت درجة واحدة، زي مذكرات «نائب الدولة» */
function grpK(k){return k==='صفة عليه'}
function fill(x,c,ps,cl){var r=scan(x),P=r.P,pc=pieces(ps);NOTE=[];
 if(r.miss.length)throw Error(r.miss[0]);
 var cx=ctxOf(c),ke=r.di;for(var j=r.di+1;j<r.ei;j++){if(/^نطلب\s*الحكم/.test(P[j].n)){ke=j;break}if(RX.sec.test(P[j].n)||RX.app.test(P[j].n))break}
 var own=!cl,L=cl?cl.list:tplDefs(P,ke+1,r.ei),tick=cl?cl.sel:{};
 var src=srcOf(P.map(function(p){return p.t}).join('\n')+'\n'+L.map(function(d){return d.x.map(ptx).join('\n')}).join('\n'));
 var rep={};
 if(r.ni>=0)rep[r.ni]=numRepl(P[r.ni].x,c);
 if(r.pi>=0&&c.names){var nm=(c.hon?c.hon+' / ':E.G&&E.G.hon?E.G.hon[E.gi(c.g)]:'')+c.names,pp=P[r.pi].x,m=/^(.*?(?:المقامة|المقدمة|مقامة|مقدمة|المرفوعة|المقامه|المقدمه|مقامه|مقدمه|المرفوعه|مدع\S*)\s*(?:من)?\s*[:：]?\s*)(\S[\s\S]*)?$/.exec(P[r.pi].t);
  if(m&&m[2]&&m[2].trim().length>2)rep[r.pi]=repl(pp,new RegExp(rxEsc(m[2].trim())+'\\s*$'),nm);
  else{var q=r.pi+1;while(q<P.length&&!nonE(P[q]))q++;if(q<P.length&&(r.fi<0||q<r.fi)&&P[q].t.trim().length<160)rep[q]=repl(P[q].x,new RegExp(rxEsc(P[q].t.trim())),nm)}}
 /* ٣٫٥٠: «رول (   )» في رأس القالب ياخد رقم الرول (ولو القالب المرفوع فيه رقم قديم يتبدّل) */
 for(var rk=0;rk<r.fi;rk++)if(rep[rk]==null&&/رول\s*\(\s*[\d٠-٩]*\s*\)/.test(P[rk].t))rep[rk]=repl(rules(P[rk].x,cx,src),/(?<=رول\s*)\(\s*[\d٠-٩]*\s*\)/,'( '+(toAr(String(c.roll||'').trim())||'          ')+' )');
 /* ٣٫١٤: «( مدع )» في الرأس تبقى مدعية/مدعيان/مدعون */
 for(var hk=0;hk<r.fi;hk++)if(rep[hk]==null&&/^\(?\s*مدع\s*\)?$/.test(P[hk].n))rep[hk]=repl(P[hk].x,/م\u0640*د\u0640*ع/,['مدع','مدعية','مدعيان','مدعون','مدعيتان','مدعيات'][E.gi(c.g)]);
 if(r.si>=0&&String(c.session||'').trim())rep[r.si]=repl(P[r.si].x,DT.test(P[r.si].t)?DT:DT2,toAr(String(c.session).trim()));
 var F={},cut={};
 F[r.fa]=pc.facts.map(function(t){return t.trim()?mkPara(P[r.fa].x,toAr(t)):mkPara(P[r.fa].x,'')}).join('');for(var k=r.fa+1;k<=r.fb;k++)cut[k]=1;
 /* الدفوع: البرنامج يختار ويرتب (زي مذكراتك)، ونص الزميل القانوني وتطبيقه يفضلوا (بقواعد البرنامج في الكلمات اللي بتتغير)، ولو مفيش تطبيق: تطبيق البرنامج */
 var pg=progDefs(ps,c),ks=c.defs||[],S=L.map(splitDef),byK=pickK(L,S,own,c),items=[],extra=[];
 L.forEach(function(d,i){if(own||keyOf(d.t)||!tick[d.t]||d.ty&&d.ty!=='*'&&d.ty!==c.type)return;extra.push({t:d.t,s:S[i]})});
 ks.forEach(function(kk){if(pg.D[kk])items.push({k:kk,s:byK[kk]||null,p:pg.D[kk]})});
 if(extra.length){var at=items.findIndex(function(it){return it.k==='رفض'});if(at<0)at=items.length;else while(at>0&&grpK(items[at-1].k,cx))at--;items.splice.apply(items,[at,0].concat(extra.map(function(e){return {k:'',s:e.s,t:e.t}})))}
 var any=S[0]||null,hB=any?any.h:((P.slice(ke+1,r.ei).filter(nonE)[0]||P[r.di]).x),lB=plainL(S)||(S.filter(function(s){return s.lb})[0]||{}).lb||P[r.fa].x,aB=(S.filter(function(s){return s.ab})[0]||{}).ab||lB;
 var blank=mkPara(P[r.ei].x,''),n=items.length,out=[],prog=[];
 var gR=items.findIndex(function(it){return it.k==='رفض'}),gS=gR;while(gS>0&&grpK(items[gS-1].k,cx))gS--;var gN1=gR>=0?gR-gS:0,UN=n-gN1,inG=function(i){return gN1>0&&i>=gS&&i<=gR},uIx=function(i){return !gN1||i<=gS?i:i<=gR?gS:i-gN1};
 items.forEach(function(it,i){var pre=inG(i)?(i===gS&&UN>1?pref(PRF,gS,UN):'')+ORDN[i-gS]+' : ':cx.reg&&UN===1?'':pref(PRF,uIx(i),UN),o=[];
  if(it.s){o.push(setHead(toks2(rules(it.s.h,cx,src),c,cx),pre));legX(it.s,c,cx,src).forEach(function(p){o.push(p)})}
  else{prog.push(it.p.h);o.push(mkPara(hB,pre+toAr(it.p.h)));it.p.L.forEach(function(t){o.push(mkPara(lB,t.trim()?toAr(t):''))})}
  /* ٢٫٥٢: لو للزميل تطبيق في دفعه، يتاخد هو بكلامه وشكله، والبرنامج يظبط فيه المدعي/المدعية والقضية/القضايا والإلغاء/وقف التنفيذ بس */
  if(it.s&&it.s.A.length){o.push(blank);var mA=appX(it.s,c,cx,src);if(it.k)mA=useEdit(mA,c,it.k);mA.forEach(function(p){o.push(p)})}
  else if(it.p){var base=it.s&&it.s.ab?it.s.ab:aB;if(it.s&&!it.s.A.length)NOTE.push('«'+ptx(it.s.h).trim().replace(ORDX,'').replace(PRX,'')+'» مالقيتش فيه بداية التطبيق، فتطبيق البرنامج اتحط بعد نصه');o.push(blank);it.p.A.forEach(function(t){o.push(mkPara(base,toAr(t)))})}
  out.push(o.join(''))});
 F[r.ei]=out.join(blank)+(n?blank:'')+P[r.ei].x;for(var k=ke+1;k<r.ei;k++)cut[k]=1;
 /* طلبات «بناء عليه» بنفس قواعد البرنامج */
 var q0=r.ei+1,rq=[];for(var q=r.ei+1;q<P.length;q++){if(!P[q].n){continue}if(RQ.test(P[q].n))rq.push(q);else if(rq.length)break;else if(q-r.ei>3)break}
 if(rq.length&&n){var head=rq.filter(function(q){return /^[-–*\s]*نطلب/.test(P[q].n)&&P[q].n.length<25}),body=rq.filter(function(q){return head.indexOf(q)<0}),bB=P[(body[0]!=null?body[0]:rq[0])].x,G=E.G,gi=E.gi(c.g);
  var lines=items.map(function(it,i){var hl=inG(i)&&i===gS&&UN>1?mkPara(bB,pref(PRB,gS,UN).trim()):'',s=(inG(i)?ORDN[i-gS]+' : ':cx.reg&&UN===1?'':pref(PRB,uIx(i),UN))+(it.p?(pg.bl[it.k]||it.p.h):String(it.t).replace(/^الدفع\s+/,'').replace(/[\s:：\-–]+$/,''));
   if(i===n-1){var tl='مع إلزام '+(G&&G.Pn?G.Pn[gi]:'المدعي')+' بالمصروفات'+(UN===1?'':(UN===2?' فى أى من الحالين':' فى أى من الحالات'))+' .';if(inG(i))return hl+mkPara(bB,toAr(s+' .'))+mkPara(bB,tl);s+=' '+tl}return hl+mkPara(bB,toAr(s))}).join('');
  var first=body[0]!=null?body[0]:rq[0];F[first]=(head.length&&head[0]<first?'':'')+lines;body.forEach(function(q){if(q!==first)cut[q]=1});
  for(var q=first+1;q<=body[body.length-1];q++)if(!P[q].n)cut[q]=1}
 if(prog.length)NOTE.unshift(toAr(prog.length)+' دفع مش في '+(own?'القالب':'دفوعك')+' اتكتب بنص البرنامج');if(n&&!rq.length)NOTE.push('مالقيتش طلبات «بناء عليه» في القالب، فسبتها زي ما هي');
 var s='',pos=0;P.forEach(function(p,k){s+=x.slice(pos,p.i);pos=p.i+p.x.length;
  if(F[k]!=null){s+=F[k];if(/<w:sectPr/.test(p.x)&&!/<w:sectPr/.test(F[k]))s+=keepSect(p.x);return}
  if(cut[k]){if(/<w:sectPr/.test(p.x))s+=keepSect(p.x);return}
  s+=rep[k]!=null?rep[k]:/\{(?:ROLL|NUM|YEAR|SES|HPL|PLK)\}/.test(p.t)?headTok(p.x,c):rules(p.x,cx,src)});
 return s+x.slice(pos)}
var RQ=/^[-–*\s]*(?:نطلب|اصلي|احتياطي|(?:و\s*)?(?:علي\s+سبيل|من\s+باب)\s+الاحتياط|اولا|ثانيا|ثالثا|رابعا|خامسا|ب(?:عدم|رفض|بطلان|وقف|الغاء|انتفاء|قبول|الزام|الحكم)|مع\s+الزام|وفي\s+الموضوع|الحكم)/;
function keepSect(p){var pp=(p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/)||[''])[0];return '<w:p>'+pp+'</w:p>'}
function rxEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function numRepl(p,c){var t=ptx(p),m=/رقـ*م\s*[:：]?\s*([\d٠-٩]+)/.exec(t);if(m&&c.num)p=repl(p,new RegExp('(?<=رقـ*م\\s*[:：]?\\s*)'+rxEsc(m[1])),toAr(c.num));
 t=ptx(p);m=/(?:ل)?سنـ*ة\s*[:：]?\s*([\d٠-٩]+)/.exec(t);if(m&&c.year)p=repl(p,new RegExp('(?<=سنـ*ة\\s*[:：]?\\s*)'+rxEsc(m[1])),toAr(c.year));return p}
window.__rtFill=fill;window.__rtRules={rules:rules,srcOf:srcOf,ctxOf:ctxOf,keyOf:keyOf,editP:editP};window.__rtScan=scan;
/* ===== التخزين (على الجهاز) ===== */
var KEY=function(t){return 'rtpl_'+t},get=function(t){try{return JSON.parse(localStorage.getItem(KEY(t))||'null')}catch(e){return null}};
var DK='rdefs',getD=function(){try{return JSON.parse(localStorage.getItem(DK)||'null')}catch(e){return null}};
var ALL='*',TN=function(t){return t===ALL?'كل الأنواع':t},TS=function(){return [ALL].concat(Object.keys(E.TYPES))};
function b64of(u){var s='',C=0x8000;for(var i=0;i<u.length;i+=C)s+=String.fromCharCode.apply(null,u.subarray(i,i+C));return btoa(s)}
/* ===== ملف الدفوع: كل عنوان بولد = دفع ===== */
function isBold(rp){return /<w:bCs?\/>|<w:bCs? w:val="(?:1|true|on)"\/>/.test(rp)&&!/<w:bCs? w:val="(?:0|false|off)"\/>/.test(rp)}
function isHead(p){var t=ptx(p).trim();if(!t||t.length>150)return false;if(/<w:pStyle w:val="(?:Heading|heading|Title|\d)[^"]*"\/>/.test(p))return true;
 var runs=p.match(/<w:r[ >](?:(?!<\/w:r>)[\s\S])*?<\/w:r>/g)||[],any=false;
 for(var i=0;i<runs.length;i++){var tt=ptx(runs[i]);if(!tt.trim())continue;any=true;if(!isBold((runs[i].match(/<w:rPr>[\s\S]*?<\/w:rPr>/)||[''])[0]))return false}return any}
function clean(p){return p.replace(/\s+w:rsid\w*="[^"]*"|\s+w14:(?:paraId|textId)="[^"]*"/g,'').replace(/<w:numPr>[\s\S]*?<\/w:numPr>/g,'').replace(/<w:sectPr[\s\S]*?<\/w:sectPr>/g,'')
 .replace(/<w:r[ >](?:(?!<\/w:r>)[\s\S])*?<\/w:r>/g,function(r){return /<w:(?:drawing|pict|object|commentReference|footnoteReference|endnoteReference)\b|<mc:/.test(r)?'':r})
 .replace(/<w:(?:commentRangeStart|commentRangeEnd|proofErr|bookmarkStart|bookmarkEnd)\b[^>]*\/>/g,'')}
function parseDefs(x){var r=scan(x);if(r.di>=0&&r.ei>r.di){var ke=r.di;for(var j=r.di+1;j<r.ei;j++){if(/^[-–*\s]*نطلب\s*الحكم/.test(r.P[j].n)){ke=j;break}if(RX.sec.test(r.P[j].n)||RX.app.test(r.P[j].n))break}
  var M=tplDefs(r.P,ke+1,r.ei).map(function(d){return {t:d.t,x:d.x.map(clean)}});if(M.length)return M}
 var P=paras(x),L=[],cur=null;P.forEach(function(p){if(isHead(p.x)){cur={t:p.t.trim().replace(ORDX,'').trim(),x:[clean(p.x)]};L.push(cur)}else if(cur)cur.x.push(clean(p.x))});
 L.forEach(function(d){while(d.x.length>1&&!ptx(d.x[d.x.length-1]).trim())d.x.pop()});return L.filter(function(d){return d.t&&d.x.length>1})}
window.__rtParse=parseDefs;
/* ===== الشاشة ===== */
var st=document.createElement('style');st.textContent='#tplc{display:none!important}#rtc .m,#rdM{white-space:pre-line;margin-top:6px}#rdBox label{display:inline-block;margin:2px 8px 2px 0;font-size:14px}';document.head.appendChild(st);
var sec=document.createElement('section');sec.className='card';sec.id='rtc';
/* ٢٫٥٦: زراير رفع قالب الزميل وملف الدفوع وملف القوالب اتشالت (قوالب كل اسم مدمجة في البرنامج)؛ الكارت بيظهر بس لو فيه قوالب محفوظة عشان تتمسح */
sec.innerHTML='<details><summary><h2 style="display:inline">📑 قوالب المذكرة والدفوع</h2> <span class="note" id="rtN"></span></summary>'+
 '<div hidden><select id="rtT"></select><input type="file" id="rtF" accept=".docx"><input type="file" id="rdF" accept=".docx" multiple><button type="button" id="rxS"></button><input type="file" id="rxF" accept=".json"></div>'+
 '<div id="rtM" class="note m"></div><div id="rtL" style="margin-top:6px"></div></details>';
var anc=$('tplc')||$('lrn');if(anc&&anc.parentNode)anc.parentNode.insertBefore(sec,anc.nextSibling);else (document.querySelector('main')||document.body).appendChild(sec);
/* علامات الدفوع جنب زرار الإنشاء */
var box=document.createElement('div');box.id='rdBox';box.className='note';box.style.cssText='margin:6px 0;padding:6px;border:1px dashed #9bb;border-radius:8px';
var gr=$('gen').parentNode;gr.parentNode.insertBefore(box,gr);
var SEL={};
function drawBox(){var D=getD();if(!D||!D.list||!D.list.length){box.hidden=true;box.innerHTML='';return}box.hidden=false;
 var auto=D.list.filter(function(d){return keyOf(d.t)}),own=D.list.filter(function(d){return !keyOf(d.t)});
 box.innerHTML='<b>دفوعك:</b> '+(auto.length?'<div>تُختار وتُرتب حسب دفوع البرنامج: '+auto.map(function(d){return '<span style="white-space:nowrap">• '+esc(d.t)+(d.ty&&d.ty!=='*'?' ('+esc(d.ty)+')':'')+'</span>'}).join(' ')+'</div>':'');
 if(own.length){var w=document.createElement('div');w.innerHTML='<span>اختيارك:</span> ';own.forEach(function(d){var l=document.createElement('label');l.innerHTML='<input type="checkbox"'+(SEL[d.t]?' checked':'')+'> '+esc(d.t);
  l.querySelector('input').onchange=function(e){if(e.target.checked)SEL[d.t]=1;else delete SEL[d.t]};w.appendChild(l)});box.appendChild(w)}}
function selDefs(){var D=getD();if(!D||!D.list)return [];return D.list.filter(function(d){return SEL[d.t]})}
function types(){var sel=$('rtT'),v=sel.value,h='<option value="">— نوع المذكرة —</option>';TS().forEach(function(k){h+='<option value="'+esc(k)+'">'+esc(TN(k))+'</option>'});sel.innerHTML=h;sel.value=v;if(!sel.value&&$('type'))sel.value=$('type').value}
function list(){var L=$('rtL'),n=0;L.innerHTML='';
 var row=function(html,del,msg){var d=document.createElement('div');d.style.cssText='border-bottom:1px solid #eee;padding:4px;font-size:13px';d.innerHTML=html+' <button type="button" class="btn sec" style="padding:1px 8px">✕ امسح</button>';
  var b=d.querySelector('button');b.onclick=function(){if(!b.dataset.s){b.dataset.s=1;b.textContent='✕ متأكد؟';return}del();list();drawBox();$('rtM').textContent=msg};L.appendChild(d)};
 var own=function(k){var v=null;try{v=localStorage.getItem(k)}catch(e){}return v!==null&&v!=='null'};
 TS().forEach(function(t){var r=get(t);if(!r||!own(KEY(t)))return;n++;row('<b>📄 '+esc(TN(t))+'</b> <span class="note">· '+esc(r.name)+'</span>',function(){rmK(KEY(t),BIN&&BIN.memos&&BIN.memos[t]);delete RZ[t]},'اتمسح قالب «'+TN(t)+'».')});
 var D=getD();if(D&&own(DK)){n++;row('<b>📚 الدفوع</b> <span class="note">· '+esc(D.name)+' · '+toAr(D.list.length)+' دفع</span>',function(){rmK(DK,BIN&&BIN.defs);SEL={}},'اتمسح ملف الدفوع.')}
 $('rtN').textContent=n?'('+toAr(n)+')':'';sec.hidden=!n}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){$('rtM').textContent='⚠ المساحة مش كفاية لحفظ الملف ده — صغّره (شيل الصور) وارفعه تاني.';return false}}
async function readDocx(f){var buf=new Uint8Array(await f.arrayBuffer()),z;try{z=await JSZip.loadAsync(buf)}catch(e){throw Error('الملف ده مش بيتقري — لازم يكون Word بصيغة docx.')}var d=z.file('word/document.xml');if(!d)throw Error('الملف ده مش بيتقري — لازم يكون Word بصيغة docx.');return {buf:buf,x:await d.async('string')}}
types();list();drawBox();
$('rtF').onchange=async function(){var f=this.files[0];this.value='';if(!f)return;var t=$('rtT').value,M=$('rtM');
 if(!t){M.textContent='⚠ اختار نوع المذكرة الأول (أو «كل الأنواع»).';return}
 try{var R=await readDocx(f),r=scan(R.x);
  if(r.miss.length){M.textContent='⚠ القالب لم يُحفظ. عدّل في Word ثم ارفعه تاني:\n• '+r.miss.join('\n• ')+(r.note.length?'\n• '+r.note.join('\n• '):'');return}
  if(!store(KEY(t),{name:f.name,b:b64of(R.buf),apps:r.apps.length,t:Date.now()}))return;await prep(t);
  M.textContent='✓ اتحفظ قالب «'+TN(t)+'». الدفوع وطلبات «بناء عليه» بتتكتب فيه بقواعد البرنامج.'+(r.note.length?'\n• '+r.note.join('\n• '):'');list()}
 catch(e){M.textContent='⚠ '+e.message}};
$('rdF').onchange=async function(){var fs=[].slice.call(this.files);this.value='';if(!fs.length)return;var M=$('rtM'),ty=$('rtT').value||'*',D=getD()||{name:'',list:[]},add=[],bad=[],dup=[];
 var id=function(d){return (keyOf(d.t)||d.t)+'|'+(d.ty||'*')};
 try{for(var i=0;i<fs.length;i++){var R=await readDocx(fs[i]),L=parseDefs(R.x);if(!L.length){bad.push(fs[i].name);continue}
   L.forEach(function(d){d.ty=ty;var k=id(d);D.list=D.list.filter(function(o){return id(o)!==k});if(add.some(function(o){return id(o)===k}))dup.push(keyOf(d.t)||d.t);add=add.filter(function(o){return id(o)!==k});add.push(d)})}
  if(!add.length){M.textContent='⚠ ملف الدفوع لم يُحفظ — مش لاقي عناوين. اكتب عنوان كل دفع في سطر لوحده بخط عريض (Bold)، ونص الدفع تحته.';return}
  D.list=D.list.concat(add);D.name=fs.map(function(f){return f.name}).join('، ');if(!store(DK,{name:D.name,list:D.list,t:Date.now()}))return;SEL={};
  M.textContent='✓ اتحفظت الدفوع ('+TN(ty)+') — '+toAr(add.length)+' دفع:\n• '+add.map(function(d){var k=keyOf(d.t);return d.t+(k?' ← '+(k==='لجنة'?'٧ لسنة ٢٠٠٠':k)+' (حسب البرنامج)':' ← باختيارك')}).join('\n• ')+(bad.length?'\n⚠ مالقيتش دفوع في: '+bad.join('، '):'')+(dup.length?'\n⚠ «'+dup.filter(function(v,i,a){return a.indexOf(v)===i}).join('، ')+'» في أكتر من ملف، اتاخد من آخر ملف. لو نصه بيختلف حسب النوع: اختار النوع وارفع مذكراته لوحدها.':'');list();drawBox()}
 catch(e){M.textContent='⚠ '+e.message}};
/* ملف واحد بالقوالب والدفوع يتبعت لزميل */
$('rxS').onclick=async function(){var o={kind:'tasgeel-qawaleb',v:1,t:Date.now(),memos:{},defs:getD()};TS().forEach(function(t){var r=get(t);if(r)o.memos[t]=r});
 if(!Object.keys(o.memos).length&&!o.defs){$('rtM').textContent='⚠ لسه مفيش قوالب ولا دفوع تتحفظ.';return}
 var d=new Date(),fn='قوالب '+toAr(d.getDate()+'-'+(d.getMonth()+1)+'-'+d.getFullYear())+'.json',blob=new Blob([JSON.stringify(o)],{type:'application/json'}),w=false;
 try{w=window.__saveBlob?await window.__saveBlob(blob,fn):false}catch(e){}
 if(!w){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove()}
 $('rtM').textContent='✓ اتحفظ «'+fn+'»'+(w?' في «'+w+'»':'')+' — ابعته لزميلك يفتحه من «📂 فتح ملف قوالب».'};
$('rxF').onchange=async function(){var f=this.files[0];this.value='';if(!f)return;var M=$('rtM'),o;
 try{o=JSON.parse(await f.text())}catch(e){o=null}
 if(!o||o.kind!=='tasgeel-qawaleb'){M.textContent='⚠ الملف ده مش ملف قوالب من البرنامج — افتح الملف اللي اتعمل من «💾 حفظ قوالبي في ملف».';return}
 var n=0;for(var t in (o.memos||{})){var r=o.memos[t];if(!r||!r.b||(t!==ALL&&!E.TYPES[t]))continue;if(!store(KEY(t),r))return;await prep(t);n++}
 var dn=0;if(o.defs&&o.defs.list&&o.defs.list.length){if(!store(DK,o.defs))return;SEL={};dn=o.defs.list.length}
 M.textContent='✓ اتفتح ملف القوالب: '+toAr(n)+' قالب مذكرة'+(dn?' و'+toAr(dn)+' دفع':'')+'.';list();drawBox()};
/* ===== وقت الإنشاء ===== */
var RZ={},note='',lastBase=null,TL=-1;try{TL=atob(window.TPL).length}catch(e){}
async function prep(t){var r=get(t);if(!r){delete RZ[t];return}try{var z=await JSZip.loadAsync(Uint8Array.from(atob(r.b),function(ch){return ch.charCodeAt(0)})),F=[],ks=Object.keys(z.files);
 for(var i=0;i<ks.length;i++)if(!z.files[ks[i]].dir)F.push([ks[i],await z.files[ks[i]].async('uint8array')]);
 RZ[t]={F:F,x:await z.file('word/document.xml').async('string'),apps:r.apps}}catch(e){delete RZ[t]}}
TS().forEach(function(t){if(get(t))prep(t)});window.__rtPrep=prep;
var oLA=JSZip.loadAsync;JSZip.loadAsync=function(d){var p=oLA.apply(this,arguments);try{if(d&&d.length===TL)p.then(function(z){lastBase=z},function(){})}catch(e){}return p};
var oDoc=E.docXml;E.docXml=function(x,c,ps){var tk=c&&RZ[c.type]?c.type:ALL,R=RZ[tk],z=lastBase,D=getD();lastBase=null;note='';
 if(!z||x.indexOf('{{BODY}}')<0)return oDoc.apply(this,arguments);
 if(!R){if(D&&D.list&&D.list.length)note=' — ⚠ دفوعك محتاجة قالب مذكرة، فطلعت بشكل البرنامج ودفوعه';return oDoc.apply(this,arguments)}
 var y;try{y=fill(R.x,c,ps,D&&D.list&&D.list.length?{list:D.list,sel:SEL}:null)}catch(e){note=' — ⚠ قالب «'+TN(tk)+'»: '+e.message+'، فطلعت بشكل البرنامج';return oDoc.apply(this,arguments)}
 Object.keys(z.files).forEach(function(k){z.remove(k)});R.F.forEach(function(f){z.file(f[0],f[1])});note=' — بشكل قالب «'+TN(tk)+'»'+(D&&D.list&&D.list.length?' بدفوعك':'')+' وقواعد البرنامج'+(NOTE.length?' ('+NOTE.join('، ')+')':'');return y};
var gm=$('genMsg');if(gm)new MutationObserver(function(){if(note&&/^تم:/.test(gm.textContent)&&gm.textContent.indexOf(note)<0){var n=note;note='';gm.textContent+=n}}).observe(gm,{childList:true,characterData:true,subtree:true});
/* ===== ٢٫٤٨: ضبط المصنع — يمسح بيانات تبويب الدفاع بس (وكمان نسختها على اللاب) ===== */
window.__rtWipe=async function(){var n=0,ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^(?:naib_|rtpl_|rprof_)/.test(k)||k==='rdefs'||k==='rwho'||k==='tasgeel_who')ks.push(k)}
 ks.forEach(function(k){try{localStorage.removeItem(k);n++}catch(e){}});RZ={};SEL={};BIN=null;
 var dbs=['naib_fs','naib_tpl','naib_memos'],have=null;try{if(indexedDB.databases)have=(await indexedDB.databases()).map(function(d){return d.name})}catch(e){}
 for(var j=0;j<dbs.length;j++){if(have&&have.indexOf(dbs[j])<0)continue;n+=await new Promise(function(res){try{var q=indexedDB.open(dbs[j]);q.onupgradeneeded=function(){try{q.transaction.abort()}catch(e){}};q.onerror=function(){res(0)};
  q.onsuccess=function(){var db=q.result,ns=[].slice.call(db.objectStoreNames);if(!ns.length){db.close();return res(0)}var t=db.transaction(ns,'readwrite');ns.forEach(function(s){t.objectStore(s).clear()});t.oncomplete=function(){db.close();res(1)};t.onerror=function(){db.close();res(0)}}}catch(e){res(0)}})}
 return n};

/* ===== ٢٫٥٠: الأسماء — كل زميل بقوالبه ودفوعه (قوالب مدمجة + اللي يرفعه هو) ===== */
var BIN=null,WHOK='tasgeel_who';
function rmK(k,bi){try{if(bi)localStorage.setItem(k,'null');else localStorage.removeItem(k)}catch(e){}}
get=function(t){var v=null;try{v=localStorage.getItem(KEY(t))}catch(e){}if(v!==null){try{return JSON.parse(v)}catch(e){return null}}return BIN&&BIN.memos&&BIN.memos[t]||null};
getD=function(){var v=null;try{v=localStorage.getItem(DK)}catch(e){}if(v!==null){try{return JSON.parse(v)}catch(e){return null}}return BIN&&BIN.defs||null};
async function binLoad(id){var el=id&&document.getElementById('rprof-'+id);if(!el)return null;
 try{var o=JSON.parse(el.textContent);if(o.dz){var u=Uint8Array.from(atob(o.dz),function(c){return c.charCodeAt(0)});
  o.defs=JSON.parse(await new Response(new Response(u).body.pipeThrough(new DecompressionStream("gzip"))).text());delete o.dz}return o}catch(e){console.warn('قوالب مدمجة',e);return null}}
function ownKeys(){var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^rtpl_/.test(k)||k===DK||k===CUK)ks.push(k)}return ks}
var whoBusy=null,CUK='naib_custom';
/* ٢٫٨٨: «📌 خلّيه الأساسى» بقى لكل اسم لوحده — القديم (كان مشترك) يفضل عند محمد جبريل */
function cuSplit(cur){try{if(localStorage.getItem('naib_cuwho'))return;var v=localStorage.getItem(CUK);if(cur&&v){var o=JSON.parse(localStorage.getItem('rprof_0')||'null')||{};o[CUK]=v;localStorage.setItem('rprof_0',JSON.stringify(o));localStorage.removeItem(CUK)}localStorage.setItem('naib_cuwho','1')}catch(e){}}
async function whoApply(){var id='',cur='';try{id=localStorage.getItem(WHOK)||'';cur=localStorage.getItem('rwho')||''}catch(e){}
 cuSplit(cur);if(id!==cur){var o={};ownKeys().forEach(function(k){o[k]=localStorage.getItem(k)});
  try{if(Object.keys(o).length)localStorage.setItem('rprof_'+(cur||'0'),JSON.stringify(o));else localStorage.removeItem('rprof_'+(cur||'0'))}catch(e){$('rtM').textContent='⚠ المساحة مش كفاية لحفظ قوالب الاسم السابق.';return}
  Object.keys(o).forEach(function(k){localStorage.removeItem(k)});
  var n=null;try{n=JSON.parse(localStorage.getItem('rprof_'+(id||'0'))||'null')}catch(e){}
  if(n)for(var k in n){try{localStorage.setItem(k,n[k])}catch(e){}}
  localStorage.removeItem('rprof_'+(id||'0'));localStorage.setItem('rwho',id);try{window.__state.dirty=false;$('review').innerHTML=''}catch(e){}}
 BIN=await binLoad(id);RZ={};SEL={};var P=[];TS().forEach(function(t){if(get(t))P.push(prep(t))});await Promise.all(P);list();drawBox();try{window.__drawCU()}catch(e){}}
window.__rtWho=function(id){try{localStorage.setItem(WHOK,id||'')}catch(e){}whoBusy=whoApply();return whoBusy};
whoBusy=whoApply();
/* ===== ٢٫٨٨: خانة التطبيق في المراجعة بتعرض تطبيق الزميل نفسه (مش نص البرنامج) ===== */
function mineOf(c,k){var R=c&&(RZ[c.type]||RZ[ALL]);if(!R)return null;var D=getD(),own=!(D&&D.list&&D.list.length),r=scan(R.x);if(r.miss.length)return null;
 var ke=r.di;for(var j=r.di+1;j<r.ei;j++){if(/^نطلب\s*الحكم/.test(r.P[j].n)){ke=j;break}if(RX.sec.test(r.P[j].n)||RX.app.test(r.P[j].n))break}
 var L=own?tplDefs(r.P,ke+1,r.ei):D.list,s=pickK(L,L.map(splitDef),own,c)[k];if(!s||!s.A.length)return null;
 var src=srcOf(r.P.map(function(p){return p.t}).join('\n')+'\n'+L.map(function(d){return d.x.map(ptx).join('\n')}).join('\n')),cx=ctxOf(c);
 return {sq:s.A.some(function(p){return /^\s*\{\?/.test(ptx(p))}),A:appX(s,c,cx,src).map(function(p){return ptx(p).trim()}).filter(Boolean),L:legX(s,c,cx,src).map(function(p){return ptx(p).trim()}).filter(Boolean)}}
window.__rtMine=mineOf;
oApp=E.app;E.app=function(c,k){var m=null;try{m=mineOf(c,k)}catch(e){console.warn('تطبيق الزميل',e)}return m?m.A:oApp.apply(this,arguments)};
var I26=window.__intifa26;if(I26&&I26.txt){oTxt=I26.txt;I26.txt=function(){try{if(mineOf(window.__ctx(),'انتفاء'))return null}catch(e){}return oTxt.apply(this,arguments)}}
var rvB=$('review');if(rvB)new MutationObserver(function(){rvB.querySelectorAll('details[data-sec]').forEach(function(d){if(d.dataset.rt)return;d.dataset.rt='1';var m=null;try{m=mineOf(window.__ctx(),d.dataset.sec)}catch(e){}if(!m)return;
 var l=d.querySelector('[data-l]');if(!l)return;l.value=m.L.join('\n');l.readOnly=true;var h=l.closest('details').querySelector('summary');if(h)h.textContent='السند القانوني والأحكام من القالب (للاطلاع)'})}).observe(rvB,{childList:true});
/* التثبيت 📌: القضايا وتصرفها بتتحفظ كخانة بتتملي من كل دعوى، مش بأرقام الدعوى دي */
function mineOn(c){return !!(RZ[c.type]||RZ[ALL])}
var pTok=window.__cuTok,pFix=window.__cuFix,pNote=window.__cuNote,pWarn=window.__cuWarn;
function mk1(c,k){if(!mineOn(c))return false;try{return !!mineOf(c,k)}catch(e){return false}}
function kOf(t){t=String(t).trim();var k='';document.querySelectorAll('#review [data-k]').forEach(function(a){if(a.value.trim()===t)k=a.dataset.k});return k}
window.__cuNote=function(c,cu){if(!pNote)return '';if(mineOn(c)){var ks=c.defs&&c.defs.length?c.defs:window.__chosen(),k=ks.filter(function(k){try{return window.__revText(c,k).t===cu.t}catch(e){return false}})[0];if(!k||mk1(c,k))return ''}return pNote(c,cu)};window.__cuWarn=function(c,d,W){if(pWarn)pWarn(c,(d||[]).filter(function(k){return !mk1(c,k)}),W);try{sqWarn(c,d||[],W)}catch(e){console.warn('سقوط',e)}};
/* ٢٫٩٥: تنبيهات تقسيم قضايا «سقوط العقوبة» */
function sqWarn(c,d,W){if(!mineOn(c))return;var ks=d.filter(function(k){var m=mineOf(c,k);return m&&m.sq});if(!ks.length)return;var g=grp(c),nm=function(a){return a.map(function(i){return '«'+(g.L[i]?toAr(g.L[i].t):'القضية')+'»'}).join('، ')};
 if(g.E.length)W.push('سقوط العقوبة: التصرف فاضي أو مش واضح في '+nm(g.E)+(g.fb?' — اتكتبت كأنها سقوط عقوبة':' — مش هيتكتب عنها فقرة في التطبيق')+'. اكتب التصرف (سقوط العقوبة / انقضاء / براءة / حفظ / حبس / غرامة …)');
 else if(!g.S.length)W.push('نوع المذكرة «سقوط العقوبة» ومفيش قضية تصرفها سقوط عقوبة — راجع النوع أو التصرف');
 if(!g.fb){var z=g.S.filter(function(i){return !sqDate(g.L[i].tf)});if(z.length)W.push('سقوط العقوبة: مفيش تاريخ واضح لقرار السقوط في '+nm(z)+' — الفقرة هتتكتب من غير تاريخ')}
 if(!g.fb){var old=g.S.filter(function(i){var d=sqDate(g.L[i].tf).replace(/[٠-٩]/g,function(z){return '٠١٢٣٤٥٦٧٨٩'.indexOf(z)}).replace(/[^\d\/\-]/g,'').split(/[\/\-]/).map(Number);if(d.length<3)return false;if(d[0]<1000)d.reverse();return d[0]>1000&&new Date(d[0]+12,d[1]-1,d[2])<=new Date()});if(old.length)W.push('سقوط العقوبة: عدّى أكتر من ١٢ سنة على قرار السقوط في '+nm(old)+' والفقرة بتقول «لم تنقض بعد» — راجعها')}
 var w=g.J.concat(g.G).filter(function(i){return /[إا]?يقاف|وقف/.test(N(g.L[i].tf))});if(w.length)W.push('العقوبة موقوفة التنفيذ في '+nm(w)+' — راجع بداية مدة رد الاعتبار في الفقرة');
 var h=g.J.filter(function(i){return /سرق|نصب|خيان|تزوير|مسروق/.test(N(g.L[i].t+' '+g.L[i].tf))});if(h.length)W.push('المادة ٥٥٠ (أولاً): جنح السرقة والنصب وخيانة الأمانة والتزوير مدتها ١٢ سنة مش ٦ — راجع الفقرة في '+nm(h));
 ks.forEach(function(k){var r=window.__revText&&window.__revText(c,k);if(!r||!r.pin)return;var ta=document.querySelector('#review [data-k="'+k+'"]'),t=ta?ta.value:r.t;if(/بالبند|بالبنود|(?:قرار|حكم)\S*\s+بتاريخ|بتاريخي|بتواريخ/.test(t))W.push('النص الأساسي 📌 لتطبيق «'+k+'» فيه أرقام بنود أو تاريخ قرار ثابتين — اتأكد إنهم بتوع الدعوى دي')})}
window.__cuTok=function(c,t){if(!mk1(c,kOf(t)))return pTok?pTok(c,t):t;t=String(t);var S=casesTxt(c),L=[];try{L=window.__regCases(c)||[]}catch(e){}
 if(t.indexOf(S)>=0)t=t.split(S).join('{CASES}');else if(L.length===1)t=t.split(toAr(L[0].t)).join('{CASES}');
 CRX.lastIndex=0;if(CRX.test(t))alert('⚠ النص فيه رقم قضية مكتوب بالإيد، وهيفضل زي ما هو في المذكرات الجاية.\nلو ده رقم الدعوى دي، اكتب القضية وتصرفها في خانة «القضايا» وسيب مكانها زي ما البرنامج كتبه، وبعدين ثبّت.');CRX.lastIndex=0;return t};
/* ضمائر المدعي والقضايا في النص المثبّت ترجع خانات */
function pron(t){var H='(?:هما|هم|ها|ه)';return t.replace(new RegExp('(الحكم ل)'+H+NA,'g'),'$1{h}').replace(new RegExp('(نطبق علي)'+H+'(?=\\s+(?:رد|المادة))','g'),'$1{h}').replace(new RegExp('(المحكوم علي)'+H+NA,'g'),'$1{h}')
 .replace(/(أورد)ت?(?:هما|ها)(?=\s+المدع)/g,'$1{t}{q}').replace(/(القانون[يى] بالنسبة ل)(?:هما|ها)(?=\s+انقضاء)/g,'$1{q}').replace(/(نطبق علي)(?:هما|ها)(?=\s+شروط)/g,'$1{q}').replace(/(الإدارة محو|الادارة محو)(?:هما|ها)(?=\s+من)/g,'$1{q}').replace(/(بشأن|لمحو|النهائي في|المطالبة بمحو)(?:هما|ها)(?![\u0621-\u064A])/g,'$1{q}').replace(/(?:هي|هما)(?=\s+(?:\{CASES\}|:|كالآتي))/g,'{qh}')}
window.__cuFix=function(c,t,g,n){if(!mineOn(c)||/\{CASE\}|^\{CASES\}$/m.test(String(t)))return pFix?pFix(c,t,g,n):t;var cx=ctxOf(c),src={g:g?E.gi(g):cx.g,q:n?(n>=3?2:n-1):-1};
 return String(t).split('\n').map(function(x){return ptx(toks2(rules('<w:p><w:r><w:t>'+esc(pron(x))+'</w:t></w:r></w:p>',cx,src),c,cx))}).join('\n')};
window.__rtLap=function(){var L=window.__LAP;return L?{on:true,ok:!!L.ok,pend:L.pend||0}:{on:false}};
}catch(e){console.warn('قالب مذكرة',e)}})();
