# D0 raporu: EN çeviri altyapısı ve araçları (11 Kasım 2026)

## Özet
- Önerilen mimari uygulandı: ekran dosyaları yeniden yazılmadan, çizim sonrası DOM katmanında sözlük çevirisi (`kanon/dd-dil.js`). TR modunda hiçbir şey yapmaz, sözlük yüklemez.
- `dd-ui.js`'e **dokunulmadı**: kanca gerekmedi (DD.baslat ve DD.yukleVeri `dd-dil.js` içinden sarılıyor, aşağıda).
- `dil/en/_cekirdek.js` dolu: genel kalıplar (sayı, birim, tarih, saat, göreli zaman, unvan) + kanon ortak bileşen metinlerinin tamamı + 3+ ekranda geçen ortak sözcükler. Çekirdek kapsamı **%100** (443 düz + 77 kalıp aday).
- 9 grup sözlük iskeleti, `kapsam.py`, `en-tur.cjs`, `STIL.md`, `izinli.txt`, `gruplar.md` hazır.
- Değiştirdiğim/eklediğim dosyalar: `kanon/dd-dil.js` (yeni), `dil/en/*.js` (10 yeni), `tasks/ceviri/*` (yeni), `docs/screenshots/ceviri/D0/*.png`. Başka dosyaya yazılmadı.

## 1. Mimari
`kanon/dd-dil.js` üç katman:
1. **Dil seçimi.** Sıra: URL `?dil=en|tr` (adres satırında ya da hash sorgusunda; okununca `hesap-ayar.dil.dil` ve `localStorage['dada-dil']`'e yazılır, adresten `history.replaceState` ile silinir) → `DD.durum('hesap-ayar').dil.dil` (Ayarlar > Dil alanı, değerler `'tr'|'en'`, şema `veri/hesap.js`) → `localStorage['dada-dil']` (`DD.cikis()` `dd-` önekli anahtarları sildiği için dil çıkışta kalsın diye yedek) → `'tr'`. Hash tabanlı gezinmede sayfa yeniden yüklenmediği için seçim bütün gezinmede kalıcıdır.
2. **Motor (DOM'suz, node'da da çalışır).** Arama sırası: bağlam (`baglam`) → sözlük tam metin → büyük/küçük harf duyarsız sözlük (TR yerel ayarıyla; "KAYDET" → "SAVE", "bugün" → "today") → grup kalıpları → çekirdek kalıpları → bileşik metin (` · `, ` • `, ` | `, ` – `, ` / `, `, ` ile bölünür, bütün parçalar çevrilirse birleşir) → sarmal (sondaki `:`/`…`/`?`, parantez, `**…**`, madde imi). Anahtarlar normalleştirilir (boşluk daraltma, U+00AD/U+2060 silme, NBSP → boşluk; `dd-metin.js` metne NBSP/U+2060 eklediği için şart). E-posta, @kullanıcı, URL, `#/rota` çevrilmez. Sonuçlar önbellekte; sözlük değişince önbellek sıfırlanır.
3. **DOM katmanı (yalnız EN).** Metin düğümü baştaki/sondaki boşluk korunarak çevrilir. Kardeş metin + `<b>`/`<strong>` dizisi ("koşu") **tek anahtar** olarak aranır (`Bugün **3 öğün** kaydettin`); EN'deki koyu parça sayısı aynıysa düğümler yerinde kalır, yalnız `nodeValue` değişir (ekran kodunun tuttuğu `<b>` başvurusu kopmaz, sayaç güncellemesi çalışır); sayı tutmazsa koşu yeniden kurulur. Öznitelikler: `placeholder, aria-label, title, alt, aria-description, aria-valuetext, aria-roledescription, data-yer` (`data-yer` CSS `attr()` ile görünür) ve `input[type=button|submit|reset]` `value`. Hariç: `script, style, noscript, textarea, code, pre, [data-cevirme], [contenteditable]`, kullanıcının yazdığı input değerleri (yalnız özellik, öznitelik değil), tek karakterli metin (avatar harfi). `document.title` `<title>` metin düğümü olarak çevrilir, `<html lang="en">`. İlk geçiş + `MutationObserver(documentElement, {childList, characterData, subtree, attributes, attributeFilter})`.
   - **Döngü koruması:** yazdığımız her düğüm/öznitelik değeri WeakMap'te tutulur; değer aynıysa yeniden çevrilmez (dd-metin'in NBSP eklemesi de "bizim" sayılır). Geri çağrının sonunda `takeRecords()` kendi kayıtlarımızı atar. Bir karede 200'den çok geri çağrı olursa kare atlanır (ekran kodu metni sürekli TR'ye yazarsa sonsuz döngü olmaz).
   - **Yarım çeviri yok:** `{}` ile yakalanan parça çevrilemez ve Türkçe harf içerirse kalıp uygulanmaz; metin TR kalır ve eksik listesine düşer (TR+EN karışık çıktı üretilmez). Koşuda tam anahtar yoksa parçalar ayrı denenir; çevrilemeyen parça varsa **tam anahtar** eksik listesine yazılır.
   - Çevrilemeyen metin: `DD.ceviri.eksik` (Set) = `window.__ddEksik`.

### Neden bu mimari (alternatiflere göre)
`DD.t()` çağrılarıyla 74 ekran + 22 veri dosyasını yeniden yazmak, koşan E ajanlarıyla çakışır ve 11 bin metni kod içine taşır. DOM katmanı ekranlara dokunmaz, sözlükler gruplara bölünür (çakışmasız paralel iş), TR yolu sıfır maliyetlidir. Bedeli: bağlam bilgisi yok (aynı TR metnin iki anlamı → `baglam`), arama/filtreleme TR veride kalır (bkz. bilinen sınırlar).

## 2. API
```js
DD.dil()                       // 'tr' | 'en'
DD.dilSec('en' | 'tr', {yenile})  // kaydeder (hesap-ayar.dil.dil + dada-dil), ?dil'i adresten siler, dil değiştiyse location.reload()
DD.ceviri.ekle({'TR tam metin': 'EN', ...})
DD.ceviri.kalip([['TR {} metin', 'EN {} text'], ['{#} öğün', '{} meals'], [/^regex (\d+)$/u, 'EN $1' | (m, Y) => '...'], ...], {cekirdek: true})
   // {} her şey, {#} yalnız sayı; çıktıda {} sırayla ya da {1} {2}; Y = {cevir, alt, sayi, AYLAR, AY_EN, AY_EN_K}
DD.ceviri.ayni(['Dada Diet', 'Menemen', ...])   // çevrilmeyen özel ad (çevrilmiş sayılır)
DD.ceviri.baglam('[data-ad="tabagim-ogun"]', {'Ara': 'Snack'})   // bağlama göre karşılık
DD.ceviri.cevir(s) → EN | null    DD.ceviri.t(s) → EN (EN modunda) ya da s
DD.ceviri.sayi('1.250,5 · 19.30')  // → '1,250.5 · 19:30'
DD.ceviri.eksik (Set) = window.__ddEksik    DD.ceviri.hazir (Promise)    DD.ceviri.isle(kok)    DD.ceviri.boyut()
DD.ceviri.DOSYALAR, DD.ceviri.GEC  // yükleme listesi (sabit)
```

## 3. Yükleyici ve router'ın beklemesi
- EN'de `dd-dil.js` yüklenir yüklenmez `dil/en/` altındaki dosyaları **sırayla** ekler (`script.async = false`; sıra: `_cekirdek, ekranlar-1, ekranlar-2, ekranlar-3, galeri, veri-icerik, veri-icerik-2, veri-yasal, veri-program`). Yol betiğin kendi adresinden hesaplanır (`new URL('../dil/en/', currentScript.src)`), kanon galerisi (`<base href="../">`) dahil her sayfada doğru. Eksik dosya uyarıyla atlanır.
- **Router beklemesi (dd-ui.js değişmeden):** `dd-dil.js` `DD.baslat`'ı sarar: `DD.baslat = async (...a) => { await DD.ceviri.hazir; return asil(...a); }`. `index.html` sonundaki `DD.baslat()` çağrısı sözlükler yüklenip ilk DOM geçişi ve gözcü kurulana dek bekler; ilk ekran EN çizilir (TR yanıp sönmez; gözcü mikro görevde, boyamadan önce çalışır). `dd-dil.js` yanlışlıkla `dd-ui.js`'ten önce yüklenirse `Object.defineProperty` ile atama anında sarar.
- **Geç sözlük:** `DD.yukleVeri` de sarılır: `DD.yukleVeri('program-gunleri')` veri dosyası yüklendikten sonra `dil/en/veri-program-gunleri.js`'i yükler, ikisi bitince çözülür (1 MB'lık program günleri sözlüğü açılışta yüklenmez).
- TR'de: hiçbir sarma yok, sözlük isteği yok, gözcü yok.

## 4. dd-ui.js kancası
Gerekmedi, dosyaya dokunulmadı.

## 5. index.html'e eklenecek satır (lead)
`kanon/dd-ui.js` satırının hemen altına:
```html
<script src="kanon/dd-dil.js"></script>
```
Kanon galerisi de çevrilecekse `kanon/index.html`'de aynı yere aynı satır (galeri `<base href="../">` kullanıyor, yol aynı).
Lead satırı ekleyene dek `en-tur.cjs` satırı sayfaya kendisi enjekte eder (rapor başlığında "enjekte edildi" yazar).

## 6. Ayarlar ve menü bağlantısı (lead)
- **Ayarlar dil seçimi şu çağrıyı yapmalı:** `ekranlar/ayarlar.js` `dilBagla` içindeki `DD.on(kok, 'dil-${alan}', v => {...})` işleyicisinin başında:
  ```js
  if (alan === 'dil') { DD.dilSec(v); return; }
  ```
  `DD.dilSec` `hesap-ayar.dil.dil`'i ve yedeği yazar, adresi temizler, dil değiştiyse uygulamayı yeniden yükler (çeviri katmanı açılışta kurulur; EN → TR geri çevirme yerine yeniden yükleme). Ayarlar ekranı radyoyu zaten `hesap-ayar.dil.dil`'den okuyor; EN'de "English" seçili görünür (görüntü kontrol edildi).
- **`veri/hesap.js` satır 86:** `yakinda: ['en']` → `yakinda: []` (yoksa İngilizce seçilince "yakında" toast'u çıkar; karar 3: "Yakında" olmayacak).
- **Yan menü dil seçici (`kanon/dd-menu.js`, bana verilmedi):** şu an `Dil: Türkçe` sabit, Türkçe dışındaki diller `data-menu-yakinda`. EN'de "Language: **Türkçe**" görünür. Önerilen değişiklik: `DILLER = [['tr','Türkçe'],['en','English'],['es','Español'],['ru','Русский'],['de','Deutsch']]`; etkin dil `DD.dil?.() || 'tr'`; `Dil: <b>${ad}</b>`, `aria-checked` etkin dile göre, `data-menu-yakinda` yalnız es/ru/de; tr/en düğmesine `data-menu-dil="tr|en"` ve tıklama işleyicisinde `const l = e.target.closest('[data-menu-dil]'); if (l) { kapat(); DD.dilSec(l.dataset.menuDil); return; }`. Dil adları kendi dilinde kalır (çekirdekte `ayni`).
- İsteğe bağlı küçük düzeltme (dd-ui.js `sayacHazirla`, ~667. satır): sayaç animasyonu `rAF`'te metni `/^\d{1,3}(\.\d{3})*$/` ile okur; EN'de metin "1,041" olduğundan 1000 üstü sayılar sayarak gelmez (değer doğru görünür). Düzeltme: regex `/^\d{1,3}([.,]\d{3})*$/` ve `t.replace(/[.,]/g, '')`.

## 7. Araçlar
### kapsam.py (statik ölçüm)
```
python3 tasks/ceviri/kapsam.py                  # bütün gruplar: özet tablo + tasks/ceviri/eksik-<grup>.txt
python3 tasks/ceviri/kapsam.py ekranlar-1 -v    # tek grup, eksikleri ekrana da yaz
python3 tasks/ceviri/kapsam.py --dosya ekranlar/bugun.js
python3 tasks/ceviri/kapsam.py --aday kanon/dd-ui.js   # bir dosyanın bütün adayları (hata ayıklama)
python3 tasks/ceviri/kapsam.py --gruplar        # gruplar.md'yi yeniden üretir
```
- JS sözcük çözümleyici: tek/çift tırnak ve şablon dizgileri (iç içe `${}` dahil), yorum ve regex değişmezi atlanır. HTML içeren dizgide etiketler metni böler (çalışma anındaki düğüm sınırı), `<b>/<strong>` → `**`, `aria-label/placeholder/title/alt` öznitelik değerleri ayrı aday. Şablonda `${}` yeri `{}` yazılır → **kalıp adayı** ([K]).
- Metin olmayanı eler: sınıf/ikon/rota/anahtar (ASCII küçük harf tek sözcük), camelCase, kısaltma, slug, CSS, seçici, SVG yol verisi, yerel ayar, tuş adları. Kalan gürültü grup başına `tasks/ceviri/yoksay-<grup>.txt` (örnek: `yoksay-_cekirdek.txt`).
- Ölçüm, çalışma anı motorunun kendisiyle yapılır (`_motor.cjs`, `dd-dil.js`'i node'da yükler): kalıp adayı örnek değerlerle (12, 1.250, 2,5, Zeynep, Kahvaltı, 19.30, 11 Kasım) doldurulur, biri çevrilirse karşılanmış sayılır.
- **Sahiplik:** aynı metin birden çok grupta geçerse yalnız sahibinin eksik listesinde görünür (sıra: `_cekirdek > veri-yasal > veri-program > veri-program-gunleri > veri-icerik > veri-icerik-2 > ekranlar-1 > ekranlar-2 > ekranlar-3 > galeri`); "devir" sütunu. Çifte iş ve çakışan karşılık olmaz.
- Sınır: `'a' + x + 'b'` birleştirmesi parça parça görünür (STIL.md §6); şablon örnek doldurma yaklaşık, son söz EN turunda.

### en-tur.cjs (canlı tarama)
```
node tasks/ceviri/en-tur.cjs <port> <genişlik> <çıktıDizini> [--rota <parça>] [--tam] [--haller hepsi] [--ss] [--tetik <n>] [--misafir yok] [--paralel <n>]
node tasks/ceviri/en-tur.cjs 8763 390 /tmp/en390        # tam tur ≈ 5 dk (5 işçi)
```
- Rota listesi: `#/durumlar` sayfasının ekran listesi (durumlar.js `ornek()` örnek parametreleri, `hal-tur.cjs`/`tur2.cjs` ile aynı örnekler) + ekrana özgü haller (`?hal=limit` vb.) + akışlar + bütün onboarding adımları (`DDV.onboarding.adimlar`) + bütün ayarlar bölümleri + `#/durumlar`, `#/hata`; detay kalıplarında sayfalardan bulunan bağlantılarla kalıp başına 3 örnek (`--tam`: hepsi). `_liste.js`'teki 94 rotanın 94'ü gezilir.
- Haller: her rotada normal + `cevrimdisi` + (`e.bos` varsa) `bos`; `yukleniyor/hata/giris/kilitli` ortak bileşen olduğu için birer örnekte (`--haller hepsi`: hepsi). Üye + misafir. Her sayfa temiz durumla açılır.
- Toplanan: bütün metin düğümleri (görünür bayrağıyla) + öznitelikler + `document.title` + `window.__ddEksik`. Türkçe tespiti: Türkçe harf ya da Türkçeye özgü sık sözcük; `izinli.txt` ve sözlüklerdeki `DD.ceviri.ayni` listesi metinden öbek olarak düşülür.
- Tetikleyiciler: sayfa başına en çok `--tetik` (varsayılan 10) `[data-eylem]` (sil/çıkış/sıfırla/dondur hariç), `[aria-haspopup]`, `[data-menu]` (yan menü), `.dd-more`, `[data-uzun]`; açılan sheet/dialog/toast/menü metni ayrıca taranır. `#/durumlar` "Bildirim ve onay pencereleri" örnekleri bu yolla açılır.
- Taşma: belge kaydırma genişliği + ekran/katman öğelerinden sağ kenarı aşan (Gastro kaydırıcıları hariç) + kesilen düğme/çip/etiket.
- Çıktı: `sonuc.json` (sayfa bazında TR, eksik, popup, taşma, hata; `trTum`, `eksikTum`) + `ozet.txt` (rota sayısı, TR kalan, rota bazında liste, taşma, hata).

## 8. Gruplar ve dosyalar (sabit, `tasks/ceviri/gruplar.md`)
| Grup | Sözlük | Kaynak |
|---|---|---|
| _cekirdek | dil/en/_cekirdek.js | kanon dd-ui, dd-kalip, dd-kartlar, dd-gosterge, dd-cizici, dd-menu, dd-metin, dd-takvim, dd-ogun, dd-ogun-motor, dd-tokens (nav), index.html |
| ekranlar-1 | dil/en/ekranlar-1.js | ekranlar ai-kamera … denge (21 dosya) |
| ekranlar-2 | dil/en/ekranlar-2.js | ekranlar destek-gruplari … onboarding (26) |
| ekranlar-3 | dil/en/ekranlar-3.js | ekranlar oturum-doldu … yetki-yok (26) + kanon/dd-cihaz.js (E3'ün telefon.js'iyle aynı ajanda) |
| veri-program | dil/en/veri-program.js | veri/programlar.js, ogun-sablonu.js |
| veri-program-gunleri | dil/en/veri-program-gunleri.js (geç yüklenir) | veri/program-gunleri.js |
| veri-yasal | dil/en/veri-yasal.js | veri/yasal.js |
| veri-icerik | dil/en/veri-icerik.js | diğer veri (besinler, disarida, diyetisyenler, ai, hesap, onboarding, …) |
| veri-icerik-2 | dil/en/veri-icerik-2.js | veri/rehber.js, kutuphane.js, kac-kalori.js, uye.js |
| galeri | dil/en/galeri.js | kanon/galeri.js + ekranlar/durumlar.js |
Planlanan 7 gruba iki bölünme ekledim (gerekçe: yük dengesi ve geç yükleme): `veri-program-gunleri` ayrı dosya, çünkü yalnız program detayında yüklenmeli; `veri-icerik-2` ayrı, çünkü `veri-icerik` tek başına ~122 bin eksik karakterdi. Ekranlar alfabetik üçe, eksik karakter yüküne göre (≈33-37 bin) bölündü.

**6 ajan için önerilen dağılım** (eksik karakter): A1 ekranlar-1 + galeri (44 bin) · A2 ekranlar-2 + veri-program-gunleri (75 bin, kalıp ağırlıklı: "Besin (hazırlık) miktar ölçü (g)") · A3 ekranlar-3 + veri-icerik-2 (93 bin) · A4 veri-program (113 bin, uzun program metinleri) · A5 veri-icerik (62 bin) · A6 veri-yasal (62 bin, dikkat isteyen). Arayüz metni karakter başına daha zahmetli olduğundan ekran grupları hafif tutuldu. Not: kalıp işlevi `Y.cevir()` ile başka grubun sözlüğünü de kullanır (çalışma anında tek birleşik sözlük); program günleri ajanı besin adlarını veri-icerik'in karşılıklarına dayandırabilir, ama sahiplik kuralı gereği besin adını kendisi yazmaz.

## 9. Kapsam ölçümü (ilk, _cekirdek dolu, diğerleri boş)
`python3 tasks/ceviri/kapsam.py`:
```
grup                      düz  eksik  kalıp  eksik  eksik kar.  devir  kapsam
_cekirdek                 443      0     77      0           0      0  %100.0
ekranlar-1               1003    912    214    184       33495    226  %9.9
ekranlar-2                928    897    210    191       37022    243  %4.4
ekranlar-3                843    809    283    249       33233    307  %6.0
veri-program              606    567      0      0      113229      8  %6.4
veri-program-gunleri     1213   1213      0      0       38077     12  %0.0
veri-yasal                762    732      0      0       61597     30  %3.9
veri-icerik              2102   1923      0      0       62167    150  %8.5
veri-icerik-2             812    770      0      0       60032     48  %5.2
galeri                    527    480      7      7       10309    231  %8.8
TOPLAM                   9239   8303    791    631      449161   1255  %10.9
```
Toplam ≈ 10.000 benzersiz aday, ≈ 449 bin eksik karakter (lead tahmini 11 bin / 680 bin tekrarlı sayımdı). Ekran gruplarındaki %4-10 hazır kısım çekirdeğin ortak sözcükleri ve kalıplarından gelir.

**EN turu (ilk, 390px, `node tasks/ceviri/en-tur.cjs 8763 390 <dizin> --tetik 4`):** `rota 94/94 · sayfa 414 (üye 293 + misafir 121; 138 hal sayfası; 265 popup açıldı) · TR kalan (tekil) 3801 (görünür 3325) · __ddEksik (TR) 3419 · taşma 0 sayfa · hata 1 sayfa`. TR kalanın en çok olduğu rotalar: `#/yasal/:slug` 327, `#/ayarlar/:bolum` 250, `#/durumlar` 175, `#/disarida` 173, `#/kac-kalori/:slug` 149, `#/onboarding/:adim` 117, `#/program/:slug` 110, `#/rozetler` 103. Hatasız çevrilen örnek: `#/programlar?hal=hata` (TR kalan 0, ekran görüntüsü).

## 10. Kanıt
- Ekran görüntüleri `docs/screenshots/ceviri/D0/` (390, EN): `bugun.png` (alt menü Today/Fasting/What Did I Eat?/Smart Plate/Profile, halka "Eaten/Left/Planned", 1,041, 1,650 kcal, Next meal · 19:30, takvim "Nov 2–8, 2026", MON…SUN), `bugun_hal_cevrimdisi.png` (You’re offline · Last synced 17:10), `programlar_hal_hata.png` (hata hali tamamen EN, koyu parça korunmuş), `ayarlar.png`, `durumlar.png` (ekran metinleri henüz TR: grup ajanlarının işi). TR karşılaştırma: `tr-bugun.png`, `tr-programlar_hal_hata.png` (TR değişmedi: 1.041, 19.30, PZT…).
- TR bozulmadı: `python3 tasks/araclar/denetim.py` → hex 0, style 0, px 0, ic 0, sinif 0; `node --check` kanon/dd-dil.js, dil/en/*.js, tasks/ceviri/*.cjs temiz; TR'de `?dil=tr` + dd-dil.js enjekte ve enjekte edilmeden sayfa hatası yok, `lang="tr"`, sayı/saat TR biçimde.
- EN turunda taşma 0 sayfa (çekirdek metinleriyle; grup çevirileri geldikçe yeniden ölçülmeli).

## 11. Bilinen sınırlar
1. **Arama ve filtre TR veride:** besin/uzman/program araması kullanıcının yazdığını TR veriyle eşleştirir; EN kullanıcı "apple" yazınca "Elma" bulunmaz. Arama kaynağına EN adı eklemek ekran işi (kaynak değişikliği), D0 kapsamı dışı.
2. **Çizimde ölçülen metin:** router `ciz` içinde eşzamanlı ölçüm yapan bileşenler (kubbe/detay başlık boyu, "Devamını oku" 3 satır denetimi) TR metni ölçebilir; çeviri hemen ardından (boyamadan önce) gelir. EN metin belirgin uzunsa düzen farkı olabilir; `en-tur.cjs` taşma ve kesik düğme listesi bunu yakalar.
3. **Sayaç animasyonu:** EN'de 1000 üstü sayılar sayarak gelmez (bkz. §6 isteğe bağlı düzeltme).
4. **Bağlamsız sözlük:** aynı TR metnin farklı anlamı (`Ara` = arama / ara öğün) `baglam` ile çözülür; ajan fark etmezse yanlış karşılık TR görünmediği için turda yakalanmaz (STIL.md §6).
5. **Kalıpların otomatik karşılığı** bağlama uymayabilir (ör. saat biçimi seçeneği "24 saat" → "24 hours"); tam metin sözlüğe yazılınca öncelik sözlüktedir.
6. **Çevrilmeyen yüzeyler:** `manifest.webmanifest` adı, `<meta>` başlıkları, CSS `content:` (yalnız ikon kodları var), tarayıcı yerel `alert/confirm` (kullanılmıyor). Kullanıcı girdisi ve kayıtlı kullanıcı içerikleri (not, mesaj) çevrilmez.
7. **Ekran kodunun metinden mantık okuması:** `uzunBas` diyalog başlığını `textContent`'ten alır (EN gelir, sorun değil). Metin karşılaştırmasıyla dallanan kod taramada bulunmadı.
8. **EN turunda bulunan, EN'den bağımsız uygulama hatası (TR'de de var):** `#/ayarlar/profil`'de değişiklik yapmadan "Kaydet" (`data-eylem="profil-kaydet"`) → `TypeError: Cannot read properties of null (reading 'ad') at profilForm (ekranlar/ayarlar.js:162)`. TR'de dd-dil.js olmadan aynı tıklamayla tekrarlandı; ayarlar.js sahibine (E4) iletilmeli. Ayrıca önceki sayfaların tıklamalarıyla kirlenmiş durumda `#/onboarding/sonuc` ve `#/onboarding/saglik?hal=cevrimdisi` `saglikSecili` (undefined `find`) hatası verdi; temiz durumla tekrar etmedi (onboarding durumunun yarım kaldığı hal; onboarding sahibine not). Tur artık her sayfayı temiz durumla açıyor.
9. **kapsam.py yaklaşık bir süzgeçtir** (gürültü ve `+` birleştirme); son ölçüt EN turudur ("TR kalan 0").
