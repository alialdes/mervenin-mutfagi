using Android.App;
using Android.Content.PM;
using Android.OS;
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
        web.SetWebViewClient(new Istemci(this));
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
    protected override void OnPause() { web?.OnPause(); base.OnPause(); }
    protected override void OnResume() { base.OnResume(); web?.OnResume(); }

    // Geri tuşu: oyundaki «Geri dön» düğmesi; ana ekranda uygulamadan çıkar.
#pragma warning disable CA1422, CS0618, CS0672
    public override void OnBackPressed()
        => web?.EvaluateJavascript("(()=>{const b=document.getElementById('bEv');if(b){b.click();return 1}return 0})()", new Yanit(s => { if (s != "1") Finish(); }));
#pragma warning restore CA1422, CS0618, CS0672

    sealed class Yanit(Action<string?> f) : Java.Lang.Object, IValueCallback
    {
        public void OnReceiveValue(Java.Lang.Object? v) => f(v?.ToString());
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
