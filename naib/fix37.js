/* ٣٫٣٨ (٢١-١٢-٢٠٢٦): اتشال كارت «حكم Word» اللى نزل فى ٣٫٣٧ — البرنامج رجع زى ٣٫٣٦ بالظبط. الملف ده لرقم النسخة بس */
(function(){try{
var $=function(i){return document.getElementById(i)};
var VT='نسخة ٣٫٣٨ · ٢١-١٢-٢٠٢٦';
var VH='نسخة ٣٫٣٨ — أُنشئت ٢١-١٢-٢٠٢٦\nالجديد: اتشال كارت «حكم Word» من تاب «تسجيل»، والبرنامج رجع زى ما كان فى ٣٫٣٦.';
/* رقم النسخة */
var V=$('ver');if(V){(function walk(n){if(n.nodeType===3){if(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/نسخة\s*[٠-٩0-9]+[٫.][٠-٩0-9]+\s*·\s*[٠-٩0-9\-]+/,VT)}else n.childNodes.forEach(walk)})(V);
 var oc=V.onclick;if(typeof oc==='function'){V.onclick=function(ev){var B=window.alert,done=0;window.alert=function(msg){if(!done){done=1;window.alert=B;return B.call(window,VH+'\n\n'+msg)}return B.apply(window,arguments)};try{return oc.call(this,ev)}finally{window.alert=B}}}}
}catch(e){console.warn('٣٫٣٨',e)}})();
