import UIKit
import WebKit

@main
final class Uygulama: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     configurationForConnecting session: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let a = UISceneConfiguration(name: nil, sessionRole: session.role)
        a.delegateClass = Sahne.self
        return a
    }
}

final class Sahne: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let s = scene as? UIWindowScene else { return }
        let w = UIWindow(windowScene: s)
        w.rootViewController = Oyun()
        w.makeKeyAndVisible()
        window = w
    }
}

/// Oyunu uygulamanın içindeki dosyalardan açar; internete çıkmaz.
final class Oyun: UIViewController, WKNavigationDelegate {
    // Sabit adres: yıldızlar (localStorage) bu adrese bağlı saklanır, değiştirme.
    static let sema = "mutfak"
    static let adres = URL(string: "mutfak://yerel/index.html")!
    private var web: WKWebView!

    override func viewDidLoad() {
        super.viewDidLoad()
        let zemin = UIColor(red: 0x17 / 255, green: 0x89 / 255, blue: 0x8a / 255, alpha: 1)
        let a = WKWebViewConfiguration()
        a.setURLSchemeHandler(Dosyalar(), forURLScheme: Self.sema)
        a.mediaTypesRequiringUserActionForPlayback = []
        web = WKWebView(frame: view.bounds, configuration: a)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = zemin
        web.scrollView.backgroundColor = zemin
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.scrollView.isScrollEnabled = false
        web.allowsLinkPreview = false
        view.backgroundColor = zemin
        view.addSubview(web)
        web.load(URLRequest(url: Self.adres))
    }

    override var prefersStatusBarHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .bottom }

    // Dış bağlantıyı (Güncelle düğmesi) Safari'de açar.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = action.request.url, u.scheme != Self.sema else { return decisionHandler(.allow) }
        if u.scheme == "https" { UIApplication.shared.open(u) }
        decisionHandler(.cancel)
    }

    // Bellek darlığında sayfa kapanırsa oyunu yeniden açar.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.load(URLRequest(url: Self.adres))
    }
}

/// mutfak://yerel/… isteklerini uygulama paketindeki dosyalardan karşılar.
final class Dosyalar: NSObject, WKURLSchemeHandler {
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let u = task.request.url,
              let d = Bundle.main.resourceURL?.appendingPathComponent("oyun/" + u.lastPathComponent),
              let veri = try? Data(contentsOf: d),
              let y = HTTPURLResponse(url: u, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: [
                "Content-Type": (u.pathExtension == "js" ? "text/javascript" : "text/html") + "; charset=utf-8",
                "Content-Length": String(veri.count)])
        else { return task.didFailWithError(URLError(.fileDoesNotExist)) }
        task.didReceive(y)
        task.didReceive(veri)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}
