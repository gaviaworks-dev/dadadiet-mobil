# Rapor: veri-icerik EN çevirisi (11 Kasım 2026)

Yazılan dosyalar: `dil/en/veri-icerik.js`, bu rapor, `docs/screenshots/ceviri/veri-icerik/*.png` (12 görüntü, 390px, EN). Kaynak dosyalara (veri/*, ekranlar/*, kanon/*), başka sözlüklere, `izinli.txt`'e ve yoksay dosyasına yazılmadı. git çalıştırılmadı.

## 1. Sayılar
| | |
|---|---|
| Tam metin anahtarı (`C.ekle`) | 1.906 |
| Çevrilmeyen ad (`C.ayni`) | 333 (mekan, il/ilçe/semt, kişi, marka, Türk yemeği, görünmeyen kimlik/desen) |
| Kalıp | 0 (kalıp gerekmedi; değişken metinler veriden türetilip tam anahtar yazıldı) |
| Dosya boyutu | ≈178 KB, açılışta yüklenir |

Anahtarların kaynağı:
- **Kaynak adayları:** 15 veri dosyasının bütün adayları (1.964 metin; kapsam aracının saydığı 1.751 + aşağıdaki 213).
- **Türetilen metin (≈300):** ekranların veri-icerik verisinden çalışma anında ürettiği metin. Kaynakta tek parça durmadığı için kapsam aracı görmez:
  - besin/yemek adının bölünmesi (`besin.js`, `besin-ara.js`, `dd-gosterge.js`: `kisaAd` = parantez öncesi başlık, `parantez()` = alt satır): "Trout" / "rainbow · farmed · grilled";
  - haftalık menü kalemleri (`haftalik-menu.js` `coz`, `uzman.js` `parca`, `bugun.js` `kalemAd`): ad, miktar ("2 thin slices · 50 g"), tam kalem, gün başlığı (ilk harf büyük);
  - kaçamak başlığı (`kacamak.js`: "Baklava, 2 slices.");
  - barkod içindekiler satırı (`barkod.js`: `**ilk içerik**, diğerleri.` koşusu ve virgülle başlayan kuyruk düğümü);
  - ekranın `.replace(x, '**x**')` / `vurgula()` ile koyulaştırdığı 40 veri metni (EN'de karşılık gelen ifade koyu);
  - saatli metinlerin ekrandaki noktalı biçimi (`bildirimler.js`, `uzman-sohbet.js` 19:30 → 19.30) için ikinci anahtar.

## 2. Kapsam
| | düz | eksik | eksik kar. | kapsam |
|---|---|---|---|---|
| Önce (`kapsam.py veri-icerik`) | 2.094 | 1.751 | 59.341 | %16,4 |
| Sonra | 2.094 | **0** | 0 | **%100** |

Kapsam aracı geç yüklenen `veri-program-gunleri.js`'i de yükleyerek ölçer; o sözlük yalnız program detayında yüklendiği için ayrıca **açılış sözlükleriyle** ölçtüm (`_motor.cjs` kopyası, GEC hariç): önce 1.970 eksik (213'ü program-gunleri'nin geçici olarak karşıladığı besin adları ve diyetisyen haftalık menüsü kalemleri, 6'sı veri-yasal sahipli), sonra **0**. Türetilen 671 metinde eksik **0**. `hesap.js` ve `onboarding.js` son hâliyle yeniden ölçüldü (iş sonunda): eksik 0. `node --check` temiz, `tasks/araclar/denetim.py` temiz.

## 3. EN turu (http://localhost:8763, `en-tur.cjs`)
| Tur | Sonuç |
|---|---|
| Başlangıç (veri-icerik.js boşken, 390px, tam) | 95 rota, 424 sayfa, TR kalan 2.376 |
| Son (390px, tam, `--tetik 6`) | 95/95 rota, 424 sayfa, TR kalan 1.587 (bütün gruplar), taşma 0, hata 1 sayfa (`#/hata`, beklenen) |
| 430px (`--rota uzman`) | 5 rota, 23 sayfa, taşma 0, hata 0 |

**Bu grubun kaynağından gelen TR kalan: 0.** Kalan TR metinler veri kaynaklarımın adaylarıyla karşılaştırıldı (normalleştirilmiş tam eşleşme + en az 25 karakterlik parça): tam eşleşen 0 (tek eşleşme `. Hedefin` program detayının kendi parçası). Parça eşleşen 18 metin, **ekran şablonunun içine gömülmüş** benim verim; verinin kendisi çevrilebiliyor, şablonu sahibi ekran grubu kalıpla yazınca çevrilir:
- `ekranlar/disarida.js:86` `${m.ad}, Dada Gourmet'te yeni sekmede açılır` (mekan adı `ayni`) — ekranlar-2
- `ekranlar/bildirimler.js` `{başlık}: seçenekler` — ekranlar-1
- `ekranlar/bildirim-onizleme.js` `{ad}, {ad}, {ad} ve diğerleri · {} kcal` ve "Kilit ekranı önizlemesi: …" — ekranlar-1
- `ekranlar/veri-izinleri.js` `{izin isteği notu} Onaylarsan …` — ekranlar-3
- `ekranlar/denge.js` `Tabakta %{}, hedef %{}. {mesaj}` (mesajlar çevrili) — ekranlar-1
- `ekranlar/saglik.js` `{}/12 aralıkta · {kaynak}` — ekranlar-3
- `ekranlar/izinler.js` "Sağlık verin reklam için kullanılmaz; izni istediğin an Ayarlar’dan geri alırsın." (ekranın kendi metni)

Görüntüler (`docs/screenshots/ceviri/veri-icerik/`): besinler, besin-detay (Trout / rainbow · farmed · grilled), disarida, uzman-bul, uzman-profil, haftalik-menu (kalem ad + miktar EN), ai-menu, barkod, bildirimler, testler, onboarding-hedef, kacamak. Veri metinleri EN; görüntülerde kalan TR başlık ve düğmeler ekran gruplarının (henüz dolmamış) metni.

## 4. Besin adı uyumu (veri-program-gunleri.js ile)
Program ajanının `AD` haritasındaki 497 addan benim sözlüğümde de karşılığı olan 180'i karşılaştırıldı: 168 aynı, 12 farklı (kalan 317 ad yalnız program günlerinde geçiyor, onun sahipliğinde). Farkların 7'si yalnız harf büyüklüğü ya da tekil/çoğul (Beyaz Peynir, Pirinç Pilavı, Siyah/Yeşil zeytin, Fındık ezmesi, Kaşar peyniri; Erik → Plum / Plums, Kayısı → Apricot / Apricots: benim verimde besin detay başlığı, tekil). Benim sözlüğüm açılışta yüklenir ve program-gunleri yalnız karşılığı olmayanı eklediği için **geçerli olan benimki**; program ekranında da aynı ad görünür.
| TR | program-gunleri | geçerli | Karar |
|---|---|---|---|
| Kuru Fasulye (beyaz · haşlanmış) | Dried Beans (white · boiled) | **White Beans (dried · boiled)** | benimki: "Borlotti Beans (dried · boiled)", "Black-Eyed Peas (dried · boiled)" ile aynı düzen |
| Yer Fıstığı | Peanuts | **Peanuts** | aynı; çekirdekteki alerjen `Yer fıstığı` → "Peanut" büyük/küçük harf duyarsız eşleşip ezmesin diye tam anahtar yazdım |
| Susam | Sesame Seeds | Sesame | çekirdeğin alerjen karşılığı (aynı anahtar); ezmedim. Besin adı olarak da doğru |
| Pilav | Rice pilaf | Pilaf | benim verimde yemek kategorisi (bulgur pilavı da içerir); "Pilaf" ikisine de uyar |
| Meyveli yoğurt | Yogurt with fruit | Fruit Yogurt | benim "Meyveli Yoğurt" (barkod ürünü) büyük/küçük harf duyarsız eşleşiyor; anlam aynı |
| Beyaz Peynir, Pirinç Pilavı, Siyah zeytin | büyük harf farkı | White cheese / Rice pilaf / Black Olives | yalnız harf büyüklüğü |
Program ajanının seçtiği karşılıkları benimsedim: White Cheese (reduced-fat), sütte semi-skimmed, Pumpkin, Zucchini, Borlotti Beans, Black-Eyed Peas, Lentil Patties, Charleston Pepper, Roasted Chickpeas (Leblebi), Yogurt Soup (Yayla), Bran Bread. Diyetisyenin haftalık menü kalemleri (`veri/diyetisyenler.js`, program-gunleri biçiminde) program-gunleri motorunun çıktısıyla birebir yazıldı (ör. "1 thick palm-sized slice", "5-7 halves", "2 matchbox-sized pieces"); "½ bardak" → "½ cup" (STIL: su bardağı → cup), "Yer Fıstığı 13-15 adet" → "Peanuts 13-15 pieces" düzeltildi.

## 5. Diğer kararlar
- **Kişi adları, mekan adları, il/ilçe/semt, marka** çevrilmedi (`ayni`). İstisna: ilçe adı "Merkez" → "Central", "Nevşehir Merkez" → "Nevşehir Central".
- **Diyetisyen tanıtım metinleri:** veride `cinsiyet: null`; EN'de he/she yazmamak için cümle yapısı zamirsiz kuruldu ("… works in Weight Management, offering online sessions in Ankara.").
- **Türk yemekleri** (yerleşik İngilizcesi yok, aynen): Menemen, Çılbır, Kısır, Mantı, İmambayıldı, Kazandibi, Keşkül, Aşure, Supangle, Revani, Şekerpare, Kumpir, Haydari, Acılı Ezme, Çökelek, Bazlama, Simit, Kavurma, Sucuk, Tarhana, Yufka, Pide, Baklava. Yerleşik karşılığı olanlar çevrildi: Sütlaç → Rice Pudding, Muhallebi → Milk Pudding, Lokum → Turkish Delight, Tahin Helvası → Tahini Halva, Yaprak Sarma → Stuffed Vine Leaves, Lavaş → Lavash; yarı açıklamalı adlar: Cheese Pide, Cheese Gözleme, Herb Kaygana, Tas Kebab with Vegetables, Pastırma ve Ayran adla kaldı.
- **Gemini:** veri-icerik kaynaklarında Android sesli asistan geçmiyor (yalnız "Google ile devam et", çekirdekte çevrili).
- Görünmeyen adaylar (`SCR-01…03`, şifre desenleri `\d`, ISO tarihleri, örnek şifre `Dengeli2026!`, `disarida.kaynak` iç notu) yoksay dosyasına yazamadığım için `ayni` ya da düz çeviriyle karşılandı; onboarding hesap formülleri (`kadin: 10*kg …`) çevrildi.

## 6. izinli.txt önerileri (lead karar verir; hepsi sözlükte `C.ayni` ile bildirildi, EN turu zaten düşüyor)
- Mekan ve yer: Dada Gourmet mekan adları (Matbah, Giritli, Tandır House …), 81 il ve ~200 ilçe/semt adı. İzinli listesine eklemek yerine `ayni` yeterli; liste kısa kalsın.
- Türkçe harfli Türk yemekleri: **Çılbır, Kısır, Mantı, İmambayıldı, Keşkül, Aşure, Şekerpare, Çökelek, Acılı Ezme, Maraş** (Maraş Ice Cream).
- Kaynak adı: **TürKomp** (program ajanı da önerdi), **USDA FoodData Central** (veri-yasal sahipli).
- Kişi: **Zeynep Kaya** zaten listede; `__ddEksik`'e düşmesin diye sözlükte de `ayni`.

## 7. Diğer gruplara notlar
1. **ekranlar-1/2/3:** yukarıdaki 18 şablon (§3). Hepsinde değişken parça benim sözlüğümde çevrili ya da `ayni`; yalnız kalıbın kendisi gerekiyor.
2. **Avatar harfi:** haftalık menüde görselsiz kalemin avatarı TR addan ("S" Siyah Zeytin, "Z" Zeytinyağı). EN'de "B"/"O" olmalı; tek karakter çevrilmiyor (D0 kuralı), ekran tarafı.
3. **`ekranlar/besin-ara.js:73`** `**1 {birim}:** {etiket "1 " öneksiz}, {} g` — öneksiz porsiyon etiketleri ("el ayası büyüklüğünde kalın bir dilim" → "thick palm-sized slice") sözlükte var; kalıbı ekran grubu yazar.
4. **Arama TR veride** (D0 bilinen sınır 1): besin, mekan, uzman araması EN ad yazınca bulmaz.
5. veri-program-gunleri: `AD` haritasındaki "Kuru Fasulye (beyaz · haşlanmış)" karşılığı benimkiyle değiştirilebilir (şu an benimki geçerli, ekranda fark yok).

## 8. Yöntem (yeniden üretmek için)
Çeviriler `kimlik<TAB>EN` tabloları olarak yazıldı, anahtarlar kapsam aracının aday listesinden programla kopyalandı (anahtar yeniden yazılmadı, kopyalama hatası yok); türetilen metinler veri dosyaları node'da yüklenip ekran fonksiyonlarının (`coz`, `parca`, `kisaAd`, `parantez`, barkod içindekiler, `vurgula`) aynısı çalıştırılarak çıkarıldı ve açılış sözlükleriyle ölçüldü. Betikler oturum karalama alanındaydı (`…/scratchpad/en-icerik/`: `hedef.py`, `kur.py`, `turet.cjs`, `vurgu-ek.py`, `atfet.py`); kalıcı değil. Sözlükte elle düzeltme serbest.
