# Rapor: EN çeviri, ekranlar-3 (11 Kasım 2026)

## Özet
- Sözlük: `dil/en/ekranlar-3.js` (oturum-doldu … yetki-yok, 25 ekran + `kanon/dd-cihaz.js`). Ekran sırasıyla bloklar; her blok kendi `C.ekle` / `C.kalip` / `C.baglam` çağrısı.
- Görünmeyen ve parça adaylar: `tasks/ceviri/yoksay-ekranlar-3.txt` (gruplar.md ve STIL.md §6'nın grup dosyası; gerekçeli, satır başına not). Kaynak dosyalara, `_cekirdek.js`'e ve başka grup sözlüğüne yazılmadı.
- `python3 tasks/ceviri/kapsam.py ekranlar-3` → **eksik 0** (düz 944, kalıp 317; %100). `node --check dil/en/ekranlar-3.js` temiz.
- EN turu: bkz. §3 (grup rotaları 390 + 430, üye + misafir, popup'lar dahil; #/telefon ayrıca bütün kombinasyonlarda).

## 1. Uygulanan kararlar ve notlar
- **Widget bağlamı:** `C.baglam('[data-ad="telefon-boy"], .dd-alan:has([data-ad="telefon-boy"])', {'Boy': 'Size'})` (vücut boyu Height kalır); Küçük/Orta/Büyük → Small/Medium/Large (çekirdek), Android 2×2/4×2/4×4 aynen; tema seçicisi "Görünüm" → Appearance, Açık/Koyu → Light/Dark (kilit/StandBy seçicisinde "Görünüm" → View).
- **Sistem adları gerçek İngilizceleriyle:** Home Screen, Lock Screen, StandBy, Night Mode (Settings > StandBy > Night Mode), Live Activity / Live Activities, Dynamic Island (compact/expanded/minimal), Control Center (Add a Control), Quick Settings, Shortcuts, Customize, Add Widget, Edit, Done, Action button, Do Not Disturb, Cellular, Mobile data, Auto-rotate, Flashlight, Airplane Mode; Apple Health izin sayfası (Health Access, Turn On All / Turn Off All, Allow “X” to read/write data, App Explanation), Health Connect (Allow X to access … data?), Touch ID (Touch ID for “Dada Diet”, Place your finger on the Home button), Android BiometricPrompt (Open Dada Diet, Use password). Android asistanı **Gemini**. "Ritim" ekranı = **Fasting** (STIL: Oruç & Saatler = Fasting & Times).
- **Sesli komutlar:** “Dada Diet’e bir bardak su ekle” → “Add a glass of water to Dada Diet”, “Dada Diet’e öğle yemeğimi kaydet” → “Log my lunch in Dada Diet”.
- **Diğer rapor notları (ekranlar-3 için):**
  - Zorluk "Başlangıç" → **Beginner**: program-bul `program Başlangıç zorlukta`, program detayı künye/özet şeridi (`baglam`), ritim plan seviyeleri (Beginner/Easy/Medium/Advanced; `Düzey: **…**` cümlesi, plan listesi alt satırı, `.dd-facts`), rozet kademesi "Başlangıç" (rozetler ekranında `baglam`).
  - Liste kahramanı birimleri çoğul: `**82** programs`, `**8** goals`, `**4,450** meals`; rehber listesi `**31** guides`, `**8** content families`.
  - "6 section" tekil hatası: rehber detay sayaçları `**{#}** bölüm` → `**6** sections` (1 → section), `soru` → questions, `okunma` → reads, `**5 min** read`. Çekirdeğin `B` tablosunda `bölüm` birimi yok (LEAD İÇİN 1).
  - #/pro birleşik metni: `{} · kademeni ve diyetisyen paketini yönet` → "Dada Diet Free · manage your tier and dietitian package".
  - Yasal: `Version {} · Last updated {}`, `{#} başlık` → headings, Previous/Next text, `Effective date: …` + ayak, arama boş hali (kullanıcı girdisi aynen), "Metin henüz yayımlanmadı".
  - Program özet şablonu: veri-program'ın birleşik kalıbı geçerli; ben yalnız tek başına şablon cümlesini (açıklamasız) ekledim.
- **Kullanıcı girdisi yakalayan kalıplar** (programlar/rehber/uzman/yasal arama boş halleri, oturum-doldu e-posta) işlevle yazıldı: yakalanan metin çevrilmeden konur (düz `{}` kalıbı Türkçe harfli aramada uygulanmazdı).
- **Koyu öbekli veri cümleleri** (program-bul, uzman-bul adım alt metinleri, ritim/sağlık/veri izinleri notları): ekran veri cümlesindeki bir öbeği koyu yapıyor; dosya başındaki `OBEK` kalıbı koyusuz cümleyi birleşik sözlükte arar ve EN karşılıktaki eş öbeği koyu yapar (koyu sayısı korunur, düğüm yerinde kalır).

## 2. Başka sözlükten yanlış/yarım çıkan ve bu grubun ekranlarında görünen metinler (dosyamda tam anahtarla düzeltildi)
`Tahsilatlar, faturalar ve kartlar` (→ "…and cards" yarım), `Apple Health ya da Health Connect’i bağla` (→ "Connect Apple Health ya da …"), `Profili düzenle` (→ "Edit Profili"), `Saatleri düzenle` (→ "Edit Saatleri"), `Dosya ekle` (→ "Add Dosya"), `Kimler için` (→ "For Kimler"), `Tarih seçimini kaldır` (→ "Remove filter Date"), `Bir bardak su ekle` (→ "Add Bir bardak su"), `kuruyemiş` (→ "nuts & Seeds"), `Sıradaki kademe:` (→ "Next kademe:"), `Hedef yolculuğun` (→ "Goal your journey"), `**açık rıza veriyorum**` / `**dilediğin an geri alabilirsin**` (→ sonda tek "**"), `Onayla ve geç` (→ "Confirm and skip"; Pro geçiş diyaloğu: "Confirm and switch"), `Yüklediğin tahlil sonuçları` ("you've" en-tur'da "ve" sayılıyor), `Puan` → Points (rozetler `baglam`; çekirdekte Rating), `Akşam` → Evening (uzman profili saat grubu `baglam`; çekirdekte Dinner), `Dada Diet’i aç` → Open Dada Diet (biyometrik istem `baglam`; çekirdekte Turn on).

## 3. EN turu
(aşağıda doldurulur)

## 4. LEAD İÇİN
1. **Çekirdek birim tablosu:** `bölüm` (section/sections), `başlık` (heading/headings) `B`'de yok; rehber/yasal sayaçlarını kendi kalıbımla çözdüm. Başka ekranlarda "N bölüm" geçerse çekirdeğe eklenmeli.
2. **`dd-dil.js` sarmal hatası:** sondaki noktalama deseni `([:：*…!?.]+)$` `*`'ı da içeriyor; `**metin**` tam koyu anahtar, kapanış `**`'ı noktalama sanıp "EN**" üretiyor (ör. `**açık rıza veriyorum**` → `I give explicit consent**`). Öneri: desenden `*`'ı çıkarmak ya da `^\*\*([^*]+)\*\*$` kontrolünü noktalamadan önce yapmak.
3. **Türkçe harfsiz yakalama yarım çıktı üretiyor:** `alt()` Türkçe harfsiz parçayı çevirmeden geri veriyor; `{} ve kartlar`, `{} düzenle`, `{} ekle`, `{} için`, `{}’i bağla` gibi kalıplar "Tahsilatlar, faturalar", "Profili", "Bir bardak su", "Kimler" parçalarını TR bırakıyor (kapsam.py bunları "çevrilmiş" sayıyor, en-tur Türkçe sözcük listesinde olmayanı yakalamıyor). Öneri: yakalanan parça sözlükte yoksa ve harf içeriyorsa yalnız ayni/izinli/sayı/kod ise kabul.
4. **"’ve" kısaltması:** veri-icerik `eslesmeSorulari.gevsetmeNotu` EN'i "we've added" içeriyor (uzman-bul sonuç bandı); en-tur "ve" sayar. veri-icerik sahibine.
5. **`DD.gunSekme` ad'ı etiket olarak yazıyor:** uzman.js menü gün sekmesinde erişilebilirlik etiketi "menu-gun" (kanon); dosyamda "Menu days" karşılığı verdim, kanonda `etiket` parametresi önerilir.
6. **`Bırak` (çekirdek "Quit"):** program ve meydan okuma diyaloğunda "Leave" daha doğal; çekirdek kararı.
7. **ekranlar-1.js yükleme hatası (geçici olabilir):** turum sırasında `dil/en/ekranlar-1.js: undefined is not iterable` (node'da da) → o sırada Bugün metinleri TR kaldı (#/telefon "Uygulamada aç" önizlemesinde). ekranlar-1 sahibine.
8. Arama ve filtre TR veride (D0 bilinen sınır 1) bu grupta da geçerli: programlar, rehberler, uzmanlar, yasal metin araması.
