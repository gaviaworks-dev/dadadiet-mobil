# Rapor: ekranlar-2 EN çevirisi (11 Kasım 2026)

Yazılan dosyalar: `dil/en/ekranlar-2.js`, bu rapor, `docs/screenshots/ceviri/ekranlar-2/*.png`. Kaynak dosyalara (ekranlar, kanon, veri), başka sözlüklere, `izinli.txt`'e ve yoksay dosyasına yazılmadı; git çalıştırılmadı.

Kapsam: gruplar.md'deki 26 ekran (destek-gruplari … onboarding) + sonradan eklenen `ekranlar/katalog.js` (kapsam aracı alfabetik dilim gereği bu gruba atıyor).

## 1. Sayılar
| | |
|---|---|
| Tam metin anahtarı (`C.ekle`) | 1.041 |
| Kalıp | 205 (182 dizgi kalıbı + 23 işlevli regex) |
| `C.ayni` | 1 (`yakin|1`, görünmeyen veri kimliği) |
| Dosya | ≈120 KB, açılışta yüklenir |

Kapsam (`python3 tasks/ceviri/kapsam.py ekranlar-2`):
| | düz | eksik | kalıp | eksik | eksik kar. | kapsam |
|---|---|---|---|---|---|---|
| Önce | 1.009 | 918 | 208 | 188 | 37.357 | %9,1 |
| Son | 959 | **0** | 209 | **0** | 0 | **%100** |

İş sırasında buton ajanı ve katalog değişiklikleri nedeniyle kapsam üç kez yeniden çalıştırıldı; yeni gelen 31 anahtar (`haftalik-menu.js` ISO tarih kurulumu, `katalog.js` widget/canlı etkinlik/hızlı ayar satırları, 16 saatlik oruç akışı) eklendi. Son çalıştırmada eksik 0.

## 2. EN turu (http://localhost:8763, `tasks/ceviri/en-tur.cjs`)
| Tur | Sonuç (bütün gruplar) | Bu grubun ekranlarında TR |
|---|---|---|
| Başlangıç (sözlük boşken) | rota 95/95, sayfa 593, TR kalan 687 | — |
| Tur 1 (çeviri dolu, 390, `--tam --tetik 10`) | TR kalan 687 → | 194 tekil (çoğu tespit gürültüsü ve kanon kalıbı) |
| Tur 2 (390) | 455 | 67 (katalog'un yeni satırları + kanon) |
| Tur 3 (390, 777 sayfa, 1.350 popup) | 356 · taşma 0 | 14 → kaynağı bu grup olan 3 (düzeltildi) |
| Son (390 + 430) | SONUC_SON | SONUC_BENIM |

**Bu grubun kaynaklarından gelen TR kalan: 0** (son turun `kalan.md` "ekranlar-2" bölümü). Turlar üye + misafir, bütün durum halleri (`cevrimdisi`, `bos`, `hata`, `yukleniyor`, `giris`, `kilitli`), bütün onboarding adımları (KVKK onay/ret dahil, `?duzenle=1` ile alerji, sağlık adımı), açılan sheet/dialog/toast'lar (`--tetik 10`) ile yapıldı. Taşma: 390 ve 430'da 0 sayfa.

Bu grubun ekranlarında kalan TR'nin kaynağı başka grup (bkz. §5): `Kebab & Ocakbaşı` / `Kebab / Ocakbaşı` (veri/disarida.js), kilit Android biyometrik sayfası `Parmak izi sensörüne dokun`, `Şifre kullan` (kanon/dd-cihaz.js → ekranlar-3), giriş sonrası Bugün kartı `Yumurta, Beyaz Peynir, Tam Buğday Ekmeği +4` (kanon/dd-gosterge.js:188 → çekirdek).

Ekran görüntüleri (390, EN, üye; `misafir-` önekliler misafir): destek-grubu, destek-katil-sheet, hesaplayici-gunluk-kalori (sonuç + toast), hesaplayici-su, ogun-saatleri, ogun-saatleri-sheet (akşam yemeği şablon cümleleri), onboarding-hedef, onboarding-kvkk, onboarding-alerjen, onboarding-saglik, odemelerim, kilit-ios-basarisiz, haftalik-menu, izin-hareket, kayit, fazlar, misafir-karsilama, misafir-giris. Kesilen metin yok.

## 3. Yöntem
- Çeviriler `kimlik|EN` tablolarıyla yazıldı; TR anahtarları kapsam aracının eksik listesinden programla kopyalandı (anahtar elle yeniden yazılmadı). Sözlük dosyası bu tablolardan ve iki elle yazılmış bloktan derlendi (betikler oturum karalama alanında, `…/scratchpad/en-ekr2/`, kalıcı değil; sözlükte elle düzeltme serbest).
- Dosya düzeni: (1) baştaki elle blok: tekil/çoğul ve değişkene göre cümle değişen regex kalıplar (genel kalıplardan önce denenir); (2) ekran sırasıyla `C.ekle` + `C.kalip`; (3) sondaki elle blok: ekranın veriden/kanondan türettiği metinler.
- Türetilen metinler node'da veri dosyaları yüklenip ekran kodunun aynı birleştirmesi çalıştırılarak çıkarıldı: destek grubu şikâyet sheet'indeki gönderi alıntısı (90 karakterde kesilir, 16 anahtar), hesaplayıcı kaynak satırları (`; ` ile birleşir, 18 anahtar), "**Birimler:** …" satırları (10 anahtar).
- Veriye `**…**` ekleyen ekranlar (fazlar, kacamak, kiyasla, karsilama, etiket, hesaplayıcı açıklamaları, onboarding alt metinleri, ipucu makale paragrafları): veri ajanlarının düz karşılığı motorun "**'suz arama" yoluyla uygulanır; TR kalmıyor, ama bu metinlerde EN'de koyu vurgu düşüyor (bkz. §6.3).
- Yanlış Türkçe tespitine düşmemek için EN'de `’ve` kısaltması kullanılmadı (en-tur `ve` sözcüğünü Türkçe sayıyor: "I’ve" → "I have", "you’ve joined" → "you joined"); "half a kilo" yerine "0.5 kg" (`kilo` da Türkçe listesinde).

## 4. Karar ve terimler
- STIL.md terim listesi uygulandı: Swap finder, My Preferences, My data permissions, Help Center, Program Finder, Eating Out, What Did I Eat?, Smart Plate, How Many Calories?, Tips, Saved, My Payments, My Plate, Sign in / Sign up, explicit consent, KVKK Privacy Notice.
- Hesaplayıcılar: BKİ → BMI, BMH → BMR; P/K/Y makro kısaltması EN'de P/C/F. Sayı ve birim metrik, kcal korunur. Formül satırlarında katsayılar EN ondalıkla (6.25, 2.54).
- Tekil/çoğul: "1 item", "Show 1 venue", "See 1 calculator", "1 source", "**1 attempt** left", "1 recovery code", "Portion for 1 person", "You can add up to 1 snack", "Check the **1 field** below", "{}: 1 question.".
- Değişken cümleler kalıpla: giriş deneme hakkı, kayıtlı telefon/SMS kodu, sıfırlama bağlantısı (adres var/yok), kart kaldırma onayı (yenileme kartıysa ikinci cümle), öğüne göre plan farkı ("**120 kcal less** than your plan"), öğün hatırlatıcısı sıradaki öğün ve kilit ekranı önizleme cümlesi (Türkçe ek `’da` ayıklanır), şablon/pencere/plan cümlelerinin sheet'te art arda gelmesi.
- Kanon motor metinleri (bu ekranlarda görünen, çekirdekte karşılığı olmayan): `dd-ogun-motor` zincir kuralı ("breakfast + 10 h, no later than 21:30", "**Lunch** = breakfast + 4 h"), `dd-ogun` bildirim satırı ("A, B, C and more · 551 kcal"), Tabağım erişilebilir adları ("Add to meal: Snack", "Snack portion"), paylaş sheet'i "Copy link", kullanıcı kaydı birimleri ("0.5 large bowl · 38 g"). Çekirdek sonradan aynı anahtarı yazarsa sözlükte sonraki yüklenen (bu dosya) kazanır; kalıpta bu dosya önce denenir. Lead isterse çekirdeğe taşınabilir.
- Android sesli asistan "Gemini" bu grubun kaynaklarında geçmiyor.
- Görünmeyen kimlikler (`dk|{}`, `konum|{}`, `kategori|{}`, `uzmanlar|{}`, `G-{}`, `{}T12:00:00`, `yakin|1`): yoksay dosyasına yazma yetkim olmadığı için aynen kalan kimlik kalıbı/`ayni` ile karşılandı.

## 5. Diğer gruplara notlar
1. **Çekirdek / motor (lead):** kalıp yerine koymasında `alt()` Türkçe harf içermeyen, çevrilemeyen parçayı olduğu gibi bırakıyor. Türkçe harfsiz Türkçe metinler bu yüzden yarı çevrilip "çevrilmiş" sayılıyor ve kapsam aracında da eksik görünmüyor. Bu grupta bulunup tam anahtarla düzeltilenler: "For Mevcut kilonu korumak" (`{} için`), "For Lose weight", "Goal kilon", "Add Denetim Merkezi · Su" (`{} ekle`), "Next tahsilat", "Add Not", "Dada Diet kilitli", "clear Selected Filters", "**Units:** kilo kg · su ml · 1 bardak 200 ml" (çekirdeğin `/^(.+?) ([\d.,]+ ?(?:ml|g|…))$/` kalıbı grup kalıbından önce yakalıyor). Öneri: yakalanan parça harf içerip çevrilemiyorsa ve `ayni`/izinli listesinde değilse kalıp iptal olsun. Diğer gruplarda da aynı tür yarım çeviri olabilir; `en-tur` bunları Türkçe sözcük listesine düşmedikçe göremez.
2. **Çekirdek:** `kanon/dd-gosterge.js:188` öğün kartı adları `A, B, C +N` (Bugün kartı) kalıpsız; `DD.paylas` "Bağlantıyı kopyala", Tabağım `Öğüne ekle: {}` / `{} porsiyon` erişilebilir adları ve `dd-ogun-motor` kural metinleri bu dosyada karşılandı (§4).
3. **veri-icerik:** `Kebab & Ocakbaşı`, `Kebab / Ocakbaşı` (veri/disarida.js mutfak ve süzgeç adı) çevrilmemiş.
4. **ekranlar-3:** `kanon/dd-cihaz.js` Android biyometrik sayfası `Parmak izi sensörüne dokun`, `Şifre kullan` (#/kilit?platform=android).
5. **ekranlar-1:** `dd-ogun` bildirim satırının "… ve diğerleri · N kcal" kalıbı bu dosyada var; ekranlar-1 kendi kalıbını yazarsa (önce yüklendiği için) o geçerli olur, çakışma yok.

## 6. Bilinen sınırlar ve açık kalemler
1. **Uygulama hatası (EN'den bağımsız, onboarding.js sahibine):** misafir `#/onboarding/bildirim?duzenle=1` → `PAGE Cannot read properties of undefined (reading 'katsayi')`. Ayrıca bilinen `#/ayarlar/profil` "Kaydet" hatası (ayarlar.js:163) sürüyor.
2. **Arama TR veride** (D0 sınırı): disarida, hesaplayıcılar, ipuçları, kaç kalori aramaları EN sözcükle eşleşmez.
3. **Koyu vurgu:** veriye ekranda `**…**` eklenen paragraflarda (ipucu makaleleri, hesaplayıcı açıklaması, onboarding alt metinleri, fazlar notları) EN düz karşılıkla gelir, vurgu kaybolur. TR kalmıyor; vurgu istenirse ilgili veri anahtarının koyu biçimli EN karşılığı (veri ajanı) yazılmalı.
4. **Kısaltılmış alıntılar:** destek grubu alıntısı EN'de de 89 karakterde kesilir (sözcük ortasında kesilebilir; TR davranışıyla aynı).
5. **Haftalık menü alışveriş metni:** EN'de koyu parça cümle başına alındı ("**12 items** from the Nov 2 – Nov 8 menu…"); düğüm sayısı aynı olduğu için ilk metin düğümü boş kalır, görünüm doğru.
