/* التسجيل الجنائي ٢٫٤٦–٢٫٤٧ (ملف الدفوع + ملف القوالب): «قالب مذكرة بشكلك» — ترفع مذكرة Word لنوع، والمذكرات الجديدة من النوع ده تطلع بنفس شكلها ونصوصها.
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
 facts:/^["“”«»(\s]*(?:الوقائع|الواقعات|وقائع الدعوي)/,
 def:/^["“”«»(\s]*(?:الدفاع|الدفوع|دفاع الحكومه|دفاع الدوله|دفاع الهيئه)/,
 end:/^["“”«»(\s]*(?:بناء\s*عليه|بناءا\s*عليه|لهذه الاسباب|لكل ما تقدم|لذلك\s*[:؛-]*$)/,
 sec:/^(?:اولا|ثانيا|ثالثا|رابعا|خامسا|سادسا|سابعا|ثامنا|تاسعا|عاشرا|احتياطيا|ومن\s*باب\s*الاحتياط|من\s*باب\s*الاحتياط|وعلي\s*سبيل\s*الاحتياط|علي\s*سبيل\s*الاحتياط|نطلب\s*الحكم)/,
 app:/^(?:و\s*)?(?:لما\s+كان\s+(?:ذلك|ما\s+تقدم|الثابت|البين|المستقر)|تطبيقا?\s+(?:لما|علي\s+ما|لذلك|علي\s+ذلك)|هديا?\s+(?:بما|لما|علي\s+ما)|بتطبيق\s+(?:ما\s+تقدم|ذلك)|بانزال\s+(?:ما\s+تقدم|ذلك)|بالبناء\s+علي\s+ما\s+تقدم|(?:من\s+)?حيث\s+(?:ان[هه]?\s+)?(?:و\s*)?ب?تطبيق)/,
 num:/(?:الدعوي|الطعن)\s*رقم/,
 pl:/(?:المقامه|المقدمه|مقامه|مقدمه|المرفوعه)\s+من|^(?:ال)?مدع(?:ي|يه|يان|يين|ون|ين|يات)\s*[:：]/,
 ses:/جلس/};
var DT=/[\d٠-٩]{1,2}[\s\u200e\u200f]*[\/\-.][\s\u200e\u200f]*[\d٠-٩]{1,2}[\s\u200e\u200f]*[\/\-.][\s\u200e\u200f]*[\d٠-٩]{2,4}/;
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
 r.ni=P.findIndex(function(p){return RX.num.test(p.n)&&/[\d٠-٩]/.test(p.t)&&/لسن/.test(p.n)});
 r.pi=P.findIndex(function(p,i){return (fi<0||i<fi)&&RX.pl.test(p.n)});
 r.si=P.findIndex(function(p,i){return (fi<0||i<fi)&&RX.ses.test(p.n)&&DT.test(p.t)});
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
/* دفع من ملف الدفوع: العنوان بترقيم حسب مكانه، والباقي زي ما هو */
function defXml(d,i,n){var h=d.x[0],T=[];h.replace(/(<w:t(?:\s[^>]*)?>)([^<]*)(<\/w:t>)/g,function(m,o,t,c,ix){T.push({i:ix,l:m.length,t:dec(t)});return m});
 var full=T.map(function(z){return z.t}).join(''),m=ORDX.exec(full),cutN=m?m[0].length:0,pre=n>1?ORDN[i]+' : ':'',left=cutN,first=true;
 T.forEach(function(z){var k=Math.min(left,z.t.length);left-=k;z.n=z.t.slice(k);if(first&&(z.n.trim()||z===T[T.length-1])){z.n=pre+z.n;first=false}});
 for(var k=T.length-1;k>=0;k--){var z=T[k];if(z.n===z.t)continue;h=h.slice(0,z.i)+'<w:t xml:space="preserve">'+esc(z.n)+'</w:t>'+h.slice(z.i+z.l)}
 return h+d.x.slice(1).join('')}
function fill(x,c,ps,sel){var r=scan(x),P=r.P,pc=pieces(ps),out=[];
 if(r.miss.length)throw Error(r.miss[0]);
 if(!sel&&r.apps.length!==pc.apps.length)throw Error('القالب فيه '+toAr(r.apps.length)+' تطبيق والمذكرة فيها '+toAr(pc.apps.length)+' دفع');
 var rep={};
 if(r.ni>=0)rep[r.ni]=numRepl(P[r.ni].x,c);
 if(r.pi>=0&&c.names){var nm=(E.G&&E.G.hon?E.G.hon[E.gi(c.g)]:'')+c.names,pp=P[r.pi].x,m=/^(.*?(?:المقامة|المقدمة|مقامة|مقدمة|المرفوعة|المقامه|المقدمه|مقامه|مقدمه|المرفوعه|مدع\S*)\s*(?:من)?\s*[:：]?\s*)(\S[\s\S]*)?$/.exec(P[r.pi].t);
  if(m&&m[2]&&m[2].trim().length>2)rep[r.pi]=repl(pp,new RegExp(rxEsc(m[2].trim())+'\\s*$'),nm);
  else{var q=r.pi+1;while(q<P.length&&!nonE(P[q]))q++;if(q<P.length&&(r.fi<0||q<r.fi)&&P[q].t.trim().length<160)rep[q]=repl(P[q].x,new RegExp(rxEsc(P[q].t.trim())),nm)}}
 if(r.si>=0&&String(c.session||'').trim())rep[r.si]=repl(P[r.si].x,DT,toAr(String(c.session).trim()));
 var F={},cut={};
 F[r.fa]=pc.facts.map(function(t){return t.trim()?mkPara(P[r.fa].x,toAr(t)):mkPara(P[r.fa].x,'')}).join('');for(var k=r.fa+1;k<=r.fb;k++)cut[k]=1;
 if(sel){var ke=r.di;for(var j=r.di+1;j<r.ei;j++){if(/^نطلب\s*الحكم/.test(P[j].n)){ke=j;break}if(RX.sec.test(P[j].n)||RX.app.test(P[j].n))break}
  var blank=mkPara(P[r.ei].x,'');F[r.ei]=sel.map(function(d,i){return defXml(d,i,sel.length)}).join(blank)+blank+P[r.ei].x;for(var k=ke+1;k<r.ei;k++)cut[k]=1}
 else{var mp=match(r.apps.map(function(a){return a[2]}),pc.heads);
 r.apps.forEach(function(a,j){F[a[0]]=pc.apps[mp[j]].map(function(t){return mkPara(P[a[0]].x,toAr(t))}).join('');for(var k=a[0]+1;k<=a[1];k++)cut[k]=1})}
 var s='',pos=0;P.forEach(function(p,k){s+=x.slice(pos,p.i);pos=p.i+p.x.length;
  if(F[k]!=null){s+=F[k];if(/<w:sectPr/.test(p.x))s+=keepSect(p.x);return}
  if(cut[k]){if(/<w:sectPr/.test(p.x))s+=keepSect(p.x);return}
  s+=rep[k]!=null?rep[k]:p.x});
 return s+x.slice(pos)}
function keepSect(p){var pp=(p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/)||[''])[0];return '<w:p>'+pp+'</w:p>'}
function rxEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function numRepl(p,c){var t=ptx(p),m=/رقـ*م\s*[:：]?\s*([\d٠-٩]+)/.exec(t);if(m&&c.num)p=repl(p,new RegExp('(?<=رقـ*م\\s*[:：]?\\s*)'+rxEsc(m[1])),toAr(c.num));
 t=ptx(p);m=/لسنـ*ة\s*[:：]?\s*([\d٠-٩]+)/.exec(t);if(m&&c.year)p=repl(p,new RegExp('(?<=لسنـ*ة\\s*[:：]?\\s*)'+rxEsc(m[1])),toAr(c.year));return p}
window.__rtFill=fill;window.__rtScan=scan;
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
function parseDefs(x){var P=paras(x),L=[],cur=null;P.forEach(function(p){if(isHead(p.x)){cur={t:p.t.trim().replace(ORDX,'').trim(),x:[clean(p.x)]};L.push(cur)}else if(cur)cur.x.push(clean(p.x))});
 L.forEach(function(d){while(d.x.length>1&&!ptx(d.x[d.x.length-1]).trim())d.x.pop()});return L.filter(function(d){return d.t&&d.x.length>1})}
window.__rtParse=parseDefs;
/* ===== الشاشة ===== */
var st=document.createElement('style');st.textContent='#tplc{display:none!important}#rtc .m,#rdM{white-space:pre-line;margin-top:6px}#rdBox label{display:inline-block;margin:2px 8px 2px 0;font-size:14px}';document.head.appendChild(st);
var sec=document.createElement('section');sec.className='card';sec.id='rtc';
sec.innerHTML='<details><summary><h2 style="display:inline">📑 قالب المذكرة والدفوع</h2> <span class="note" id="rtN"></span></summary>'+
 '<p class="note">قالب المذكرة: الشكل (الرأس والوقائع والخاتمة). ملف الدفوع: كل دفع تحت عنوان بخط عريض.</p>'+
 '<div class="row"><select id="rtT" style="flex:1"></select><label class="btn sec" style="cursor:pointer">📎 قالب المذكرة<input type="file" id="rtF" accept=".docx" hidden></label></div>'+
 '<div class="row" style="margin-top:6px"><label class="btn sec" style="cursor:pointer">📎 ملف الدفوع<input type="file" id="rdF" accept=".docx" hidden></label>'+
 '<button type="button" class="btn sec" id="rxS">💾 حفظ قوالبي في ملف</button><label class="btn sec" style="cursor:pointer">📂 فتح ملف قوالب<input type="file" id="rxF" accept=".json" hidden></label></div>'+
 '<div id="rtM" class="note m"></div><div id="rtL" style="margin-top:6px"></div></details>';
var anc=$('tplc')||$('lrn');if(anc&&anc.parentNode)anc.parentNode.insertBefore(sec,anc.nextSibling);else (document.querySelector('main')||document.body).appendChild(sec);
/* علامات الدفوع جنب زرار الإنشاء */
var box=document.createElement('div');box.id='rdBox';box.className='note';box.style.cssText='margin:6px 0;padding:6px;border:1px dashed #9bb;border-radius:8px';
var gr=$('gen').parentNode;gr.parentNode.insertBefore(box,gr);
var SEL={};
function drawBox(){var D=getD();if(!D||!D.list||!D.list.length){box.hidden=true;box.innerHTML='';return}box.hidden=false;
 box.innerHTML='<b>دفوعك:</b> ';D.list.forEach(function(d,i){var l=document.createElement('label');l.innerHTML='<input type="checkbox"'+(SEL[d.t]?' checked':'')+'> '+esc(d.t);
  l.querySelector('input').onchange=function(e){if(e.target.checked)SEL[d.t]=1;else delete SEL[d.t]};box.appendChild(l)})}
function selDefs(){var D=getD();if(!D||!D.list)return [];return D.list.filter(function(d){return SEL[d.t]})}
function types(){var sel=$('rtT'),v=sel.value,h='<option value="">— نوع المذكرة —</option>';TS().forEach(function(k){h+='<option value="'+esc(k)+'">'+esc(TN(k))+'</option>'});sel.innerHTML=h;sel.value=v;if(!sel.value&&$('type'))sel.value=$('type').value}
function list(){var L=$('rtL'),n=0;L.innerHTML='';
 var row=function(html,del,msg){var d=document.createElement('div');d.style.cssText='border-bottom:1px solid #eee;padding:4px;font-size:13px';d.innerHTML=html+' <button type="button" class="btn sec" style="padding:1px 8px">✕ امسح</button>';
  var b=d.querySelector('button');b.onclick=function(){if(!b.dataset.s){b.dataset.s=1;b.textContent='✕ متأكد؟';return}del();list();drawBox();$('rtM').textContent=msg};L.appendChild(d)};
 TS().forEach(function(t){var r=get(t);if(!r)return;n++;row('<b>📄 '+esc(TN(t))+'</b> <span class="note">· '+esc(r.name)+'</span>',function(){localStorage.removeItem(KEY(t));delete RZ[t]},'اتمسح قالب «'+TN(t)+'».')});
 var D=getD();if(D){n++;row('<b>📚 الدفوع</b> <span class="note">· '+esc(D.name)+' · '+toAr(D.list.length)+' دفع</span>',function(){localStorage.removeItem(DK);SEL={}},'اتمسح ملف الدفوع.')}
 $('rtN').textContent=n?'('+toAr(n)+')':''}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){$('rtM').textContent='⚠ المساحة مش كفاية لحفظ الملف ده — صغّره (شيل الصور) وارفعه تاني.';return false}}
async function readDocx(f){var buf=new Uint8Array(await f.arrayBuffer()),z;try{z=await JSZip.loadAsync(buf)}catch(e){throw Error('الملف ده مش بيتقري — لازم يكون Word بصيغة docx.')}var d=z.file('word/document.xml');if(!d)throw Error('الملف ده مش بيتقري — لازم يكون Word بصيغة docx.');return {buf:buf,x:await d.async('string')}}
types();list();drawBox();
$('rtF').onchange=async function(){var f=this.files[0];this.value='';if(!f)return;var t=$('rtT').value,M=$('rtM');
 if(!t){M.textContent='⚠ اختار نوع المذكرة الأول (أو «كل الأنواع»).';return}
 try{var R=await readDocx(f),r=scan(R.x);
  if(r.miss.length){M.textContent='⚠ القالب لم يُحفظ. عدّل في Word ثم ارفعه تاني:\n• '+r.miss.join('\n• ')+(r.note.length?'\n• '+r.note.join('\n• '):'');return}
  if(!store(KEY(t),{name:f.name,b:b64of(R.buf),apps:r.apps.length,t:Date.now()}))return;await prep(t);
  M.textContent='✓ اتحفظ قالب «'+TN(t)+'». علّم دفوعك جنب «إنشاء المذكرة» فتتحط فيه بين «الدفاع» و«بناء عليه».'+(r.note.length?'\n• '+r.note.join('\n• '):'');list()}
 catch(e){M.textContent='⚠ '+e.message}};
$('rdF').onchange=async function(){var f=this.files[0];this.value='';if(!f)return;var M=$('rtM');
 try{var R=await readDocx(f),L=parseDefs(R.x);
  if(!L.length){M.textContent='⚠ ملف الدفوع لم يُحفظ — مش لاقي عناوين. اكتب عنوان كل دفع في سطر لوحده بخط عريض (Bold)، ونص الدفع تحته.';return}
  if(!store(DK,{name:f.name,list:L,t:Date.now()}))return;SEL={};
  M.textContent='✓ اتحفظ ملف الدفوع — '+toAr(L.length)+' دفع:\n• '+L.map(function(d){return d.t}).join('\n• ');list();drawBox()}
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
var oDoc=E.docXml;E.docXml=function(x,c,ps){var tk=c&&RZ[c.type]?c.type:ALL,R=RZ[tk],z=lastBase,sel=selDefs();lastBase=null;note='';
 if(!z||x.indexOf('{{BODY}}')<0)return oDoc.apply(this,arguments);
 if(!R){if(sel.length)note=' — ⚠ دفوعك محتاجة قالب مذكرة، فطلعت بشكل البرنامج ودفوعه';return oDoc.apply(this,arguments)}
 if(!sel.length){var n=(c.defs||[]).length;if(n!==R.apps){note=' — ⚠ علّم دفوعك، أو قالب «'+TN(tk)+'» فيه '+toAr(R.apps)+' دفع والمذكرة فيها '+toAr(n)+'، فطلعت بشكل البرنامج';return oDoc.apply(this,arguments)}}
 var y;try{y=fill(R.x,c,ps,sel.length?sel:null)}catch(e){note=' — ⚠ قالب «'+TN(tk)+'»: '+e.message+'، فطلعت بشكل البرنامج';return oDoc.apply(this,arguments)}
 Object.keys(z.files).forEach(function(k){z.remove(k)});R.F.forEach(function(f){z.file(f[0],f[1])});note=' — بشكل قالب «'+TN(tk)+'»'+(sel.length?' بدفوعك ('+toAr(sel.length)+')':'');return y};
var gm=$('genMsg');if(gm)new MutationObserver(function(){if(note&&/^تم:/.test(gm.textContent)&&gm.textContent.indexOf(note)<0){var n=note;note='';gm.textContent+=n}}).observe(gm,{childList:true,characterData:true,subtree:true});
}catch(e){console.warn('قالب مذكرة',e)}})();
