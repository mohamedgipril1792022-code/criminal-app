#!/usr/bin/env python3
"""يبني reg.html (تبويب «مذكرات الدفاع») من ملفات نائب الدولة في مجلد naib/.

الاستخدام:
  python3 tools/mkreg.py            يبني reg.html برقم النسخة الحالي في version.json
  python3 tools/mkreg.py --bump     يبني reg.html ويرفع نسخة البرنامج +١ (index.html + version.json)

لو أي خطوة أساسية مالقتش النص اللي بتغيّره، السكربت بيقف بخطأ ومابيكتبش حاجة.
"""
import json, os, re, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAIB = os.path.join(ROOT, 'naib')
AR = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')


def die(msg):
    sys.exit('✗ mkreg: ' + msg)


def rd(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def wr(p, s):
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)


def once(s, old, new, what):
    n = s.count(old)
    if n != 1:
        die('%s: لقيت النص %d مرة بدل مرة واحدة' % (what, n))
    return s.replace(old, new)


def rx_once(s, pat, repl, what, flags=re.S):
    out, n = re.subn(pat, repl, s, count=0, flags=flags)
    if n != 1:
        die('%s: لقيت النص %d مرة بدل مرة واحدة' % (what, n))
    return out


def drop_script(s, marker):
    """يشيل <script>…</script> اللي فيه marker (لو موجود)."""
    i = s.find(marker)
    if i < 0:
        return s, False
    a = s.rfind('<script', 0, i)
    b = s.find('</script>', i)
    if a < 0 or b < 0:
        die('مش لاقي حدود السكربت حوالين: ' + marker)
    return s[:a] + s[b + len('</script>'):], True


def naib_version(s):
    """أكبر «نسخة ٣٫NN» مذكورة في ملفات نائب الدولة."""
    best = None
    for m in re.finditer(r'نسخة\s*([٠-٩0-9]+)[٫.]([٠-٩0-9]+)', s):
        a = int(m.group(1).translate(str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')))
        b = int(m.group(2).translate(str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')))
        if a < 10 and (best is None or (a, b) > best):
            best = (a, b)
    return best


def build(code):
    idx = os.path.join(NAIB, 'index.html')
    if not os.path.exists(idx):
        die('مفيش naib/index.html')
    s = rd(idx)

    # ١) كل <script src="ملف.js"> موجود في naib/ يتحط جوه الصفحة
    def inl(m):
        fn = m.group(1)
        p = os.path.join(NAIB, fn)
        if '/' in fn or not os.path.exists(p):
            die('السكربت «%s» مش موجود في naib/' % fn)
        return '<script>\n' + rd(p) + '\n</script>'
    s = re.sub(r'<script\s+src="([^"]+\.js)"\s*>\s*</script>', inl, s)
    ver = naib_version(s)

    # ٢) علامة رقم النسخة
    i = s.find('<head>')
    if i < 0 or i > 500:
        die('<head> مش في أول الصفحة')
    i = s.index('\n', i) + 1
    s = s[:i] + '<!-- regcode:%d · منقولة من نائب الدولة (تبويب التسجيل) -->\n' % code + s[i:]

    # ٣) ملف البيانات على اللاب منفصل
    s = once(s, "})('naib');</script>", "})('tasgeel_reg');</script>", 'مفتاح بيانات اللاب')

    # ٤) العنوان، وشيل حاجات كلود (البحث، الصلاحيات، رسايل التأكيد والتحميل) — جوه <head> بس
    k = s.find('</head>')
    if k < 0:
        die('مفيش </head>')
    H, B = s[:k], s[k:]
    H = rx_once(H, r'<title>[^<]*</title>', '<title>مذكرات الدفاع — التسجيل</title>', 'العنوان')
    H = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', H)
    H = re.sub(r'<script type="application/json" id="claude-artifacts-manifest">.*?</script>\n?', '', H, flags=re.S)
    H, _ = drop_script(H, 'نسخة كلود: رسايل التأكيد والتحميل جوه الصفحة')
    s = H + '<style>#tabBar{display:none!important}</style>\n' + B
    # زرار التثبيت على الكمبيوتر
    s, _ = drop_script(s, "تثبيت على الكمبيوتر")

    # ٥) تبويب التسجيل بس، من غير شريط التبويبات
    s = rx_once(s, r'<header><h1>[^<]*</h1><span class="note"([^>]*)>[^<]*</span>',
                r'<header><h1>مذكرات الدفاع — التسجيل</h1><span class="note"\1>منقولة من نائب الدولة</span>', 'الهيدر')
    s = once(s, 'top.insertBefore(bar,top.firstChild);',
             "top.insertBefore(bar,top.firstChild);bar.style.setProperty('display','none','important');", 'شريط التبويبات')
    s = rx_once(s, r'function setTab\(v,init\)\{', 'function setTab(v,init){v=\'reg\';', 'setTab')
    s = rx_once(s, r"document\.title=\(r\?[^;]*;", "document.title='مذكرات الدفاع — التسجيل';", 'عنوان التبويب')
    s = rx_once(s, r"setTab\(isReg\(\$\('type'\)\.value\)[^;]*,true\);", "setTab('reg',true);", 'التبويب الأول')

    # ٦) المذكرة بعد ما تطلع تدخل أرشيف المذكرات في التسجيل الجنائي
    s = rx_once(s, r"(\$\('genMsg'\)\.textContent='تم: '\+fn\+[^;]*;try\{)",
                r"\1if(window.parent!==window&&window.parent.__regMemo)window.parent.__regMemo(blob,fn,{num:c.num,year:c.year,names:c.names,g:c.g,session:c.session,type:c.type,defName:c.defName,regCases:c.regCases})}catch(_){}try{",
                'ربط الأرشيف')
    # ٧) «📑 قالب مذكرة»: المذكرة تطلع بشكل قالب المستخدم (tools/regtpl.js) بدل المقارنة
    j = s.rfind('</body>')
    if j < 0:
        die('مفيش </body>')
    s = s[:j] + profs() + '<script>\n' + rd(os.path.join(ROOT, 'tools', 'regtpl.js')) + '\n</script>\n' + s[j:]
    return s, ver


def profs():
    """قوالب الزملاء المدمجة (tools/prof_<id>.json) — الدفوع مضغوطة gzip."""
    import glob, gzip, base64
    out = ''
    for p in sorted(glob.glob(os.path.join(ROOT, 'tools', 'prof_*.json'))):
        pid = os.path.basename(p)[5:-5]
        if pid.endswith('_op'):
            continue
        o = json.loads(rd(p))
        d = o.pop('defs', None)
        if d:
            o['dz'] = base64.b64encode(gzip.compress(json.dumps(d, ensure_ascii=False).encode('utf-8'), mtime=0)).decode()
        out += '<script type="application/json" id="rprof-%s">%s</script>\n' % (pid, json.dumps(o, ensure_ascii=False).replace('</', '<\\/'))
    return out


def main():
    bump = '--bump' in sys.argv
    vj_p = os.path.join(ROOT, 'version.json')
    vj = json.loads(rd(vj_p))
    code = vj['code'] + (1 if bump else 0)
    reg, ver = build(code)
    vs = ('%d٫%d' % ver).translate(AR) if ver else 'الجديدة'
    if bump:
        today = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=2)  # القاهرة
        date = today.strftime('%Y-%m-%d')
        name = '%.2f' % (code / 100)
        ip = os.path.join(ROOT, 'index.html')
        s = rd(ip)
        s = rx_once(s, r"const APP_CODE=\d+,APP_VER=String\(APP_CODE\),APP_DATE='[^']*'",
                    "const APP_CODE=%d,APP_VER=String(APP_CODE),APP_DATE='%s'" % (code, date), 'APP_CODE', flags=0)
        line = '%s: تبويب «مذكرات الدفاع» اتحدّث تلقائياً لنسخة نائب الدولة %s' % (name.replace('.', '٫').translate(AR), vs)
        s = once(s, "const APP_NEW=['", "const APP_NEW=['" + line.replace("'", "\\'") + "','", 'APP_NEW')
        wr(ip, s)
        vj.update(code=code, name=name, date=date)
        wr(vj_p, json.dumps(vj, ensure_ascii=False))
    wr(os.path.join(ROOT, 'reg.html'), reg)
    print('✓ reg.html (regcode %d) من نائب الدولة %s' % (code, vs))
    gh = os.environ.get('GITHUB_OUTPUT')
    if gh:
        with open(gh, 'a', encoding='utf-8') as f:
            f.write('code=%d\nnaib=%s\n' % (code, vs))


if __name__ == '__main__':
    main()
