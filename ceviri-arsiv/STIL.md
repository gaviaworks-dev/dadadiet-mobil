# EN çeviri stili (Dada Diet mobil)

Kaynak dil Türkçedir; EN katmanı `kanon/dd-dil.js` ile çizimden sonra çevirir. Bu dosya bütün sözlük ajanlarının ortak kuralıdır. Terim tablosu tektir: aynı TR terim her ekranda aynı EN karşılığı alır. Tabloda olmayan bir ürün/özellik adına rastlarsan uydurma; lead'e bildir, tabloya o eklesin.

## 1. Ses
- Kısa, samimi, ikinci tekil: **you**. TR "sen" dili → EN "you". "Please" yalnız gerçekten rica olan yerde.
- Kısaltma serbest ve doğal: you're, don't, can't, we'll.
- Düğme ve eylem: emir kipi, 1-3 sözcük ("Save", "Add to meal", "Try again"). TR'de olmayan ünlem ya da süs ekleme.
- Büyük harf: TR kaynak nasıl yazıyorsa EN aynı düzende. TR cümle düzeni ("Öğün saatlerim") → EN cümle düzeni ("My meal times"); TR başlık düzeni ("Hesap Ayarları", menü öğeleri, ürün adları) → EN Title Case ("Account Settings").
- Anlamı koru, uzunluğu sınırla: EN metin TR'den belirgin uzunsa (düğme, çip, sekme, alt menü) kısa eşanlamlıyı seç; `en-tur.cjs` taşma ve kesik düğme raporlar.
- Ekranda iç not yok ("demo", "prototype", "sample", "simulation" yazma). İstisna: Pro fiyatlarındaki "örnek" etiketi → "sample" (Beyar kararı 1).
- Yeni bilgi, iş kuralı, sayı ekleme; TR'de olmayanı EN'e yazma.

## 2. Sayı, birim, tarih, saat (çekirdek kendiliğinden çevirir)
Çekirdek kalıplar (dil/en/_cekirdek.js) şu biçimleri her metinde dönüştürür; sözlük değerinde de bu biçimi kullan:
| TR | EN |
|---|---|
| 1.250 (binlik) | 1,250 |
| 2,5 (ondalık) | 2.5 |
| 19.30 (saat) | 19:30 (24 saat; AM/PM yok) |
| 19.30–20.00 | 19:30–20:00 |
| 11 Kasım | Nov 11 |
| 11 Kasım 2026 | Nov 11, 2026 |
| Çarşamba, 11 Kasım | Wednesday, Nov 11 |
| Kasım 2026 | November 2026 |
| 3–9 Kasım | Nov 3–9 |
| Pzt Sal Çar… | Mon Tue Wed… |
| bugün / dün / yarın | today / yesterday / tomorrow |
| 5 dk önce, 2 sa önce, 3 gün önce | 5 min ago, 2 h ago, 3 days ago |
| 1 sa 20 dk | 1 h 20 min |
| %12 | 12% |
| 149,99 TL | 149.99 TL (para birimi TL kalır, dönüştürme yok) |
| 7 gün, 1 gün, 3 öğün, 2 porsiyon, 8 bardak, 1.000 adım | 7 days, 1 day, 3 meals, 2 servings, 8 glasses, 1,000 steps |
| 7 günlük | 7-day |
| 1. gün, 2. hafta, Adım 2 / 5 | Day 1, Week 2, Step 2 of 5 |
Birimler metrik kalır: kcal, g, kg, ml, L, cm. Dönüştürme (lb, oz, °F) yok. kcal hiçbir zaman "calories" ile değiştirilmez (sayıdan sonra kcal; tek başına "Calories" serbest).

## 3. Terim sözlüğü (tek liste)
Ürün ve özellik adları. Başlık düzeni kaynaktaki gibi; cümle içinde de aynı ad kullanılır.
| TR | EN | Not |
|---|---|---|
| Dada Diet, Dada Diet Pro, Dada Gastro, Dada Fit, Pro | aynen | marka, çevrilmez |
| Bugün (sekme) | Today | |
| Oruç (sekme), Oruç & Saatler | Fasting, Fasting & Times | |
| Ne Yedim? | What Did I Eat? | AI kamera özelliği |
| Akıllı Tabak | Smart Plate | |
| Akıllı Tabak ve Değişim | Smart Plate & Swaps | |
| Profil | Profile | |
| Tabağım / Tabaklarım | My Plate / My Plates | |
| Tabak Kur | Build a Plate | |
| Tabak çek / Tabağını çek | Snap a plate / Snap your plate | |
| Denge, Denge Skoru, Denge puanı | Balance, Balance Score, balance score | |
| Muadil, Muadil bulucu | Swap, Swap finder | |
| Kaçamak | Treat | plan dışı yeme |
| Kıyasla / Besin Karşılaştır | Compare / Compare Foods | |
| Etiket Okuma | Label Reading | |
| Barkod tara | Scan barcode | |
| Tahlil | Lab results | |
| Sesle anlat | Tell by voice | |
| Yeme penceresi | eating window | |
| Biyolojik fazlar | Biological phases | |
| Öğün, ara öğün | meal, snack | |
| Kahvaltı, Öğle (yemeği), Akşam (yemeği), Ara öğün, İkindi | Breakfast, Lunch, Dinner, Snack, Afternoon snack | |
| Öğün saatlerim, Öğün düzeni | My meal times, Meal schedule | |
| Hedef, Kalan, Alınan, Planlı | Goal, Left, Eaten, Planned | halka/özet |
| Program, Programlarım, Program Bul | Program, My Programs, Program Finder | |
| Bana Uygun Olanı Bul | Find What Suits Me | |
| Diyetisyen, Uzman, Uzmanım, Diyetisyenim | Dietitian, Expert, My Expert, My Dietitian | |
| Dyt. / Uzm. Dyt. (unvan) | Dt. / Spec. Dt. | çekirdek kalıbı; ad aynen |
| Sağlık dosyam | My health file | |
| Beslenme planım, Haftalık menüm, Alışveriş listem | My nutrition plan, My weekly menu, My shopping list | |
| Kaydettiklerim / Kaydedilenler | My Saved Items / Saved | |
| Rozetlerim, Meydan Okumalar | My Badges, Challenges | |
| Tercihlerim | My Preferences | |
| Veri izinlerim, Açık rıza | My data permissions, explicit consent | |
| Bağlı uygulamalar (ve cihazlar) | Connected apps (and devices) | |
| Çözüm merkezi, Destek talebi | Help center, Support request | |
| Destek grupları | Support groups | |
| Paketlerim, Ödemelerim | My Packages, My Payments | |
| Hesaplayıcılar, Sağlık Testleri | Calculators, Health Tests | |
| Besin Kütüphanesi | Food Library | |
| Kaç Kalori? | How Many Calories? | |
| Beslenme Rehberi / Rehber | Nutrition Guide / Guide | |
| İpuçları & Püf Noktaları | Tips & Tricks | |
| Dışarıda Ne Yesem? | Eating Out | |
| Görüş Bildir | Send Feedback | |
| Giriş yap, Üye ol, Çıkış yap | Sign in, Sign up, Sign out | "Log in" kullanma |
| Misafir | Guest | |
| Hesabı dondur, Hesabımı sil | Freeze account, Delete my account | |
| İki adımlı doğrulama | Two-step verification | |
| Uygulama kilidi | App lock | |
| Sessiz saatler | Quiet hours | |
| Bildirim | Notification | |
| Çevrimdışı | Offline | |
| Yakında | Coming soon | |
| KVKK Aydınlatma Metni | KVKK Privacy Notice | KVKK kısaltması kalır |
| Sağlık Verisi Politikası, Kullanım Koşulları, Gizlilik Politikası, Çerez Politikası | Health Data Policy, Terms of Use, Privacy Policy, Cookie Policy | |
| Hakkımızda, Editoryal Kurul, Künye, İletişim, SSS | About Us, Editorial Board, Imprint, Contact, FAQ | |
| Apple Health, Health Connect, Face ID | aynen | platform adı |

## 4. Yasal metin (veri-yasal)
- Anlam birebir. Hüküm ekleme, çıkarma, yumuşatma, özetleme yok. Madde numarası, sıra ve başlık yapısı aynen.
- Kanun ve kurum adları: resmi ad + ilk geçişte parantez içinde açıklama: "KVKK (Turkish Personal Data Protection Law No. 6698)", "Kişisel Verileri Koruma Kurumu" → "Personal Data Protection Authority (KVKK)". Sonraki geçişlerde kısaltma.
- Şirket bilgileri (unvan, MERSİS, adres, vergi dairesi, e-posta) olduğu gibi kalır; unvan çevrilmez.
- Hukuki terim tutarlılığı: veri sorumlusu → data controller; veri işleyen → data processor; açık rıza → explicit consent; ilgili kişi → data subject; aydınlatma metni → privacy notice.
- Belirsiz cümlede yorum yapma: en yakın literal çeviriyi yaz ve lead'e not düş.

## 5. Yemek, besin, yer ve kişi adları
- Yerleşik İngilizcesi olan besin/yemek: o ("Tavuk Göğsü (ızgara)" → "Chicken Breast (grilled)", "Mercimek Çorbası" → "Lentil Soup"). İngilizcede de Türkçe adıyla yerleşmiş olanlar (Ayran, Baklava, Kebab yerine yerel ad) aynen.
- Yerleşik İngilizcesi olmayan yemek (Menemen, Lahmacun, Mantı, Karnıyarık…): TR ad **aynen**, açıklama ekleme. Bu adları kendi sözlüğünde `C.ayni([...])` ile bildir (çevrilmiş sayılır, EN turunda TR sayılmaz). `tasks/ceviri/izinli.txt`'e ajan yazmaz (paralel çakışma); o dosya lead'in kısa listesidir.
- Kişi adı, şehir, ilçe, mekân, marka: aynen (`C.ayni`).
- Hazırlık niteliği parantezde: haşlanmış → boiled, ızgara → grilled, fırında → baked, çiğ → raw, yarım yağlı → semi-skimmed / reduced-fat, tam yağlı → full-fat, pişmiş → cooked, salamura → brined.
- Ölçüler: su bardağı → cup, çay bardağı → tea glass, yemek kaşığı → tbsp, tatlı kaşığı → dessert spoon, çay kaşığı → tsp, kase → bowl, dilim → slice, avuç → handful, orta boy → medium, küçük boy → small, büyük boy → large, kibrit kutusu kadar → matchbox-sized, el ayası kadar → palm-sized.

## 6. Teknik kurallar (sözlük dosyası)
- Anahtar = ekranda görünen TR tam metin; `eksik-<grup>.txt`'teki satırı aynen kopyala. Boşluk/satır sonu farkı önemsiz.
- `<b>`/`<strong>` parçalı metin tek anahtar: `'Bugün **3 öğün** kaydettin': 'You logged **3 meals** today'`. EN'de koyu parça sayısını koru (düğümler yerinde kalır, ekran kodunun tuttuğu öğe kopmaz).
- Değişkenli metin kalıpla: `C.kalip([['{#} öğün kaydettin', 'You logged {} meals'], ['{} ile paylaş', 'Share via {}']])`. `{}` her şey, `{#}` yalnız sayı; çıktıda `{}` sırayla, `{1}` `{2}` yeniden sıralama. Yakalanan parça sözlükte aranır; çevrilemeyen ve Türkçe harfli parça kalıbı iptal eder (yarı TR çıktı olmaz).
- Tekil/çoğul: özel durumu önce yaz (`['1 öğün kaldı', '1 meal left']`, sonra `['{#} öğün kaldı', '{} meals left']`). Kalıplar sırayla denenir; genel kalıbı özel olanın altına koy.
- TR ek alan değişkenler (Kahvaltıya, Pro’ya): kalıbı ekli haliyle yaz (`'{}’ya geç'`), yakalanan parçanın sözlükte karşılığı olsun.
- Arama sırası: bağlam → sözlük (tam metin) → büyük/küçük harf duyarsız sözlük → grup kalıpları → çekirdek kalıpları → ` · ` / `, ` ile bölünmüş parçalar → sondaki noktalama/parantez. Çekirdek kalıbı bağlama uymayan bir karşılık veriyorsa (ör. saat biçimi seçeneği "24 saat" → "24 hours" yerine "24-hour"), tam metni sözlüğüne yaz; sözlük kalıptan önce gelir. EN turunda bu tür metin TR görünmediği için kendin göz at.
- Aynı TR metin bağlama göre farklıysa: `C.baglam('<seçici>', {'Ara': 'Snack'})` (öğe closest(seçici) ise önce bu).
- Çekirdekte (dil/en/_cekirdek.js) olanı tekrar yazma; ortak terim eksikse lead'e bildir. Başka grubun sahip olduğu metin senin eksik listende görünmez (sahiplik sırası `gruplar.md`).
- Kaynak dosyalara (ekranlar, veri, kanon) dokunma. Ekranda görünmeyen aday (kimlik, anahtar) → `tasks/ceviri/yoksay-<grup>.txt`.
- `+` ile birleşen kaynak dizgileri (`'Yeme penceren ' + saat + ' kapanıyor'`) kapsamda parça parça görünür; kaynağa bakıp tam metni kalıpla yaz, parçaları yoksay dosyasına ekle.

## 7. Doğrulama
1. `node --check dil/en/<grup>.js`
2. `python3 tasks/ceviri/kapsam.py <grup>` → eksik 0 (ya da yalnız gerekçeli yoksay).
3. `node tasks/ceviri/en-tur.cjs 8763 390 <klasör> --rota <ekranların>` → TR kalan 0, taşma 0; 430'da da bir kez.
4. Ekran görüntüsüne bak: EN metin kesilmiyor, satır kırılımı makul.
