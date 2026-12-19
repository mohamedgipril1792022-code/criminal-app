/* ٣٫٣٣ (١٩-١٢-٢٠٢٦): رأس المذكرة الجديد (العينة اللى وافق عليها الأستاذ جبريل ١٩-١٢)
   جدول من غير خطوط بـ٣ أعمدة: يمين الشعار وتحته «هيئة قضايا الدولة / قطاع … / قسم …»، فى النص «موضوعى …» و«رول ( … )»، شمال «مجلس الدولة / محكمة … / الدائرة …»
   - فى التسجيل الجنائى: لاسم محمد جبريل بس (tasgeel_who فاضى). الزملاء بيفضلوا بالشكل القديم أو بقالبهم */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣٣ · ١٩-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٣ — أُنشئت ١٩-١٢-٢٠٢٦\nالجديد: رأس المذكرة اتظبط زى العينة: الشعار وتحته «هيئة قضايا الدولة / قطاع القضاء الإداري الأول / قسم أفراد» على اليمين، «موضوعى …» ورقم الرول فى النص، و«مجلس الدولة / محكمة القضاء الإدارى / الدائرة» على الشمال، كل سطر فى مكانه من غير مسافات.';
if(!window.ENG||!ENG.docXml)return;
function dec(s){return String(s).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&')}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function tx(p){var s='';p.replace(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g,function(m,t){s+=dec(t)});return s}
function cl(s){return String(s).replace(/ـ/g,'').replace(/\s+/g,' ').trim().replace(/^قسم افراد/,'قسم أفراد').replace(/الاولى$/,'الأولى').replace(/الاولي$/,'الأولى').replace(/القضاء الادارى$/,'القضاء الإدارى').replace(/القضاء الاداري$/,'القضاء الإداري')}
function off(){try{return (localStorage.getItem('tasgeel_who')||'')!==''}catch(_){return false}} /* زميل فى التسجيل الجنائى */
var RPR='<w:rPr><w:rFonts w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="28"/><w:szCs w:val="28"/><w:rtl/><w:lang w:bidi="ar-EG"/></w:rPr>';
function P(t){return '<w:p><w:pPr><w:bidi/><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/><w:jc w:val="center"/>'+RPR+'</w:pPr><w:r>'+RPR+'<w:t xml:space="preserve">'+esc(t)+'</w:t></w:r></w:p>'}
function TC(w,inner,va){return '<w:tc><w:tcPr><w:tcW w:w="'+w+'" w:type="dxa"/><w:vAlign w:val="'+va+'"/></w:tcPr>'+inner+'</w:tc>'}
function head(y){var b=y.indexOf('<w:body>');if(b<0)return y;b+=8;var R=/<w:p[ >](?:(?!<w:p[ >])[\s\S])*?<\/w:p>/g,m,L=[],end=-1;R.lastIndex=b;
 while((m=R.exec(y))&&L.length<8){if(m.index!==(L.length?L[L.length-1].e:b)&&L.length)break;L.push({s:m.index,e:R.lastIndex,x:m[0],t:tx(m[0])});if(/الدائرة/.test(L[L.length-1].t)){end=R.lastIndex;break}}
 if(end<0||L.length<3||L[0].s!==b)return y;
 var d=/<w:drawing>[\s\S]*?<\/w:drawing>/.exec(L[0].x);if(!d)return y;
 var r=/(موضوع\S*\s+\S+)\s*رول\s*\(([^)]*)\)/.exec(L[0].t);if(!r)return y;
 var RT=[],LT=[];for(var i=1;i<L.length;i++){var p=L[i].t.trim().split(/\s{4,}/).filter(function(x){return x.trim()});if(!p.length)continue;RT.push(cl(p[0]));if(p.length>1)LT.push(cl(p[p.length-1]))}
 if(RT.length<2||LT.length<2)return y;
 var W=[3900,2500,3900],NB='<w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(function(k){return '<w:'+k+' w:val="nil"/>'}).join('')+'</w:tblBorders>';
 var rl=r[2].trim();
 var t='<w:tbl><w:tblPr><w:bidiVisual/><w:tblW w:w="10300" w:type="dxa"/><w:jc w:val="center"/>'+NB+'<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+W.map(function(w){return '<w:gridCol w:w="'+w+'"/>'}).join('')+'</w:tblGrid><w:tr>'
  +TC(W[0],'<w:p><w:pPr><w:bidi/><w:spacing w:before="0" w:after="40"/><w:jc w:val="center"/></w:pPr><w:r>'+d[0]+'</w:r></w:p>'+RT.map(P).join(''),'bottom')
  +TC(W[1],P(cl(r[1]))+P('رول ( '+(rl||'      ')+' )'),'center')
  +TC(W[2],LT.map(P).join(''),'bottom')+'</w:tr></w:tbl>';
 return y.slice(0,b)+t+y.slice(end)}
var oD=ENG.docXml;ENG.docXml=function(x,c,ps){var y=oD.apply(this,arguments);try{if(!off()&&typeof y==='string')y=head(y)}catch(e){console.warn('٣٫٣٣',e)}return y};
window.__hdr33=head;
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var A=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=A;return A.call(window,VH+'\n\n'+msg)}return A.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=A}}}}
}catch(e){console.warn('٣٫٣٣',e)}})();
