#!/usr/bin/env python3
"""يحط المراجعة اللغوية لمذكرات الرأي جوه index.html من نفس محرك naib/lint.js (القواعد + القاموس + الشاشة).
الاستخدام: python3 tools/mkoplint.py   — لو نص متوقع مش موجود بيقف بخطأ ومابيكتبش حاجة."""
import os,re,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(p): return open(os.path.join(ROOT,p),encoding='utf8').read()
t=rd('naib/lint.js')
def R(a,b,n=1):
    global t
    if t.count(a)!=n: sys.exit('✗ mkoplint: لقيت %d بدل %d: %s'%(t.count(a),n,a[:80]))
    t=t.replace(a,b)
def cut(a,b,new=''):
    global t
    i=t.find(a); j=t.find(b,i)
    if i<0 or j<0: sys.exit('✗ mkoplint: حدود مش موجودة: '+a[:60])
    t=t[:i]+new+t[j:]
i=t.index('*/')+2; t='/* مراجعة لغوية قبل حفظ مذكرات الرأي — مولّدة من naib/lint.js بـ tools/mkoplint.py */'+t[i:]
R('if(!window.ENG)return;','')
cut('var oL=ENG.legal;','/* ===== (ب) القاموس')
R("function CXN(){var o={};['names','prisoner','lawyer'].forEach(function(i){o[i]=($(i)||{}).value});return o}\n",'function CXN(){return CX.nm||{}}\n')
cut('function vis(e){','/* مذكر/مؤنث')
R('ENG.toAr(','lgAr(',t.count('ENG.toAr('))
R('function check(f){',"""var lgAr=function(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})},CX={};
function check(f){""")
R("RP=f.el.id==='reply'||!f.el.id&&!f.el.dataset?[]:inReply(t),Q=quoted(t),NA=names(),c=window.__ctx();","RP=[],Q=[],NA=CX.na||{},c={g:CX.g};")
R("if(DIC){var re=/[ء-ي\\u064B-\\u0652ـ]+/g","if(DIC&&f.k!=='c'){var re=/[ء-ي\\u064B-\\u0652ـ]+/g")
cut('window.__lugha={','/* ===== (د) الشاشة')
R(',o0=repLines();',';')
cut(' /* تصليح رد الجهة بيوصل','function learn(x)','}\n')
cut('function jump(x){',"}catch(e){console.warn('٣٫٤٠",'@@OP@@\n')
R('claudeBtn(F,function(N){N.forEach(function(x){if(!I.some(function(y){return y.f.el===x.f.el&&y.i<x.i+x.a.length&&y.i+y.a.length>x.i}))I.push(x)});I.sort(function(a,b){return a.i-b.i});draw()})}','}')
R('<button type="button" class="btn sec" id="lgCl" hidden>🔎 راجعها بـClaude كمان</button>','')
R("$('lgBk').onclick=function(){close();var x=I.filter(function(y){return y.i>=0})[0];if(x)jump(x)};","$('lgBk').onclick=function(){close();go(false)};")
R('OKS=sig(F);close();go()}','close();go(true)}')
R(' <button type="button" class="btn sec" data-go>روح لمكانها</button>','')
R("r.querySelector('[data-go]').onclick=function(){close();jump(x)};",'')
R("<small>المتعلّم عليه هيتصلّح. الكلام المنقول (رد الجهة ونصوص الأحكام) مش متعلّم، راجعه بنفسك.</small>","<small id=\"lgw\"></small><br><small>سيُصحَّح المؤشَّر عليه فقط. منطوق الحكم منقول بنصه، فلا يُؤشَّر عليه تلقائياً.</small>")
R("'صلّح '+lgAr(n)+' واحفظ المذكرة'","'تصحيح '+lgAr(n)+' وحفظ المذكرة'")
R('احفظ المذكرة من غير تصليح','حفظ المذكرة دون تصحيح');R('✓ احفظ المذكرة','✓ حفظ المذكرة');R('ارجع أعدّل','رجوع للتعديل');R('الكلمة صح</button>','الكلمة صحيحة</button>')
R("'مش فى القاموس':'مش فى القاموس — راجعها'","'غير موجودة في القاموس':'غير موجودة في القاموس — راجعها'");R("'تاريخ مش صحيح'","'تاريخ غير صحيح'");R('(تتشال)','(حذف)');R('مفيش ملاحظات تانية','لا توجد ملاحظات أخرى');R('أقواس ناقصة: مفتوح ','أقواس غير مكتملة: مفتوح ');R('ومقفول ','ومغلق ')
R("placeholder=\"الصح\"","placeholder=\"الصواب\"");R('aria-label="صلّح"','aria-label="تصحيح"')
R('#lgx .cl{','#lgx button{font:inherit;font-weight:600;border:0;border-radius:8px;padding:9px 16px;min-height:40px;cursor:pointer;background:#1f3b4d;color:#fff;width:auto;flex:none}#lgx button.sec{background:#e6eef2;color:#1f3b4d}#lgx .it button{padding:4px 10px;min-height:0;font-size:13px}#lgx input{background:#fff;color:#1f2a33;border:1px solid #bbb;border-radius:6px}#lgx .it input[type=checkbox]{width:20px;min-width:20px}#lgx .cl{')
R('var NM={','/* ألفاظ الأحكام */\n"دشتت ودشتت بالتصالح قطعيا للتقادم بألا بالحفظ لوجه".split(" ").forEach(function(x){MY[x]=1});\nvar NM={')
R("console.warn('٣٫٤٠ المراجعة اللغوية',e)","console.warn('المراجعة اللغوية للرأي',e)")
R('@@OP@@','''/* ===== مذكرة الرأي ===== */
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h+'.'+s.length}
function opFields(o){var F=[],r=(o.ty||'n')==='r';function add(get,set,n,k){var v=String(get()==null?'':get());if(!v.trim())return;F.push({n:n,k:k,set:set,v0:v,el:{value:v,dispatchEvent:function(){}}})}
 add(function(){return (o.f.facts||[]).join('\\n')},function(v){o.f.facts=v.split('\\n')},'الوقائع','g');
 add(function(){return o.f.cs},function(v){o.f.cs=v},'القضايا المطلوب محوها','c');
 if(r){add(function(){return o.fv},function(v){o.fv=v},'تطبيق الحكم — لصالح الدولة','g');add(function(){return o.ag},function(v){o.ag=v},'تطبيق الحكم — ضد الدولة','g')}
 else add(function(){return o.app},function(v){o.app=v},'تطبيق الحكم','g');
 add(function(){return o.vd},function(v){o.vd=v},'منطوق الحكم','q');return F}
function opSig(F){return hash(F.map(function(f){return f.el.value}).join('\\u0001'))}
/* true = كمّل الحفظ · false = رجوع للتعديل */
window.opLugha=async function(o){try{
 await Promise.race([dicReady,new Promise(function(q){setTimeout(q,4000)})]);
 var F=opFields(o);if(!F.length||o.lgs===opSig(F))return true;
 var na={};strip((o.f.pl||'')+' '+(o.f.df||'')).split(/[^ء-ي]+/).forEach(function(x){if(x){na[x]=1;na['و'+x]=1;na['ل'+x]=1}});CX={g:{m:'m',f:'f'}[o.f.kind]||'',na:na,nm:{names:o.f.pl}};
 var I=[];F.forEach(function(f){I=I.concat(check(f))});if(!I.length){o.lgs=opSig(F);return true}
 return await new Promise(function(res){show(F,I,function(ok){if(!ok){res(false);return}
  var ch=0;F.forEach(function(f){if(f.el.value!==f.v0){f.set(f.el.value);ch=1}});o.lgs=opSig(F);if(ch){try{ro()}catch(e){}}try{saveDraft()}catch(e){}res(true)});
  $('lgw').textContent='الدعوى '+lgAr(o.f.no||'—')+' لسنة '+lgAr(o.f.yr||'—')+' — '+(o.f.pl||'')})}
 catch(e){console.warn('المراجعة اللغوية للرأي',e);return true}};
window.__oplg={check:function(k,v,g){CX={g:g||'',na:{}};return check({el:{value:v},k:k,n:''}).map(function(x){return [x.a,x.b,x.y,x.on]})},ready:dicReady,fix:fixText};
/* إملاء نص القالب نفسه (قبل ما بيانات الدعوى تدخل فيه) — swapAll بتحافظ على التنسيق */
var TR=SURE.map(function(x){return [x[0],function(m){return typeof x[1]==='function'?x[1].apply(null,[].slice.call(m).concat([m.index,m.input])):x[1].replace(/\\$(\\d)/g,function(q,d){return m[d]||''}).replace('~',' ')},x[2]]});
TR.unshift([/(?<![ء-ي])[أا]ما ان(?![ء-ي])/g,function(){return 'أما أن'},'همزة'],[/الال[يى](?![ء-ي])/g,function(){return 'الآلي'},'همزة']);
window.opTplFix=function(x){try{return x.replace(/<w:p[ >](?:(?!<w:p[ >])[\\s\\S])*?<\\/w:p>/g,function(m){var t=ptext(m);if(!t.trim()||fixText(t)===t)return m;var y=m;for(var q=0;q<4;q++){var z=swapAll(y,TR,null);if(z===y)break;y=z}return y})}catch(e){console.warn('إملاء قالب الرأي',e);return x}}''')
R("esc(x.y)+(x.q","esc(FS(x.y))+(x.q")
R('function row(x){',"function FS(y){return y.replace('هاء مش تاء مربوطة','هاء لا تاء مربوطة').replace('كلمتين لازقين','كلمتان ملتصقتان')}\n function row(x){")
if '</script' in t: sys.exit('✗ </script')
A,B='<!-- oplint -->','<!-- /oplint -->'
s=rd('index.html'); block=A+'<script>\n'+t+'\n</script>'+B
if A in s: s=s[:s.index(A)]+block+s[s.index(B)+len(B):]
else:
    k=s.rindex('</body>'); s=s[:k]+block+'\n'+s[k:]
open(os.path.join(ROOT,'index.html'),'w',encoding='utf8',newline='\n').write(s); print('✓ oplint',len(block))
