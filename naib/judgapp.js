/* التعرف على «التطبيق» في أسباب الحكم (٢١-١٢-٢٠٢٦) — مشترك بين التسجيل الجنائي ونائب الدولة.
   judgApp(نص الحكم) ← {ok, s, e, text, how, reg, why}
   s/e = بداية ونهاية التطبيق في النص الأصلي · how = العلامة اللي اتعرف بيها · reg = الحكم تسجيل جنائي · why = السبب لو مفيش تطبيق */
window.judgApp=function(raw){
 raw=String(raw||'');
 /* نسخة موحّدة الحروف، ومعاها مكان كل حرف في النص الأصلي */
 var N='',M=[],i,c,k;
 for(i=0;i<raw.length;i++){c=raw[i];k=raw.charCodeAt(i);
  if((k>=0x64B&&k<=0x65F)||k===0x640||k===0x670||(k>=0x200B&&k<=0x200F)||(k>=0x202A&&k<=0x202E))continue;
  if('أإآٱ'.indexOf(c)>=0)c='ا';else if(c==='ى')c='ي';else if(c==='ة')c='ه';else if(k===0xA0||c==='\t'||c==='\r')c=' ';
  else if(k>=0x660&&k<=0x669)c=String(k-0x660);else if(k>=0x6F0&&k<=0x6F9)c=String(k-0x6F0);
  N+=c;M.push(i)}
 M.push(raw.length);
 var blank=function(m){return m.replace(/[^\n]/g,' ')};
 var HDR=/(?:(?:^|\n)[ ]*(?:ال)?حكم|تابع\s+(?:ال)?حكم)\s+في\s+(?:الدعوي|القضيه|الطعن)\s+رقم[^\n]{0,60}?لسن[هة]\s*\(?\d+\)?(?:\s*(?:قضائيه|ق(?![ء-ي])\.?))?[ .]*/g;
 /* رؤوس الصفحات «تابع الحكم في الدعوى رقم …» مش من النص */
 var HP=[];N=N.replace(HDR,function(m){HP.push(arguments[1]+m.length);return blank(m)});
 var r={ok:false,s:-1,e:-1,text:'',how:'',reg:/تسجيل\S*\s+(?:ال)?جنا[ئي]|المسجلين|مسجل\s+خطر|المعلومات\s+الجنائي|البحث\s+الجنائي|كارت\s+المعلومات/.test(N),why:''};
 var last=function(re,to){var m,x=null;re.lastIndex=0;while((m=re.exec(N))&&m.index<to)x=m;return x};
 var vd=last(/حكمت\s+المحكمه/g,N.length),lim=vd?vd.index:N.length;
 var bs=last(/فل?ل?هذه\s+(?:ال)?اسباب/g,lim+1);if(bs)lim=bs.index;
 while(lim>0&&/["“”\s]/.test(N[lim-1]))lim--;
 var bm=/(?:^|\n)\s*(?:المحكمه\s*[:.]?\s*(?=\n|بعد)|بعد\s+الاطلاع)/.exec(N)||/بعد\s+الاطلاع\s+علي\s+الاوراق/.exec(N);
 var B=bm&&bm.index<lim?bm.index+bm[0].length:0;
 if(!vd&&!bm){r.why='الملف مش باين إنه حكم';return r}
 /* النهاية: فقرة المصروفات («من يخسر الدعوى يلزم…») */
 var E=lim,m,cr=/(?:و?من\s+|و)?حيث\s/g;cr.lastIndex=B;
 while((m=cr.exec(N))&&m.index<lim){var t=N.slice(m.index,lim);if(t.length<700&&/مصروف|مصاريف|184/.test(t)&&/خسر|خاسر|عن\s+المصروف|عن\s+المصاريف|اجيب|اخفق|تلتزم|يلزم|يلتزم|تلزم|المصروفات\s+عملا/.test(t)&&!/ما\s+تقدم/.test(t.slice(0,60)))E=m.index}
 /* آخر حكم مستشهَد به: «الطعن رقم … لسنة … ق … جلسة …» */
 var CE=function(to){var x,z=-1,re=/(?:ال)?طع(?:ن|ون)\s+(?:رقم|ارقام)\s*\(?\d+\)?\s*لسن[هة]\s*\d+/g;re.lastIndex=B;
  while((x=re.exec(N))&&x.index<to){var g=N.slice(x.index,Math.min(to,x.index+600)),h=g.search(/\n\s*(?:و?من\s+|و)?حيث\s|(?:و?من\s+|و)حيث\s+ان/);if(h>0)g=g.slice(0,h);
   var d=null,q=/جلس[هة]\s*\d{1,4}\s*[\/_.\-–]\s*\d{1,2}\s*[\/_.\-–]\s*\d{1,4}\s*م?|بذات\s+الجلسه/g,y;while(y=q.exec(g))d=y;
   var f=d?d.index+d[0].length:x[0].length,w=/^[^\n)}\]]{0,40}[)}\]]+\s*\.?|^\s*\./.exec(g.slice(f));z=Math.max(z,x.index+f+(w?w[0].length:0))}
  return z};
 var cit=CE(E);
 /* العبارات اللي بيبدأ بيها التطبيق */
 var LEAD='(?:(?:و?من\\s+|و)?حيث\\s+(?:ان(?:ه|ها)?\\s*)?[،,؛:]?\\s*(?:و\\s*)?)?';
 var FORM=new RegExp('(^|[\\s.،؛:)}\\]"])('+LEAD+'(?:و\\s*)?(?:علي\\s+)?(?:ب?(?:ال)?(?:هدي|تطبيق|ترتيب|بناء|تاسيس|استناد|اعمال|انزال|نزول|امتثال))ا?ء?ا?\\s+(?:علي\\s+|عن\\s+)?(?:ل|ب)?(?:كل\\s+|جميع\\s+)?ما\\s+(?:تقدم|سلف|سبق))','g');
 var FACT=/(?:و?لما\s+كان|وكان|ومتي\s+كان)\S*\s+(?:ذلك\s*[،,؛]?\s*(?:و)?(?:كان\S*\s+)?)?(?:ال)?(?:ثابت|بين|بادي|مدع)|(?:فان|ان)\s+الثابت|دعوا(?:ه|ها|هم|هما)\s+(?:الماثله|الراهنه)/;
 var L=[];FORM.lastIndex=B;while((m=FORM.exec(N))&&m.index<E){L.push({p:m.index+m[1].length,q:m.index+m[0].length})}
 var par=function(p){var z=N.indexOf('\n',p);return z<0||z>E?E:z};
 L.forEach(function(x){var a=N.slice(x.q,Math.min(E,x.q+90)),b=N.slice(x.q,Math.min(E,x.q+420));x.d=FACT.test(a);x.w=FACT.test(b)||/المدع(?:ي|ون|ين)/.test(b)});
 var first=function(f){for(var z=0;z<L.length;z++)if(f(L[z]))return L[z];return null};
 var S=first(function(x){return x.d});if(S)r.how='عبارة + وقائع الدعوى';
 if(!S&&(S=first(function(x){return x.p>=cit&&x.w})))r.how='عبارة بعد آخر حكم للعليا';
 if(!S&&(S=first(function(x){return x.w&&cit<0})))r.how='عبارة';
 if(!S){/* من غير «ما تقدم»: أول «ولما كان الثابت / ومن حيث إن الثابت / ولما كان المدعي» بعد آخر حكم مستشهَد به */
  var F2=new RegExp('(^|[\\s.،؛:)}\\]])('+LEAD+'(?:(?:و?لما\\s+كان|وكان|ومتي\\s+كان)\\S*\\s+(?:(?:ما\\s+تقدم|ذلك)\\s*[،,؛]?\\s*(?:و\\s*)?(?:كان\\S*\\s+)?)?|(?:و?من\\s+|و)?حيث\\s+ان\\s+)(?:ال)?(?:ثابت|بين\\s+من|بادي|مدع\\S*\\s+(?:قد\\s+)?(?:اقام|لم)))','g');
  F2.lastIndex=Math.max(B,cit);if((m=F2.exec(N))&&m.index<E){S={p:m.index+m[1].length};r.how='«ولما كان الثابت»'}
  else{F2.lastIndex=B;if(cit>=0&&(m=F2.exec(N))&&m.index<E){S={p:m.index+m[1].length};r.how='«ولما كان الثابت»'}}}
 if(!S){
  /* صفحة ناقصة: كلام قبل رأس الصفحة منتهي بنقطة واللي بعده بادئ من نص جملة */
  var cutp=HP.some(function(h){if(h<B||h>lim)return false;var a=N.slice(0,h).replace(/\s+$/,''),b=N.slice(h).replace(/^\s+/,'');return /[."”)؛]$/.test(a)&&/^[ء-ي]/.test(b)&&!/^(?:و|ف|ك|ل|من\s|حيث|ثانيا|اولا|ثالثا|الماده|الامر)/.test(b)});
  r.why=cutp?'مفيش تطبيق — الملف ناقص، جزء من الأسباب واقع':'مفيش تطبيق في الحكم ده';return r}
 var e=E;while(e>S.p&&/\s/.test(N[e-1]))e--;
 r.ok=true;r.s=M[S.p];r.e=e>=N.length?raw.length:M[e-1]+1;
 /* النص من غير رؤوس الصفحات، والجملة اللي اتقطعت بين صفحتين بترجع سطر واحد */
 var o='',h=false;raw.slice(r.s,r.e).split('\n').forEach(function(x){x=x.trim();if(!x)return;if(window.judgApp.hdr(x)){h=true;return}
  o+=!o?x:(h&&!/[.:؛]\s*-?$/.test(o)&&!/^[\d٠-٩]{1,2}\s*[-–)]/.test(x)?' ':'\n')+x;h=false});r.text=o;
 return r};
/* سطر رأس صفحة؟ */
window.judgApp.hdr=function(x){x=String(x).replace(/[\u064B-\u065F\u0640]/g,'').trim();return x.length<90&&/^(?:تابع\s+)?(?:ال)?حكم\s+في\s+(?:الدعوى|الدعوي|القضية|الطعن)\s+رقم/.test(x)};
/* القضايا اللي في التطبيق وتصرف كل واحدة: [{no,yr,t:'١١٠٩ لسنة ٢٠٢٠ جنح …',tf:'قضي فيها …'}]
   ١) القايمة المرقّمة «١- القضية رقم …» والتصرف في نفس السطر · ٢) لو التصرف مكتوب بعدها: «القضية الأولى / الثانية» أو «البند رقم (١)» */
window.judgApp.cases=function(app){
 var D=function(x){return String(x).replace(/[\u064B-\u065F\u0640]/g,'').replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/([\d]{1,4})\s*_\s*(\d{1,2})\s*_\s*(\d{1,4})/g,'$1/$2/$3').replace(/\s+/g,' ').trim()};
 var V='(?:قض[يى]|قد\\s+قض[يى]|صدر|قد\\s+صدر|حفظت|تم\\s+حفظ|تم\\s+التصرف|[أا]مرت|مقيدة\\s+ضد|انقض|[أا]لا\\s+وجه|بتاريخ|بجلسة|حكم\\s|حكمت)';
 var trim=function(x){return x.replace(/^[\s،,؛.\-–(]+|[\s،,؛.\-–]+$/g,'').trim()};
 var bal=function(x){return x.split(')').length>x.split('(').length?x.replace(/\)\s*$/,''):x};
 var src=function(x){var i=x.search(/\s*[،,\-–]?\s*(?:-\s*)?(?:وذلك\s+)?وفق[اأ]?\s+(?:ل|لل)?(?:ا)?(?:ثابت|لثابت|لثابت|لما\s+هو\s+ثابت)/);if(i<0)i=x.search(/\s*[،,\-–]?\s*(?:وذلك\s+)?وفقا\s+للثابت/);return i>5?x.slice(0,i):x};
 var L=String(app||'').split('\n').map(D),o=[],aft=[];
 L.forEach(function(x){var m=/^(\d{1,2})\s*[-–.)]+\s*(?:(?:ال)?قضية\s+)?(?:رقم\s+)?\(?\s*(\d{1,7})\s*\)?\s+لسنة\s+(\d{4})\s*م?\s*(.*)$/.exec(x);
  if(!m||+m[1]!==o.length+1){if(o.length)aft.push(x);return}
  aft=[];var rest=m[4],id=rest,tf='',a=/\(\s*(?=[^()]*(?:قضي|حكم|صدر|حفظ|انقض|براء|تصالح|وجه|سقوط|حبس|غرام|[إا]يقاف|وقف))/.exec(rest),b=new RegExp('(?:\\s*[،,\\-–]\\s*|\\s+)(?:و\\s*)?(?='+V+')').exec(rest);
  if(a&&(!b||a.index<=b.index)){id=rest.slice(0,a.index);tf=bal(rest.slice(a.index+a[0].length).replace(/\s*[.،]?\s*$/,''))}
  else if(b){id=rest.slice(0,b.index);tf=src(rest.slice(b.index+b[0].length))}
  if(tf)id=id.replace(/\s*[-–]\s*\([^()]*\)\s*[-–]?\s*$/,'');
  o.push({no:m[2],yr:m[3],t:trim(m[2]+' لسنة '+m[3]+' '+id),tf:trim(tf)})});
 if(o.length>1&&o.some(function(x){return !x.tf})){
  var T=aft.join(' '),OR=['ال[أا]ولى?ي?','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة'],K=[];
  o.forEach(function(x,i){if(!OR[i])return;var m=new RegExp('(?:ال|لل)قضية\\s+'+OR[i]+'(?![ء-ي])|(?:ال|لل)قضية\\s+(?:الواردة\\s+)?(?:ب|في\\s+)?البند\\s+(?:رقم\\s+)?[(]\\s*'+(i+1)+'\\s*[)]').exec(T);if(m)K.push({i:i,p:m.index,q:m.index+m[0].length})});
  K.sort(function(a,b){return a.p-b.p});
  K.forEach(function(k,j){if(o[k.i].tf)return;var g=T.slice(k.q,j+1<K.length?K[j+1].p:k.q+700),m=/(?<![ء-ي])(?:قض[يى]\s+فيها|قض[يى]|صدر|انقضت|تم\s+حفظ|حفظت|مقيدة\s+ضد)/.exec(g);if(!m)return;g=g.slice(m.index);
   var e=g.search(/\s*[،,؛.]\s*(?:ولم\s|وهو\s|ولما\s|وكان\s|ومن\s+ثم|فمن\s+ثم|و?[أا]ما\s|بينما|و?بالنسبة|الأمر|الامر|وحيث|ومن\s+حيث|كما\s)|[؛]|\.(?:\s|$)|\s+(?:و?[أا]ما\s+)?بالنسبة/);if(e>0)g=g.slice(0,e);if(g.length<350)o[k.i].tf=trim(g)})}
 return o};
