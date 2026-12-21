/* ٣٫٣٧ (٢١-١٢-٢٠٢٦): كارت «⚖️ حكم Word» فى تاب «تسجيل» — بيتعرف على تطبيق الحكم، وبينقل القضايا وتصرفها لخانة «القضايا» (التعرف نفسه فى judgapp.js، مشترك مع التسجيل الجنائي) */
(function(){try{
var $=function(i){return document.getElementById(i)},A=ENG.toAr;
var VT='نسخة ٣٫٣٧ · ٢١-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٧ — أُنشئت ٢١-١٢-٢٠٢٦\nالجديد: فى تاب «تسجيل» كارت «⚖️ حكم Word»: ارفع حكم أو أكتر، والبرنامج يطلع تطبيق الحكم لوحده، ويقول لو الحكم مش تسجيل جنائى أو مفيهوش تطبيق، وبزرار واحد ينقل القضايا وتصرف كل قضية لخانة «القضايا».';
var esc=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')};
/* نص ملف الورد: كل فقرة فى سطر */
function rd(f){if(/\.txt$/i.test(f.name))return f.text();
 if(!/\.docx$/i.test(f.name))return Promise.reject(Error('الملف لازم يكون Word جديد (docx) — افتح القديم فى Word واحفظه docx'));
 return f.arrayBuffer().then(function(b){return JSZip.loadAsync(b)}).then(function(z){return z.file('word/document.xml').async('string')}).then(function(x){
  var d=new DOMParser().parseFromString(x,'application/xml'),W='http://schemas.openxmlformats.org/wordprocessingml/2006/main',o=[];
  [].forEach.call(d.getElementsByTagNameNS(W,'p'),function(p){var s='';[].forEach.call(p.getElementsByTagNameNS(W,'*'),function(e){if(e.localName==='t')s+=e.textContent;else if((e.localName==='tab'&&e.parentNode.localName==='r')||e.localName==='br')s+=' '});o.push(s)});return o.join('\n')})}
function info(t){var N=ENG.toEn?ENG.toEn(t):t.replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}),r=window.judgApp(t),m=/في\s+الدعوى\s+رقم\s*:?\s*(\d+)\s*لسنة\s*(\d+)/.exec(N);
 r.no=m?m[1]:'';r.yr=m?m[2]:'';r.cs=r.ok&&r.reg?window.judgApp.cases(r.text):[];
 if(r.ok&&r.reg&&!r.cs.length){/* قضية واحدة مكتوبة جوه الفقرة */
  var q=r.text.replace(/[\u064B-\u065F\u0640]/g,'').replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/(\d{1,4})\s*_\s*(\d{1,2})\s*_\s*(\d{1,4})/g,'$1/$2/$3').replace(/\s+/g,' '),
   k=/قضية\s+رقم\s+\(?(\d+)\)?\s+لسنة\s+(\d{4})\s*م?\s*((?:جنح|جناي|مخالف|إدار|ادار)[^،,.؛()]{0,60}?(?:\s*[،,]?\s*و?(?:ال)?(?:مقيدة|مستأنفة)\s+برقم\s+\d+\s+لسنة\s+\d{4}[^،,.؛()]{0,45}?)?)(?=\s*[،,.؛()]|\s+(?:و?قد\s|قض[يى]|صدر|بشأن|مع\s|أن\s|ولما|وكان|المذكورة|المشار))/.exec(q);
  if(k)r.cs=[{no:k[1],yr:k[2],t:(k[1]+' لسنة '+k[2]+' '+k[3]).replace(/\s*[،,]\s*(?=و)/g,' ').trim(),tf:one(q)}]}
 return r}
/* تصرف القضية الواحدة */
function one(q){var m=/(?<![ء-ي])(?:قض[يى]\s+فيها|قض[يى]\s+بانقضا|صدر\s+(?:بها|فيها|قرار)|انقضت|تم\s+حفظ|حفظت|مقيدة\s+ضد)/.exec(q);if(!m)return '';var g=q.slice(m.index,m.index+700),e=g.search(/\s*[،,؛.]\s*(?:ولم\s|وهو\s|ولما\s|وكان\s|ومن\s+ثم|فمن\s+ثم|الأمر|الامر|وحيث|ومن\s+حيث|كما\s|وأن\s)|؛|\.(?:\s|$)/);if(e>0)g=g.slice(0,e);return g.length<420?g.trim():''}
window.__judgInfo=info;
var c=document.createElement('details');c.className='card regOnly';c.id='jdCard';
c.innerHTML='<summary style="cursor:pointer;font-weight:700;font-size:17px">⚖️ حكم Word — تطبيق الحكم</summary><div class="row" style="margin-top:8px"><label class="btn sec" style="cursor:pointer">📎 ارفع حكم أو أكتر (Word)<input type="file" id="jdF" accept=".docx,.txt" multiple hidden></label><span class="note" id="jdMsg"></span></div><div id="jdOut"></div>';
var an=$('rollc');if(!an)throw Error('rollc');an.parentNode.insertBefore(c,an);
try{c.classList.toggle('hidden',!(window.__isReg&&window.__isReg($('type').value)))}catch(_){}
function show(f,r,er){var d=document.createElement('details');d.style.cssText='border:1px solid #b9c7bd;border-radius:8px;padding:8px 10px;margin-top:8px';
 var bad=er||!r.ok,tag=er?'⚠ '+er:!r.reg?'⚪ مش تسجيل جنائى':r.ok?'✓ تسجيل جنائى':'⚠ '+r.why;if(!er&&!r.reg)tag+=r.ok?' — فيه تطبيق':' — '+r.why;
 d.innerHTML='<summary style="cursor:pointer"><b>'+(r&&r.no?A(r.no)+' لسنة '+A(r.yr):esc(f.name))+'</b> <span style="font-weight:700;color:'+(bad?'#b42318':r.reg?'#1e7b3c':'inherit')+'">'+esc(tag)+'</span></summary>'+(bad?'':'<div class="jdT" style="white-space:pre-wrap;line-height:1.9;max-height:45vh;overflow:auto;margin:8px 0">'+esc(A(r.text))+'</div><div class="row"><button type="button" class="btn sec" data-c>📋 نسخ التطبيق</button>'+(r.cs.length?'<button type="button" class="btn sec" data-p>⬇ انقل '+(r.cs.length===1?'القضية':'القضايا ('+A(r.cs.length)+')')+' وتصرفها لخانة «القضايا»</button>':'')+'<span class="note"></span></div>');
 $('jdOut').appendChild(d);if(bad)return;var n=d.querySelector('.note'),say=function(t){n.textContent=t};
 d.querySelector('[data-c]').onclick=function(){var t=A(r.text),ok=function(){say('✓ اتنسخ')},old=function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();var y=false;try{y=document.execCommand('copy')}catch(_){}a.remove();y?ok():say('⚠ النسخ مانفعش — حدّد النص وانسخه بإيدك')};
  try{navigator.clipboard.writeText(t).then(ok,old)}catch(_){old()}};
 var p=d.querySelector('[data-p]');if(p)p.onclick=function(){
  var cur=[];try{cur=JSON.parse($('regCases').value||'[]')||[]}catch(_){}
  var num=ENG.toEn?ENG.toEn($('num').value||''):$('num').value||'';num=num.replace(/[٠-٩]/g,function(x){return x.charCodeAt(0)-1632}).replace(/\D/g,'');
  if(num&&r.no&&num!==r.no&&!confirm('الحكم ده فى الدعوى '+A(r.no)+' والمذكرة اللى قدامك للدعوى '+A(num)+'.\nتنقل القضايا برضه؟'))return;
  if(cur.some(function(x){return x&&String(x.t||'').trim()})&&!confirm('خانة «القضايا» فيها قضايا مكتوبة. تتبدّل بقضايا الحكم؟'))return;
  var ad=(ENG.TYPES[$('type').value]||{}).rk==='ad';/* «تسجيل عادية» ملهاش خانة تصرف */
  $('regCases').value=JSON.stringify(r.cs.map(function(x){return{t:'القضية رقم '+A(x.t),tf:ad?'':A(x.tf)}}));
  try{window.__regVis&&window.__regVis()}catch(_){}try{window.__save&&window.__save()}catch(_){}document.dispatchEvent(new Event('input'));
  var e=r.cs.filter(function(x){return !x.tf}).length;say('✓ اتنقلت — راجعها فى خانة «القضايا»'+(ad?' · نوع «عادية» من غير تصرف؛ لو هتغيّر النوع اختاره الأول ودوس الزرار تانى':e?' · '+A(e)+' من غير تصرف، اكتبه بإيدك':''))};}
$('jdF').onchange=async function(){var fl=[].slice.call(this.files);this.value='';if(!fl.length)return;$('jdOut').innerHTML='';var n=0;
 for(var i=0;i<fl.length;i++){$('jdMsg').textContent='بيقرا '+A(i+1)+' من '+A(fl.length)+'…';try{var r=info(await rd(fl[i]));if(r.ok)n++;show(fl[i],r)}catch(e){show(fl[i],null,e.message||'الملف ماتقراش')}}
 $('jdMsg').textContent=A(n)+' من '+A(fl.length)+' فيهم تطبيق';if(fl.length===1&&$('jdOut').firstChild)$('jdOut').firstChild.open=true};
/* «بدء مذكرة جديدة» بيفضّى الكارت */
var nm=window.__newMemo;if(typeof nm==='function')window.__newMemo=function(){try{$('jdOut').innerHTML='';$('jdMsg').textContent=''}catch(_){}return nm.apply(this,arguments)};
/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var B=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=B;return B.call(window,VH+'\n\n'+msg)}return B.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=B}}}}
}catch(e){console.warn('٣٫٣٧',e)}})();
