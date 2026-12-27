import XCTest

final class OyunDenemesi: XCTestCase {
    private func goruntu(_ ad: String) {
        let e = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        e.name = ad
        e.lifetime = .keepAlways
        add(e)
    }

    func testOyunAcilirVeGezilir() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        let oyna = app.webViews.buttons["Haydi pişirelim"]
        XCTAssertTrue(oyna.waitForExistence(timeout: 60), "Ana ekran açılmadı")
        sleep(2)
        goruntu("1-ana")

        app.webViews.buttons["Kıyafetler"].tap()
        sleep(2)
        goruntu("2-kiyafet")
        app.webViews.buttons["Geri dön"].tap()

        // Ses ayarı kaydedilir; uygulama kapanıp açılınca durmalı (yıldızlar da aynı yerde saklanır).
        XCTAssertTrue(oyna.waitForExistence(timeout: 10))
        app.webViews.buttons["Sesi aç ya da kapat"].tap()
        sleep(2)
        goruntu("3-ses-degisti")
        app.terminate()
        app.launch()
        XCTAssertTrue(oyna.waitForExistence(timeout: 60), "İkinci açılış olmadı")
        sleep(2)
        goruntu("4-yeniden-acildi")

        oyna.tap()
        XCTAssertTrue(app.webViews.staticTexts["Bugün ne pişiriyoruz?"].waitForExistence(timeout: 10), "Tarif listesi açılmadı")
        sleep(1)
        goruntu("5-liste")
        app.webViews.buttons.matching(NSPredicate(format: "label CONTAINS 'Menemen'")).firstMatch.tap()
        sleep(3)
        goruntu("6-tarif")
        app.webViews.buttons["Geri dön"].tap()
        sleep(1)
        app.webViews.buttons["Geri dön"].tap()

        // 1.3: albüm, mutfağını süsle, serbest mutfak
        for (i, ad) in ["Albüm", "Mutfağım", "Serbest mutfak"].enumerated() {
            let d = app.webViews.buttons[ad]
            XCTAssertTrue(d.waitForExistence(timeout: 10), "\(ad) düğmesi yok")
            d.tap()
            sleep(2)
            goruntu("7-\(i + 1)-\(ad)")
            app.webViews.buttons["Geri dön"].tap()
            XCTAssertTrue(oyna.waitForExistence(timeout: 10))
        }

        let gnc = app.webViews.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Güncelle'")).firstMatch
        XCTAssertTrue(gnc.waitForExistence(timeout: 10))
        gnc.tap()
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
        XCTAssertTrue(safari.wait(for: .runningForeground, timeout: 30), "Güncelle Safari'yi açmadı")
        sleep(6)
        goruntu("8-guncelle")
    }
}
