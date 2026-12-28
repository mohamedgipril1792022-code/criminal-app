// قارئ ويندوز لبرامج pdf tools ومذكرات الرأي ونائب الدولة — برنامج exe مستقل
// نسخة ٩ · ٢٨-١٢-٢٠٢٦ — تثبيت في فولدر ثابت، وتنزيل قارئ العربي لو ناقص، وكل مميزات نسخة ٨
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Windows.Forms;
using Windows.Foundation;
using Windows.Globalization;
using Windows.Graphics.Imaging;
using Windows.Media.Ocr;
using Windows.Storage.Streams;

[assembly: AssemblyTitle("pdf tools - Lens Reader")]
[assembly: AssemblyDescription("Local Windows OCR reader for pdf tools (127.0.0.1:8765)")]
[assembly: AssemblyProduct("pdf tools")]
[assembly: AssemblyCompany("Mohamed Gipril")]
[assembly: AssemblyVersion("9.0.0.0")]
[assembly: AssemblyFileVersion("9.0.0.0")]

static class LensReader
{
    const int Port = 8765, LanPort = 8766, Ver = 9;
    const string TaskName = "pdf tools reader";
    const string VerText = "نسخة ٩ · ٢٨-١٢-٢٠٢٦";
    static string Dir = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
    static string CacheDir, DataDir, Token = "", LangName = "";
    static bool LanOk = false;
    static OcrEngine Engine;
    static byte[] PhonePage;
    static readonly Queue<byte[]> Inbox = new Queue<byte[]>();
    static readonly object OcrLock = new object(), KvLock = new object();

    [MTAThread]
    static int Main(string[] args)
    {
        if (args.Length > 0 && args[0] == "--install") return Install();
        bool created;
        using (var mx = new Mutex(true, "Local\\pdftools-lens-reader", out created))
        {
            if (!created) return 0; // نسخة شغالة بالفعل
            RemoveOldTasks();
            StopOldReaders();
            CacheDir = Path.Combine(Dir, "cache");
            DataDir = Path.Combine(Dir, "data");
            try
            {
                Directory.CreateDirectory(DataDir);
                Directory.CreateDirectory(Path.Combine(CacheDir, "ocr"));
                Directory.CreateDirectory(Path.Combine(CacheDir, "files"));
            }
            catch (Exception e) { Log("folders: " + e.Message); }
            InitEngine();
            InitPhone();
            int fails = 0;
            while (true)
            {
                HttpListener l = null;
                try
                {
                    l = NewListener(true);
                    if (l == null) l = NewListener(false);
                    if (l == null) throw new Exception("could not listen on " + Port);
                    fails = 0;
                    while (l.IsListening)
                    {
                        HttpListenerContext ctx = l.GetContext();
                        ThreadPool.QueueUserWorkItem(o => Handle((HttpListenerContext)o), ctx);
                    }
                }
                catch (Exception e)
                {
                    Log("listener: " + e.Message);
                    fails++;
                    if (fails >= 20) return 1;
                }
                finally { try { if (l != null) l.Close(); } catch { } }
                Thread.Sleep(3000);
            }
        }
    }

    static void InitEngine()
    {
        foreach (string tag in new[] { "ar", "ar-EG", "ar-SA" })
        {
            try
            {
                var g = new Language(tag);
                if (OcrEngine.IsLanguageSupported(g)) { Engine = OcrEngine.TryCreateFromLanguage(g); if (Engine != null) { LangName = tag; return; } }
            }
            catch { }
        }
        try { Engine = OcrEngine.TryCreateFromUserProfileLanguages(); if (Engine != null) LangName = Engine.RecognizerLanguage.LanguageTag; }
        catch (Exception e) { Log("engine: " + e.Message); }
        if (!LangName.StartsWith("ar")) Log("Arabic OCR pack is missing (current: " + LangName + ")");
    }

    static HttpListener NewListener(bool lan)
    {
        var l = new HttpListener();
        l.Prefixes.Add("http://localhost:" + Port + "/");
        l.Prefixes.Add("http://127.0.0.1:" + Port + "/");
        if (lan) l.Prefixes.Add("http://+:" + LanPort + "/");
        try { l.Start(); LanOk = lan; return l; }
        catch (Exception e) { Log("listen" + (lan ? " (wifi)" : "") + ": " + e.Message); try { l.Close(); } catch { } return null; }
    }

    // ===== صور الموبايل على الواي فاي =====
    static void InitPhone()
    {
        string tf = Path.Combine(Dir, "phone-token.txt");
        try { if (File.Exists(tf)) Token = File.ReadAllText(tf).Trim(); } catch { }
        if (!Regex.IsMatch(Token, "^[a-z0-9]{8}$"))
        {
            const string abc = "0123456789abcdefghijklmnopqrstuvwxyz";
            var raw = new byte[8]; var sb = new StringBuilder();
            using (var rng = System.Security.Cryptography.RandomNumberGenerator.Create()) rng.GetBytes(raw);
            foreach (byte b in raw) sb.Append(abc[b % abc.Length]);
            Token = sb.ToString();
            try { File.WriteAllText(tf, Token, Encoding.ASCII); } catch { }
        }
        string html = "<h1>phone.html missing</h1>";
        try { html = File.ReadAllText(Path.Combine(Dir, "phone.html"), Encoding.UTF8); } catch (Exception e) { Log("phone page: " + e.Message); }
        PhonePage = Encoding.UTF8.GetBytes(html.Replace("@@TOKEN@@", Token));
    }

    static List<string> LanIPs()
    {
        var all = new List<KeyValuePair<int, string>>();
        try
        {
            foreach (var ni in System.Net.NetworkInformation.NetworkInterface.GetAllNetworkInterfaces())
            {
                if (ni.OperationalStatus != System.Net.NetworkInformation.OperationalStatus.Up || ni.NetworkInterfaceType == System.Net.NetworkInformation.NetworkInterfaceType.Loopback) continue;
                if (Regex.IsMatch(ni.Description + " " + ni.Name, "VMware|VirtualBox|Hyper-V|vEthernet|WSL|Bluetooth|TAP-|VPN|Loopback")) continue;
                int rank = ni.NetworkInterfaceType == System.Net.NetworkInformation.NetworkInterfaceType.Wireless80211 ? 0 : ni.NetworkInterfaceType == System.Net.NetworkInformation.NetworkInterfaceType.Ethernet ? 1 : 2;
                foreach (var ua in ni.GetIPProperties().UnicastAddresses)
                {
                    if (ua.Address.AddressFamily != System.Net.Sockets.AddressFamily.InterNetwork) continue;
                    string s = ua.Address.ToString();
                    if (s.StartsWith("169.254.") || s.StartsWith("127.")) continue;
                    all.Add(new KeyValuePair<int, string>(rank, s));
                }
            }
        }
        catch { }
        all.Sort((a, b) => a.Key.CompareTo(b.Key));
        var r = new List<string>(); foreach (var kv in all) r.Add(kv.Value); return r;
    }

    static void Bytes(HttpListenerContext ctx, int code, string type, byte[] b)
    {
        ctx.Response.StatusCode = code; ctx.Response.ContentType = type; ctx.Response.ContentLength64 = b.Length;
        ctx.Response.OutputStream.Write(b, 0, b.Length);
    }

    static void Handle(HttpListenerContext ctx)
    {
        try
        {
            var h = ctx.Response.Headers;
            h.Add("Access-Control-Allow-Origin", "*");
            h.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
            h.Add("Access-Control-Allow-Headers", "*");
            h.Add("Access-Control-Allow-Private-Network", "true");
            h.Add("Access-Control-Max-Age", "600");
            h.Add("Access-Control-Expose-Headers", "X-Left");
            h.Add("Cache-Control", "no-store");
            string path = ctx.Request.Url.AbsolutePath.TrimEnd('/');
            string m = ctx.Request.HttpMethod;
            bool local = ctx.Request.IsLocal;
            if (m == "OPTIONS") { ctx.Response.StatusCode = 204; }
            else if (path == "/ping" || path == "/info")
            {
                var sb = new StringBuilder("{\"ok\":true,\"engine\":\"windows\",\"lang\":" + Q(LangName) + ",\"max\":" + OcrEngine.MaxImageDimension + ",\"doc\":true,\"cache\":true,\"kv\":true,\"ver\":" + Ver + ",\"exe\":true");
                if (local)
                {
                    int waiting; lock (Inbox) waiting = Inbox.Count;
                    sb.Append(",\"lan\":{\"ok\":" + (LanOk ? "true" : "false") + ",\"port\":" + LanPort + ",\"token\":" + Q(Token) + ",\"ips\":[");
                    var ips = LanIPs(); for (int i = 0; i < ips.Count; i++) { if (i > 0) sb.Append(','); sb.Append(Q(ips[i])); }
                    sb.Append("],\"waiting\":" + waiting + "}");
                }
                Json(ctx, sb.Append('}').ToString(), 200);
            }
            else if (path == "/p/" + Token && m == "GET") { Bytes(ctx, 200, "text/html; charset=utf-8", PhonePage); }
            else if (path == "/up/" + Token && m == "POST")
            {
                byte[] b = Body(ctx);
                if (b.Length < 100 || b.Length > 40 * 1024 * 1024) Json(ctx, "{\"ok\":false}", 400);
                else { int n; lock (Inbox) { Inbox.Enqueue(b); n = Inbox.Count; } Json(ctx, "{\"ok\":true,\"waiting\":" + n + "}", 200); }
            }
            else if (!local) { Json(ctx, "{\"ok\":false}", 404); }
            else if (path == "/take")
            {
                byte[] b = null; int left = 0;
                lock (Inbox) { if (Inbox.Count > 0) { b = Inbox.Dequeue(); left = Inbox.Count; } }
                if (b != null) { h.Add("X-Left", left.ToString()); Bytes(ctx, 200, "image/jpeg", b); }
                else ctx.Response.StatusCode = 204;
            }
            else if (path == "/ocr" && m == "POST") { string r; byte[] b = Body(ctx); lock (OcrLock) r = OcrCached(b); Json(ctx, r, 200); }
            else if (path.StartsWith("/kv/")) { Kv(ctx, path, m); }
            else if (path.StartsWith("/cache/")) { FileCache(ctx, path, m); }
            else if (path == "/doc2docx" && m == "POST")
            {
                byte[] o, inb = Body(ctx); lock (OcrLock) o = ConvertDoc(inb);
                Bytes(ctx, 200, "application/octet-stream", o);
            }
            else { Json(ctx, "{\"error\":\"not found\"}", 404); }
        }
        catch (Exception e)
        {
            Exception x = e; while (x.InnerException != null) x = x.InnerException;
            try { Json(ctx, "{\"error\":" + Q(x.Message) + "}", 500); } catch { }
        }
        finally { try { ctx.Response.Close(); } catch { } }
    }

    // نتيجة قراءة أي ملف بأي قارئ: المفتاح = بصمة الملف
    static void FileCache(HttpListenerContext ctx, string path, string m)
    {
        string key = path.Substring(7).ToLowerInvariant();
        if (!Regex.IsMatch(key, "^[a-z0-9_-]{16,140}$")) { Json(ctx, "{\"error\":\"bad key\"}", 400); return; }
        string f = Path.Combine(CacheDir, "files", key + ".json");
        if (m == "GET")
        {
            if (File.Exists(f)) Json(ctx, File.ReadAllText(f, Encoding.UTF8), 200);
            else Json(ctx, "{\"miss\":true}", 404);
        }
        else if (m == "POST" || m == "PUT")
        {
            byte[] b = Body(ctx);
            if (b.Length > 50 * 1024 * 1024) { Json(ctx, "{\"error\":\"too large\"}", 413); return; }
            lock (KvLock)
            {
                File.WriteAllBytes(f + ".tmp", b);
                if (File.Exists(f)) File.Delete(f);
                File.Move(f + ".tmp", f);
            }
            Json(ctx, "{\"ok\":true}", 200);
        }
        else if (m == "DELETE") { if (File.Exists(f)) File.Delete(f); Json(ctx, "{\"ok\":true}", 200); }
        else Json(ctx, "{\"error\":\"method\"}", 405);
    }

    // ===== ذاكرة البرامج على اللاب: /kv/<app>/<ns> =====
    static string Sha(string s)
    {
        using (var h = System.Security.Cryptography.SHA1.Create())
            return BitConverter.ToString(h.ComputeHash(Encoding.UTF8.GetBytes(s))).Replace("-", "").ToLowerInvariant();
    }
    static string ShaB(byte[] b)
    {
        using (var h = System.Security.Cryptography.SHA1.Create())
            return BitConverter.ToString(h.ComputeHash(b)).Replace("-", "").Substring(0, 16).ToLowerInvariant();
    }
    static string SafeName(string s)
    {
        var sb = new StringBuilder();
        foreach (char c in s) sb.Append(char.IsLetterOrDigit(c) || c == '-' || c == '_' ? c : '_');
        string r = sb.ToString(); if (r.Length > 40) r = r.Substring(0, 40);
        return r + "-" + Sha(s).Substring(0, 8);
    }
    static void Kv(HttpListenerContext ctx, string path, string m)
    {
        string[] parts = path.Substring(4).Split(new[] { '/' }, 2);
        if (parts.Length < 2 || parts[0].Length == 0 || parts[1].Length == 0) { Json(ctx, "{\"error\":\"bad path\"}", 400); return; }
        string app = Uri.UnescapeDataString(parts[0]), ns = Uri.UnescapeDataString(parts[1]);
        string dir = Path.Combine(DataDir, SafeName(app), SafeName(ns));
        var qs = new Dictionary<string, string>();
        foreach (string pr in ctx.Request.Url.Query.TrimStart('?').Split('&'))
        {
            if (pr.Length == 0) continue; int i = pr.IndexOf('=');
            string nk = Uri.UnescapeDataString((i < 0 ? pr : pr.Substring(0, i)).Replace('+', ' '));
            string nv = i < 0 ? "" : Uri.UnescapeDataString(pr.Substring(i + 1).Replace('+', ' '));
            qs[nk] = nv;
        }
        string key; qs.TryGetValue("k", out key);
        if (m == "GET" && (qs.ContainsKey("all") || qs.ContainsKey("list")))
        {
            bool all = qs.ContainsKey("all");
            var sb = new StringBuilder("{"); bool first = true;
            lock (KvLock)
            {
                if (Directory.Exists(dir))
                    foreach (string mf in Directory.GetFiles(dir, "*.k"))
                    {
                        try
                        {
                            string[] meta = File.ReadAllText(mf, Encoding.UTF8).Split(new[] { '\n' }, 2);
                            if (meta.Length < 2) continue;
                            string val = all ? Q(File.ReadAllText(Path.ChangeExtension(mf, ".v"), Encoding.UTF8)) : Q(meta[0]);
                            if (!first) sb.Append(','); first = false;
                            sb.Append(Q(meta[1])).Append(':').Append(val);
                        }
                        catch { }
                    }
            }
            Json(ctx, sb.Append('}').ToString(), 200); return;
        }
        if (m == "DELETE" && qs.ContainsKey("clear"))
        {
            lock (KvLock) { try { if (Directory.Exists(dir)) foreach (string f in Directory.GetFiles(dir)) File.Delete(f); } catch { } }
            Json(ctx, "{\"ok\":true}", 200); return;
        }
        if (key == null) { Json(ctx, "{\"error\":\"no key\"}", 400); return; }
        string bn = Path.Combine(dir, Sha(key));
        if (m == "GET")
        {
            byte[] v = null;
            lock (KvLock) { if (File.Exists(bn + ".v")) v = File.ReadAllBytes(bn + ".v"); }
            if (v == null) { Json(ctx, "{\"miss\":true}", 404); return; }
            Bytes(ctx, 200, "text/plain; charset=utf-8", v); return;
        }
        if (m == "PUT" || m == "POST")
        {
            byte[] b = Body(ctx);
            string e = ShaB(b);
            lock (KvLock)
            {
                Directory.CreateDirectory(dir);
                File.WriteAllBytes(bn + ".tmp", b);
                if (File.Exists(bn + ".v")) File.Delete(bn + ".v");
                File.Move(bn + ".tmp", bn + ".v");
                File.WriteAllText(bn + ".k", e + "\n" + key, new UTF8Encoding(false));
            }
            Json(ctx, "{\"ok\":true,\"e\":" + Q(e) + "}", 200); return;
        }
        if (m == "DELETE")
        {
            lock (KvLock) { try { File.Delete(bn + ".v"); File.Delete(bn + ".k"); } catch { } }
            Json(ctx, "{\"ok\":true}", 200); return;
        }
        Json(ctx, "{\"error\":\"method\"}", 405);
    }

    static byte[] Body(HttpListenerContext ctx)
    {
        using (var ms = new MemoryStream()) { ctx.Request.InputStream.CopyTo(ms); return ms.ToArray(); }
    }

    static void Json(HttpListenerContext ctx, string s, int code)
    {
        byte[] b = Encoding.UTF8.GetBytes(s);
        ctx.Response.StatusCode = code;
        ctx.Response.ContentType = "application/json; charset=utf-8";
        ctx.Response.OutputStream.Write(b, 0, b.Length);
    }

    static T Wait<T>(IAsyncOperation<T> op)
    {
        var sw = Stopwatch.StartNew();
        while (op.Status == AsyncStatus.Started)
        {
            if (sw.ElapsedMilliseconds > 60000) { try { op.Cancel(); } catch { } throw new TimeoutException("OCR timeout 60s"); }
            Thread.Sleep(5);
        }
        if (op.Status == AsyncStatus.Error) throw new Exception(op.ErrorCode != null ? op.ErrorCode.Message : "WinRT error");
        if (op.Status == AsyncStatus.Canceled) throw new Exception("canceled");
        return op.GetResults();
    }

    // نفس الصورة لا تُقرأ مرتين
    static string OcrCached(byte[] bytes)
    {
        string key;
        using (var sha = System.Security.Cryptography.SHA256.Create())
            key = BitConverter.ToString(sha.ComputeHash(bytes)).Replace("-", "").ToLowerInvariant();
        string f = Path.Combine(CacheDir, "ocr", key + ".json");
        try { if (File.Exists(f)) return File.ReadAllText(f, Encoding.UTF8); } catch { }
        string r = Ocr(bytes);
        if (LangName.StartsWith("ar")) try { File.WriteAllText(f, r, new UTF8Encoding(false)); } catch (Exception e) { Log("cache write: " + e.Message); }
        return r;
    }

    static string Ocr(byte[] bytes)
    {
        if (Engine == null) throw new Exception("Arabic OCR pack not installed");
        var ras = new InMemoryRandomAccessStream();
        var dw = new DataWriter(ras);
        dw.WriteBytes(bytes);
        Wait<uint>(dw.StoreAsync());
        dw.DetachStream();
        ras.Seek(0);
        BitmapDecoder dec = Wait(BitmapDecoder.CreateAsync(ras));
        uint max = OcrEngine.MaxImageDimension, pw = dec.PixelWidth, ph = dec.PixelHeight, big = Math.Max(pw, ph);
        double inv = 1.0;
        SoftwareBitmap bmp;
        if (big > max)
        {
            double k = (max - 8.0) / big; inv = 1.0 / k;
            var tr = new BitmapTransform();
            tr.ScaledWidth = (uint)Math.Floor(pw * k); tr.ScaledHeight = (uint)Math.Floor(ph * k);
            tr.InterpolationMode = BitmapInterpolationMode.Fant;
            bmp = Wait(dec.GetSoftwareBitmapAsync(BitmapPixelFormat.Bgra8, BitmapAlphaMode.Premultiplied, tr, ExifOrientationMode.IgnoreExifOrientation, ColorManagementMode.DoNotColorManage));
        }
        else bmp = Wait(dec.GetSoftwareBitmapAsync(BitmapPixelFormat.Bgra8, BitmapAlphaMode.Premultiplied));
        OcrResult res = Wait(Engine.RecognizeAsync(bmp));
        var sb = new StringBuilder("{\"lines\":[");
        bool firstL = true;
        foreach (OcrLine line in res.Lines)
        {
            if (!firstL) sb.Append(','); firstL = false;
            sb.Append("{\"text\":").Append(Q(line.Text)).Append(",\"words\":[");
            bool firstW = true;
            foreach (OcrWord w in line.Words)
            {
                if (!firstW) sb.Append(','); firstW = false;
                Rect r = w.BoundingRect;
                sb.Append("{\"t\":").Append(Q(w.Text))
                  .Append(",\"x\":").Append(N(r.X * inv)).Append(",\"y\":").Append(N(r.Y * inv))
                  .Append(",\"w\":").Append(N(r.Width * inv)).Append(",\"h\":").Append(N(r.Height * inv)).Append('}');
            }
            sb.Append("]}");
        }
        return sb.Append("]}").ToString();
    }

    static string N(double d) { return Math.Round(d, 1).ToString(System.Globalization.CultureInfo.InvariantCulture); }

    static string Q(string s)
    {
        if (s == null) return "null";
        var sb = new StringBuilder("\"");
        foreach (char c in s)
        {
            if (c == '"') sb.Append("\\\"");
            else if (c == '\\') sb.Append("\\\\");
            else if (c < 0x20) sb.Append("\\u").Append(((int)c).ToString("x4"));
            else sb.Append(c);
        }
        return sb.Append('"').ToString();
    }

    // تحويل doc إلى docx عبر Word (في خيط منفصل مع مهلة ٤٥ ثانية)
    static byte[] ConvertDoc(byte[] bytes)
    {
        string tmp = Path.Combine(Path.GetTempPath(), "lensdoc_" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(tmp);
        string src = Path.Combine(tmp, "in.doc"), dst = Path.Combine(tmp, "out.docx");
        File.WriteAllBytes(src, bytes);
        var before = new HashSet<int>();
        foreach (var p in Process.GetProcessesByName("WINWORD")) before.Add(p.Id);
        Exception err = null;
        var th = new Thread(() =>
        {
            object word = null;
            try
            {
                Type t = Type.GetTypeFromProgID("Word.Application");
                if (t == null) throw new Exception("Microsoft Word is not installed");
                word = Activator.CreateInstance(t);
                Set(word, "Visible", false);
                Set(word, "DisplayAlerts", 0);
                try { Set(word, "AutomationSecurity", 3); } catch { }
                object docs = Get(word, "Documents");
                object doc = Call(docs, "Open", src, false, true);
                try { Call(doc, "SaveAs2", dst, 16); } catch { Call(doc, "SaveAs", dst, 16); }
                Call(doc, "Close", 0);
            }
            catch (Exception e) { err = e; }
            finally { try { if (word != null) { Call(word, "Quit"); Marshal.FinalReleaseComObject(word); } } catch { } }
        });
        th.SetApartmentState(ApartmentState.STA);
        th.IsBackground = true;
        th.Start();
        try
        {
            if (!th.Join(45000))
            {
                foreach (var p in Process.GetProcessesByName("WINWORD")) if (!before.Contains(p.Id)) try { p.Kill(); } catch { }
                throw new Exception("Word timeout 45s - a hidden dialog inside Word is probably waiting");
            }
            if (err != null) { Exception x = err; while (x.InnerException != null) x = x.InnerException; throw new Exception(x.Message); }
            if (!File.Exists(dst)) throw new Exception("conversion failed with no message");
            return File.ReadAllBytes(dst);
        }
        finally { try { Directory.Delete(tmp, true); } catch { } }
    }

    static object Get(object o, string n) { return o.GetType().InvokeMember(n, BindingFlags.GetProperty, null, o, null); }
    static void Set(object o, string n, object v) { o.GetType().InvokeMember(n, BindingFlags.SetProperty, null, o, new object[] { v }); }
    static object Call(object o, string n, params object[] a) { return o.GetType().InvokeMember(n, BindingFlags.InvokeMethod, null, o, a); }

    static void Log(string s)
    {
        try { File.AppendAllText(Path.Combine(Dir, "reader-log.txt"), DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " " + s + Environment.NewLine); } catch { }
    }

    // حذف أي مهمة قديمة تشغّل نسخة PowerShell من القارئ
    static void RemoveOldTasks()
    {
        try
        {
            Type t = Type.GetTypeFromProgID("Schedule.Service");
            if (t == null) return;
            object svc = Activator.CreateInstance(t);
            Call(svc, "Connect");
            object folder = Call(svc, "GetFolder", "\\");
            object tasks = Call(folder, "GetTasks", 1);
            int n = Convert.ToInt32(Get(tasks, "Count"));
            var names = new List<string>();
            for (int i = 1; i <= n; i++)
            {
                object task = tasks.GetType().InvokeMember("Item", BindingFlags.GetProperty, null, tasks, new object[] { i });
                string xml = (Get(task, "Xml") as string ?? "").ToLowerInvariant();
                if (xml.Contains("lens-reader.ps1") || xml.Contains("lens-ocr.ps1") || xml.Contains("ocr-server.ps1"))
                {
                    try { Call(task, "Stop", 0); } catch { }
                    names.Add((string)Get(task, "Name"));
                }
            }
            foreach (string nm in names)
            {
                try { Call(folder, "DeleteTask", nm, 0); Log("removed old task: " + nm); } catch (Exception e) { Log("remove task " + nm + ": " + e.Message); }
            }
        }
        catch (Exception e) { Log("tasks: " + e.Message); }
    }

    // إيقاف نسخ PowerShell القديمة التي تمسك المنفذ
    static void StopOldReaders()
    {
        try
        {
            using (var q = new System.Management.ManagementObjectSearcher("SELECT ProcessId, CommandLine FROM Win32_Process WHERE Name='powershell.exe' OR Name='pwsh.exe'"))
            {
                foreach (System.Management.ManagementObject o in q.Get())
                {
                    string c = (o["CommandLine"] as string ?? "").ToLowerInvariant();
                    if (c.Contains("lens-reader.ps1") || c.Contains("ocr-server.ps1") || c.Contains("lens-ocr.ps1"))
                    {
                        try { Process.GetProcessById(Convert.ToInt32(o["ProcessId"])).Kill(); Log("stopped old reader pid " + o["ProcessId"]); } catch (Exception e) { Log("stop old: " + e.Message); }
                    }
                }
            }
        }
        catch (Exception e) { Log("wmi: " + e.Message); }
    }

    // ===== التثبيت =====
    static int Run(string file, string args)
    {
        try
        {
            var psi = new ProcessStartInfo(file, args);
            psi.UseShellExecute = false; psi.CreateNoWindow = true;
            using (var p = Process.Start(psi)) { p.WaitForExit(30000); return p.ExitCode; }
        }
        catch { return -1; }
    }

    static int RunAdmin(string cmd, int ms)
    {
        try
        {
            var psi = new ProcessStartInfo("cmd.exe", cmd); psi.Verb = "runas"; psi.UseShellExecute = true;
            using (var p = Process.Start(psi)) { if (!p.WaitForExit(ms)) return -2; return p.ExitCode; }
        }
        catch (Exception e) { Log("admin: " + e.Message); return -1; }
    }

    static string PingText()
    {
        try { using (var wc = new WebClient()) { wc.Encoding = Encoding.UTF8; wc.Proxy = null; string s = wc.DownloadString("http://127.0.0.1:" + Port + "/ping"); return s.Contains("\"ver\":" + Ver) ? s : null; } }
        catch { return null; }
    }

    static void StartTask() { Run("schtasks.exe", "/Run /TN \"" + TaskName + "\""); }

    static string WaitPing(int sec) { for (int i = 0; i < sec; i++) { Thread.Sleep(1000); string s = PingText(); if (s != null) return s; } return null; }

    static int Install()
    {
        const string T = "قارئ ويندوز";
        string exe = Assembly.GetExecutingAssembly().Location;
        foreach (string old in new[] { "pdf tools - قارئ ويندوز", "LensOCR", TaskName })
        {
            Run("schtasks.exe", "/End /TN \"" + old + "\"");
            Run("schtasks.exe", "/Delete /TN \"" + old + "\" /F");
        }
        RemoveOldTasks();
        StopOldReaders();
        Thread.Sleep(1500);
        // إذن الواي فاي لمرة واحدة
        var tl = NewListener(true);
        if (tl != null) { try { tl.Close(); } catch { } }
        else RunAdmin("/c netsh http add urlacl url=http://+:" + LanPort + "/ sddl=D:(A;;GX;;;WD) & netsh advfirewall firewall delete rule name=\"pdf tools phone\" & netsh advfirewall firewall add rule name=\"pdf tools phone\" dir=in action=allow protocol=TCP localport=" + LanPort + " profile=any", 60000);
        string user = WindowsIdentity.GetCurrent().Name;
        string start = DateTime.Now.AddMinutes(1).ToString("yyyy-MM-ddTHH:mm:ss", System.Globalization.CultureInfo.InvariantCulture);
        string xml =
"<?xml version=\"1.0\" encoding=\"UTF-16\"?>\r\n" +
"<Task version=\"1.2\" xmlns=\"http://schemas.microsoft.com/windows/2004/02/mit/task\">\r\n" +
"  <RegistrationInfo><Description>pdf tools - Lens Reader (Windows OCR on 127.0.0.1:8765)</Description></RegistrationInfo>\r\n" +
"  <Triggers>\r\n" +
"    <LogonTrigger><Enabled>true</Enabled><UserId>" + Esc(user) + "</UserId></LogonTrigger>\r\n" +
"    <TimeTrigger><Repetition><Interval>PT5M</Interval><StopAtDurationEnd>false</StopAtDurationEnd></Repetition><StartBoundary>" + start + "</StartBoundary><Enabled>true</Enabled></TimeTrigger>\r\n" +
"  </Triggers>\r\n" +
"  <Principals><Principal id=\"Author\"><UserId>" + Esc(user) + "</UserId><LogonType>InteractiveToken</LogonType><RunLevel>LeastPrivilege</RunLevel></Principal></Principals>\r\n" +
"  <Settings>\r\n" +
"    <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>\r\n" +
"    <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>\r\n" +
"    <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>\r\n" +
"    <StartWhenAvailable>true</StartWhenAvailable>\r\n" +
"    <ExecutionTimeLimit>PT0S</ExecutionTimeLimit>\r\n" +
"    <RestartOnFailure><Interval>PT1M</Interval><Count>999</Count></RestartOnFailure>\r\n" +
"    <Enabled>true</Enabled>\r\n" +
"  </Settings>\r\n" +
"  <Actions Context=\"Author\"><Exec><Command>" + Esc(exe) + "</Command><WorkingDirectory>" + Esc(Dir) + "</WorkingDirectory></Exec></Actions>\r\n" +
"</Task>\r\n";
        string xf = Path.Combine(Path.GetTempPath(), "pdftools-reader-task.xml");
        File.WriteAllText(xf, xml, Encoding.Unicode);
        int rc = Run("schtasks.exe", "/Create /TN \"" + TaskName + "\" /XML \"" + xf + "\" /F");
        try { File.Delete(xf); } catch { }
        if (rc != 0) { MessageBox.Show("تعذر إنشاء المهمة المجدولة (رمز " + rc + ").", T, MessageBoxButtons.OK, MessageBoxIcon.Error); return 1; }
        StartTask();
        string ok = WaitPing(20);
        // قارئ اللغة العربية ناقص: ينزل من ويندوز بعد الموافقة
        if (ok != null && !ok.Contains("\"lang\":\"ar"))
        {
            if (MessageBox.Show("قارئ اللغة العربية مش موجود على الجهاز ده، ومن غيره الأحكام مش هتتقرا صح.\n\nأنزّله من مايكروسوفت دلوقتي؟ (محتاج نت، ودوس Yes لما ويندوز يسألك عن الإذن)", T, MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes)
            {
                int r = RunAdmin("/c echo Downloading Arabic OCR - please wait... & dism /Online /Add-Capability /CapabilityName:Language.Basic~~~ar-SA~0.0.1.0 /NoRestart & dism /Online /Add-Capability /CapabilityName:Language.OCR~~~ar-SA~0.0.1.0 /NoRestart", 900000);
                Log("arabic ocr download rc=" + r);
                Run("schtasks.exe", "/End /TN \"" + TaskName + "\"");
                Thread.Sleep(2500);
                StartTask();
                ok = WaitPing(20);
            }
        }
        if (ok == null) MessageBox.Show("المهمة اتعملت، لكن القارئ لسه مردش. استنى دقيقة وافحصه من لينس.", T, MessageBoxButtons.OK, MessageBoxIcon.Warning);
        else if (!ok.Contains("\"lang\":\"ar")) MessageBox.Show("القارئ شغال (" + VerText + ")، لكن اللغة العربية لسه ناقصة.\n\nضيفها من: Settings › Time & language › Language & region › Add a language › العربية (Saudi Arabia)، وعلّم على Optical character recognition، وبعدها شغّل التثبيت تاني.", T, MessageBoxButtons.OK, MessageBoxIcon.Warning);
        else MessageBox.Show("تم بنجاح — قارئ ويندوز شغال (" + VerText + ")، وهيبدأ لوحده مع ويندوز.\n\nمكانه: " + Dir, T, MessageBoxButtons.OK, MessageBoxIcon.Information);
        return 0;
    }

    static string Esc(string s) { return System.Security.SecurityElement.Escape(s); }
}
