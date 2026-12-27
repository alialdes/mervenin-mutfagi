using Android.App;
using Android.Content.PM;
using Android.OS;
using Android.Speech.Tts;
using Android.Views;
using Android.Webkit;

namespace MerveMutfak;

[Activity(MainLauncher = true, Exported = true, ScreenOrientation = ScreenOrientation.Portrait,
    ConfigurationChanges = ConfigChanges.ScreenSize | ConfigChanges.Orientation | ConfigChanges.UiMode | ConfigChanges.ScreenLayout)]
public class MainActivity : Activity
{
    // Sabit adres: yıldızlar (localStorage) bu adrese bağlı saklanır, değiştirme.
    const string Adres = "https://mutfak.local/";
    WebView? web;
    Konusma? ses;

    protected override void OnCreate(Bundle? b)
    {
        base.OnCreate(b);
        web = new WebView(this);
        web.SetBackgroundColor(Android.Graphics.Color.Rgb(0x17, 0x89, 0x8a));
        web.Settings.JavaScriptEnabled = true;
        web.Settings.DomStorageEnabled = true;
        web.Settings.MediaPlaybackRequiresUserGesture = false;
        web.Settings.TextZoom = 100;
        web.OverScrollMode = OverScrollMode.Never;
        // Oyun bu ada bakarak yazıları telefonun kendi sesine okutur (index.html, kopru).
        web.Settings.UserAgentString += " MerveAndroid/1.3";
        ses = new Konusma(this);
        web.SetWebViewClient(new Istemci(this));
        web.SetWebChromeClient(new Kopru(ses));
        SetContentView(web);
        TamEkran();
        web.LoadUrl(Adres + "index.html");
    }

    void TamEkran()
    {
        if (Window is null) return;
        if (OperatingSystem.IsAndroidVersionAtLeast(30))
        {
            Window.SetDecorFitsSystemWindows(false);
            if (Window.Attributes is { } a) { a.LayoutInDisplayCutoutMode = LayoutInDisplayCutoutMode.ShortEdges; Window.Attributes = a; }
            Window.InsetsController?.Hide(WindowInsets.Type.SystemBars());
            if (Window.InsetsController is { } c) c.SystemBarsBehavior = (int)WindowInsetsControllerBehavior.ShowTransientBarsBySwipe;
        }
        else
        {
#pragma warning disable CA1422, CS0618
            Window.DecorView.SystemUiFlags = SystemUiFlags.ImmersiveSticky | SystemUiFlags.HideNavigation | SystemUiFlags.Fullscreen;
#pragma warning restore CA1422, CS0618
        }
    }

    public override void OnWindowFocusChanged(bool hasFocus) { base.OnWindowFocusChanged(hasFocus); if (hasFocus) TamEkran(); }
    protected override void OnPause() { ses?.Sus(); web?.OnPause(); base.OnPause(); }
    protected override void OnResume() { base.OnResume(); web?.OnResume(); }

    protected override void OnDestroy() { ses?.Kapat(); ses = null; base.OnDestroy(); }

    // Geri tuşu: oyundaki «Geri dön» düğmesi; ana ekranda uygulamadan çıkar.
#pragma warning disable CA1422, CS0618, CS0672
    public override void OnBackPressed()
        => web?.EvaluateJavascript("(()=>{const b=document.getElementById('bEv');if(b){b.click();return 1}return 0})()", new Yanit(s => { if (s != "1") Finish(); }));
#pragma warning restore CA1422, CS0618, CS0672

    sealed class Yanit(Action<string?> f) : Java.Lang.Object, IValueCallback
    {
        public void OnReceiveValue(Java.Lang.Object? v) => f(v?.ToString());
    }

    /// <summary>Telefonun kendi Türkçe sesi. Yalnız cihazda yüklü sesler kullanılır; internet isteyen ses seçilmez.</summary>
    sealed class Konusma : Java.Lang.Object, TextToSpeech.IOnInitListener
    {
        TextToSpeech? tts;
        public bool Var { get; private set; }
        public Konusma(Android.Content.Context c) => tts = new TextToSpeech(c, this);
        public void OnInit(OperationResult durum)
        {
            if (durum != OperationResult.Success || tts is null) return;
            try
            {
                var v = tts.Voices?.Where(x => x.Locale?.Language is "tr" or "tur" && !x.IsNetworkConnectionRequired
                        && x.Features?.Contains(TextToSpeech.Engine.KeyFeatureNotInstalled) != true)
                    .OrderByDescending(x => (int)x.Quality).FirstOrDefault();
                if (v is null || tts.SetVoice(v) != OperationResult.Success) return;
                tts.SetSpeechRate(.95f);
                tts.SetPitch(1.15f);
                Var = true;
            }
            catch (Java.Lang.Exception) { }
        }
        public void Oku(string t) { if (Var) tts?.Speak(t, QueueMode.Flush, null, "merve"); }
        public void Sus() { if (Var) tts?.Stop(); }
        public void Kapat() { Var = false; tts?.Shutdown(); tts = null; }
    }

    // Sayfadan gelen istekler: prompt('merve:oku', metin), prompt('merve:sus'), prompt('merve:var') → "1" / "0"
    sealed class Kopru(Konusma k) : WebChromeClient
    {
        public override bool OnJsPrompt(WebView? v, string? url, string? ileti, string? metin, JsPromptResult? r)
        {
            switch (ileti)
            {
                case "merve:oku": k.Oku(metin ?? ""); break;
                case "merve:sus": k.Sus(); break;
                case "merve:var": break;
                default: r?.Cancel(); return true;
            }
            r?.Confirm(k.Var ? "1" : "0");
            return true;
        }
    }

    sealed class Istemci(Activity a) : WebViewClient
    {
        public override WebResourceResponse? ShouldInterceptRequest(WebView? v, IWebResourceRequest? r)
        {
            if (r?.Url?.Host != "mutfak.local") return null;
            var ad = r.Url.LastPathSegment ?? "index.html";
            try { return new WebResourceResponse(ad.EndsWith(".js") ? "text/javascript" : "text/html", "utf-8", a.Assets!.Open(ad)); }
            catch (Java.IO.IOException) { return new WebResourceResponse("text/plain", "utf-8", 404, "Yok", null, new MemoryStream()); }
        }
        // Oyun internete çıkmaz; dış bağlantıyı (Güncelle düğmesi → GitHub sürüm sayfası) telefonun tarayıcısında açar.
        public override bool ShouldOverrideUrlLoading(WebView? v, IWebResourceRequest? r)
        {
            if (r?.Url is not { } u || u.Host == "mutfak.local") return false;
            if (u.Scheme == "https")
                try { a.StartActivity(new Android.Content.Intent(Android.Content.Intent.ActionView, u)); }
                catch (Android.Content.ActivityNotFoundException) { }
            return true;
        }
    }
}
