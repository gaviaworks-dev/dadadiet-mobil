# Rapor: veri-program + veri-program-gunleri EN çevirisi (11 Kasım 2026)

Yazılan dosyalar: `dil/en/veri-program.js`, `dil/en/veri-program-gunleri.js`, bu rapor, `docs/screenshots/ceviri/veri-program/*.png` (16 görüntü). Kaynak dosyalara (veri/*, ekranlar/*, kanon/*), başka sözlüklere ve `izinli.txt`'e yazılmadı. git çalıştırılmadı.

## 1. Ne çevrildi
| Dosya | Sözlük | Kalıp / bağlam | Ayni (çevrilmeyen ad) |
|---|---|---|---|
| `veri-program.js` (açılışta) | 575 tam metin: 82 programın adı, açıklaması, kategorisi, neSunar paragrafları, kimlerIcin, uygunDegil, bilgiNotu; programFiltreleri (5 grup), programBul sihirbazı (5 adım + sonuç), sureyeGore, ogun-sablonu adı; ayrıca program-bul.js'in `vurgula()` ile koyulaştırdığı 8 metin `**…**` anahtarıyla | 6 kalıp + 1 bağlam | 6 |
| `veri-program-gunleri.js` (geç) | 549 gün başlığı + 497 kalem adı (koşullu) | 2 kalıp (miktar; "Ad miktar (g)" tam kalem) + 39 ölçü birimi, 33 ön ek parçası | 26 |

Uzun metinlerde (≈120 bin TR karakter) tekrar eden cümleler tek bir ortak ifade listesiyle sabitlendi (TÜBER → "Turkey Dietary Guidelines (TÜBER)", kuru baklagil → legumes, porsiyon → serving / adult portion, kkal → kcal, uyarı ve yasal kalıp cümleleri her programda aynı EN). Liste maddelerinde " — " ayracı korundu (ekran ayraçtan öncesini koyu yapıyor).

### Ekran biçimine uyan kalıplar (veri-program.js)
`ekranlar/program-detay.js` program metnini vurgulu koşu olarak çiziyor; koşu tam metne geri çevrilip EN aynı kuralla vurgulanıyor. Kalıplar yalnız bu grubun metniyse uygulanır (başka ekranı etkilemez):
- `ilkKelimeler`: ilk iki sözcük koyu (Menü nasıl kuruldu, Kimler için kartı).
- `maddeVurgu`: "Baş — açıklama" → "**Baş:** açıklama" (Kimler için / Uygun olmayabilir sheet'leri).
- `notVurgu`: ilk `;`/`.` işaretine kadar koyu (Genel bilgi bandı).
- Özet paragrafı "aciklama + neSunar[0]" birleşik metni cümle sınırından bilinen iki metne bölünür (ekranlar-3'ün şablon kalıbı `{}` ile yakalasa da çalışır). Şablonun kendisi için de yedek kalıp var ("This **7-day** menu is built on **5 meals** a day in the **1,500-1,700 kcal** range."); ekranlar-3 kendi kalıbını yazarsa önce o yüklenir, o kazanır.
- Zorluk "Başlangıç": çekirdekte tek başına "Start"; program kartında (`kcal · Başlangıç` kalıbı) ve detay özet şeridinde (`C.baglam('.dd-facts dd')`) "Beginner".

### Program günleri (veri-program-gunleri.js)
- Ekran kalemi ikiye bölüyor (`coz`): ad + miktar ("1 küçük boy · 50 g"). Miktar kalıbı: "1 small · 50 g", "½ cup, chopped · 75 g", "2 matchbox-sized pieces", "1 level medium ladle", "1 thick palm-sized slice", "5-7 halves", "half a bowl"; tekil/çoğul sayıdan (aralık ve 1½ çoğul, ½ tekil). Birimler çekirdekle aynı karşılıkta (kupa/su bardağı/fincan → cup, yemek kaşığı → tbsp, tatlı kaşığı → dessert spoon).
- Kalem adı: besin/yemek kaydıyla eşleşen 106 ad veri-icerik'in sahipliğinde; eşleşmeyen 349 ad yalnız bu dosyada geçiyor. Hepsi `C.cevir(ad) == null` ise eklenir: birleşik sözlükte karşılığı olan ad ezilmez (veri-icerik.js şu an boş olduğundan 106 ad geçici olarak buradan karşılanıyor; o dosya dolunca onun çevirisi geçerli olur). Sheet başlığı için kök adlar ("Yumurta" → "Egg") de var.
- Tam kalem metni ("Yumurta (haşlanmış) 1 küçük boy (50 g)") kalıpla: ad `Y.cevir()` ile birleşik sözlükten, miktar yukarıdaki kuralla.

## 2. Kapsam (python3 tasks/ceviri/kapsam.py)
| Grup | Önce | Sonra |
|---|---|---|
| veri-program | düz 606, eksik 567, 113.229 kar., %6,4 | eksik 0, %100 |
| veri-program-gunleri | düz 1213, eksik 1213, 38.077 kar., %0 | eksik 0, %100 |

Ek denetim (`node`, motor + bütün sözlükler + veri dosyaları): 82 programın bütün günleri, 17.990 kalem; her kalemin ekranda görünen adı, kökü ve miktarı, gün başlığı (ilk harf büyük), öğün adı, programların vurgulu koşu biçimleri (ilkKelimeler, maddeVurgu, notVurgu), özet paragrafı, kart alt satırı, filtre ve sihirbaz metinleri → **çevrilemeyen 0, çıktıda kalan Türkçe harf 0** (ayni adlar hariç).

`node --check` iki dosyada da temiz.

## 3. EN turu (http://localhost:8763)
- `node tasks/ceviri/en-tur.cjs 8763 390 … --rota program --tam`: rota 4 (#/programlar, #/program-bul, #/program/:slug × 17 program, #/programlarim), sayfa 33, taşma 0, hata 0. TR kalan 150 tekil metin; **bu iki grubun kaynağından gelen 0**. Kalanların tamamı ekran şablonu (ekranlar-3: "7 günlük menü", "/gün", "Günde **5 öğün**…", "Kimler için", "Menü nasıl kuruldu", "Programa başla", "Yaşam", "İhtiyaç", "Program ara", programlarim metinleri), kalem sheet'indeki besin açıklamaları ve "100 g için" (veri-icerik / ekranlar-3) ve Pro kilidi metinleri.
- 430px'te (`--rota program`): sayfa 20, taşma 0, hata 0, bu grupların kaynağından TR 0.
- Ayrı playwright geçişi: program-bul adım 1-5 + giriş, programlar listesi ve filtre sheet'i, 12 program detayı görünümü (farklı programlar ve günler: 1, 2, 3, 4, 5, 6, 15; bilgi kartları, Kimler için / Uygun olmayabilir / Menü nasıl kuruldu sheet'leri, kalem sheet'i) → bu grupların metni TR 0, `__ddEksik`'te bu gruptan 0, taşma yok, sayfa hatası yok.
- Görüntüler (390, EN): `docs/screenshots/ceviri/veri-program/` (akdeniz-tipi-beslenme üst ve 3. gün, aile-hafta-sonu-uc-gun 2. gün ve Kimler için, sekiz-saatlik-pencere-dort-hafta 15. gün, glutensiz-hafta 4. gün, ileri-yas-sofrasi 6. gün, ogrenci 5. gün, vegan-aile-haftasi bilgi kartları, bitkisel-uc-gun Uygun olmayabilir, lokanta-haftasi-yedi-gun Menü nasıl kuruldu, ofis-ogunleri kalem sheet'i, program-bul adım 1 ve 5, programlar ve filtre). Uzun başlıklar üst çubukta mevcut "…" kırpmasıyla kesiliyor (TR'de de aynı davranış); satır kırılımı makul.

## 4. izinli.txt önerileri (lead karar verir; şu an hepsi sözlüklerde `C.ayni` ile bildirildi, EN turu bunları zaten düşüyor)
- Kaynak adı: **TürKomp** (Türk gıda kompozisyon veritabanı; program metinlerinde "TürKomp's …").
- Yerleşik İngilizcesi olmayan, adı aynen kalan yemekler (Türkçe harfli olanlar): **Cacık, Kısır, Mantı, Çökelek, İmambayıldı / İmam bayıldı, Mıhlama, Gözleme, Poğaça, Karnıyarık, Gavurdağı (salatası), Şalgam (suyu)**. Türkçe harfsiz olup aynen kalanlar: Menemen, Haydari, Ezogelin, Simit, Ayran, Piyaz, pilaki, tarator.

## 5. Bilinen sınırlar ve diğer gruplara notlar
1. **Kalem bölme tuhaflığı kaynaktan:** `coz()` "Domates ve salatalık 1 tabak" kalemini "Domates" + "ve salatalık 1 tabak" diye bölüyor (besin kaydı eşleşmesi). EN aynı bölmeyi izliyor: "Tomato" / "and cucumber, 1 plate" (33 ön ek parçası). Daha iyi görünüm kaynak verinin düzeltilmesini ister.
2. **Kalem adları ve veri-icerik:** 106 besin/yemek adı veri-icerik'in; burada yalnız karşılığı yoksa eklenir. veri-icerik farklı ad seçerse ekranda onunki görünür (doğru davranış). Tutarlılık için seçtiğim karşılıklar: Beyaz Peynir → White Cheese, yarım yağlı → reduced-fat (sütte semi-skimmed), Bal Kabağı → Pumpkin, Kabak → Zucchini, Barbunya → Borlotti Beans, Börülce → Black-Eyed Peas, Mercimek Köftesi → Lentil Patties, Çarliston Biber → Charleston Pepper, Tavuk döner → Chicken doner.
3. **Genel kalem kalıbı:** veri-program-gunleri yüklendikten sonra (program detayına girilince) "Büyük harfli ad + miktar" biçimindeki her çevrilmemiş metin bu kalıpla çevrilebilir (ör. başka ekranda "Elma 1 orta boy" → "Apple 1 medium"). Yalnız ad ve miktar ayrı ayrı çevrilebiliyorsa çalışır; yanlış dil üretmez ama başka grubun eksiğini gizleyebilir.
4. **ekranlar-3'e:** program detayı ve listedeki kalan TR (özet şablonu, "N günlük menü", "/gün", bilgi kartı başlıkları, künye etiketleri, "Programa başla", programlarim). Ayrıca program-bul.js'teki `program ${p.zorluk} zorlukta` kalıbı "Başlangıç"ı çekirdekten "Start" alır; zorluk bağlamında "Beginner" olmalı. Programlar kahramanındaki "82 Program / 8 Goal / 4,450 Meal" çoğul eki ekran tarafında.
5. **veri-icerik'e:** kalem sheet'indeki besin açıklamaları (ör. "Güzlük ve kışlık olarak toplanan Fuji elması.", "**Domatesli, biberli** klasik menemen…") ve "Kahvaltılık", "Tatlılar & Atıştırmalıklar" gibi kategori adları.
6. `DDV.sureyeGore` hiçbir ekranda kullanılmıyor; yine de çevrildi. `programBul.kurallar.aciklama` (iç kural metni) ekranda görünmüyor; çevrildi ("gunlukOgun alanı" → "the daily meal count").
7. Arama ve filtre eşleşmesi TR veride kalır (D0 bilinen sınır 1): EN kullanıcı program aramasında İngilizce ad yazarsa bulunmaz.
8. Fork çevirmenlerin işaretlediği seçimler: "esnaf lokantası" → home-style canteen (tek biçime çekildi), "İleri Yaş" → Later-Life, "ortanca gün" → median day, "külliyat" → this dataset, TÜBER dipnot alıntısında "1600 kcal" kaynaktaki gibi virgülsüz.
