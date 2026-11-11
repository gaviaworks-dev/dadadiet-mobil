# veri-icerik-2 raporu: EN çeviri (11 Kasım 2026)

Kapsam: `veri/rehber.js`, `veri/kutuphane.js`, `veri/kac-kalori.js`, `veri/uye.js` → `dil/en/veri-icerik-2.js`. Yazılan tek repo dosyası `dil/en/veri-icerik-2.js` (artı bu rapor ve `docs/screenshots/ceviri/veri-icerik-2/`). Kaynak dosyalara, başka sözlüklere, `izinli.txt`'e ve `yoksay-*`'e yazılmadı. git çalıştırılmadı.

## Sayılar
| | Önce | Sonra |
|---|---|---|
| `kapsam.py veri-icerik-2` düz aday | 812 | 812 |
| eksik | 765 (59.810 kar.) | **0** |
| kapsam | %5,8 | **%100,0** |
| devir (başka grubun) | 48 | 48 |

Sözlük içeriği (147 KB):
- 679 kaynak metni çevirisi (765 eksikten; kalan 86'sı aşağıdaki `ayni` listesinde).
- 54 ekran biçimi anahtarı: ekranların veriyi böldüğü yerler için 27 parça (aşağıda 3 ve 4) ve 27 hesaplayıcı kaynak satırı birleşimi (aşağıda 5).
- 9 türetilmiş kaynak satırı biçimi (rehber/ipucu `kaynakMetin`: `**TÜBER 2022 — … Rehberi**, Bölüm x, s. y. Açıklama`).
- 1 işlev kalıbı (“vurgu”), açıklaması aşağıda.
- 86 `C.ayni`: kişi adları (Selin A., Zeynep Kaya …), talep ve ödeme numaraları (DD-2026-…), Visa, Mastercard, Troy, Pro Max, fatura adresi, kaynakla aynı İngilizce künyeler (USDA SR Legacy fdc_id …, WHO/EFSA başlıkları, Mifflin-St Jeor …, µg RAE) ve 7 görünmeyen kimlik (`besin|badem`, `ipucu|…`, `uzman|…`; yoksay dosyası bana açık olmadığı için ayni'de).

## Ekran dönüşümleri (sözlükte karşılananlar)
1. **Vurgu (ilkCumle/ozetVurgu/VURGU):** rehber, kaç kalori, ipucu ve besin ekranları düz paragrafın ilk yan cümlesini, ilk cümlesini ya da belirli bir öbeğini **kalın** yapar; DOM anahtarı kaynak metinle aynı olmaz. Dosyadaki `vurgula` kalıbı, kalınsız metni bu sözlükte bulur ve EN metinde aynı ayraca kadar olan kısmı kalın yapar: TR kalın `;`/`:` önünde bitiyorsa EN'de ilk `;`/`:`, cümle sonundaysa ilk cümle, virgülde bitiyorsa ilk virgül (kısaysa), yoksa ilk n sözcük (n ≈ TR sözcük sayısı × 1,4). Ortadaki öbeğin karşılığı EN'de bulunamazsa EN metin kalınsız döner (TR kalmaz, koşu yeniden kurulur). Yalnız bu sözlüğün metnine uygulanır; tek `**` içeren metinde devreye girmez.
2. **Kaynak satırı:** `TÜBER 2022 — Türkiye Beslenme Rehberi **Bölüm 8.3, s. 182** …` ekranda `**TÜBER 2022 — …Rehberi**, Bölüm 8.3, s. 182. …` biçimine giriyor; bu biçim her kaynak satırı için türetildi.
3. **Bağlantıyla bölünen paragraf** (`#/rehber/protein-kaynaklari-hayvansal-bitkisel`, “Üçüncü hata…”): iki `[metin](#/…)` bağlantısı paragrafı beş metin düğümüne böler; EN parçalar sırayla okununca tam cümle olacak biçimde yazıldı (“…For foods' protein values, see [the protein tab of the nutrition facts table]; for calculating your daily needs, see [the protein guide] and keep track.”).
4. **ipucu.js DIZI** (`#/ipucu/gunde-ne-kadar-su-icmek-gerekir`): dört paragraf baş cümle + madde kutusuna bölünüyor; 22 parça anahtarı yazıldı (Böbreklerden 1.500 → Through the kidneys 1,500, 2-3 yaşta 1,3 → Ages 2–3: 1.3 …).
5. **Hesaplayıcı kaynakları** (`hesaplayicilar.js`: `**Kaynak:** a; b` ve `… . Sonuç **tahminidir**, …`): `; ` ile birleşen kaynak listeleri motorda bölünmediği için 9 hesaplayıcının birleşimi tam anahtar olarak yazıldı. Ekran parçaları ekranlar sözlüğündeki karşılıkla aynı (“Source:”, “The result is **an estimate**, not medical advice.”).

## EN turu (390 px, `node tasks/ceviri/en-tur.cjs 8763 390 <dizin> --rota <r> --tam --tetik 6`)
| rota parçası | sayfa | TR kalan (bütün gruplar) | veri-icerik-2'den |
|---|---|---|---|
| rehber | 23 | 11 | 0 |
| kac-kalori | 27 | 2 | 0 |
| ipucu / ipuclari | 11 / 8 | 0 / 1 | 0 |
| hesaplayici | 19 | 2 | 0 |
| rozetler | 8 | 28 | 0 |
| pro | 45 | 142 | 0 (*) |
| paketlerim | 7 | 17 | 0 |
| profil | 13 | 43 | 0 |
| destek-grup, cozum-merkezi, odemelerim, sss, gorus-bildir, beslenme-plani | 7'şer | 2, 0, 0, 0, 1, 3 | 0 |

Taşma 0 sayfa (430 px'te rehber de 0). Kalan TR'nin hepsi ekran metni (ekranlar-1/2/3 sözlükleri henüz dolmadı: “Tamamını dadadiet.com’da oku”, “Bu rehberde”, “Rozet koleksiyonun”, Pro sayfa metinleri …).
(*) Tek bileşik: `Dada Diet Ücretsiz · kademeni ve diyetisyen paketini yönet` (#/pro). “Dada Diet Ücretsiz” → “Dada Diet Free” çevriliyor; kalan parça `ekranlar/pro.js` metni (ekranlar-3), o gelince düzelir.

Ek doğrulama: kendi süpürme betiğim kaynaklarımın **bütün** detay sayfalarını EN + üye olarak açtı (123 rota: 31 rehber, 27 kaç kalori, 29 ipucu, 10 hesaplayıcı, 5 destek grubu, 5 talep + 16 liste/üye ekranı). Kaynaklarımdan gelen eksik anahtar kalmadı; süpürmenin “benim” diye işaretlediği 11 metin, ekran dosyalarında tam metin olarak geçen ekran metni (“Ücretsiz kademe”, “Süresi dolmaz” …). Ayrıca `en-tur` Türkçe sözcük süzgeci İngilizce “’ve” kısaltmasını “ve” saydığı için EN metinlerde “you’ve/we’ve” yazılmadı (“you have”).

`node --check dil/en/veri-icerik-2.js` temiz.

## Terim kararları (STIL.md'ye ek, lead onayına)
- Türkiye Beslenme Rehberi → **Turkey Dietary Guidelines** (yayının resmi İngilizce adı, veri-program ile aynı); kaynak satırlarında da `TÜBER 2022 — Turkey Dietary Guidelines`. Yalın “rehber” (o yayın) → “the guidelines”. Bölüm/Tablo/Ek/Şekil/s. → Section/Table/Annex/Figure/p.; erişim → accessed.
- TÜBER, TürKomp, USDA FoodData Central, WHO, EFSA, NHLBI, kişi adları: aynen. TürKomp — Ulusal Gıda Kompozisyon Veri Tabanı → TürKomp — National Food Composition Database. Türkiye Beslenme ve Sağlık Araştırması → Turkey Nutrition and Health Survey. T.C. Sağlık Bakanlığı → Republic of Türkiye Ministry of Health (başka sözlükte yoktu).
- “kalori” → calories; sayı + kcal → kcal. BKİ → BMI, BMH → BMR.
- Besin adları `veri-icerik.js` ile aynı (Chia Seeds, Flaxseed, Purslane, Arugula, Melon, Green Chili Pepper, Charleston Pepper, Bell Pepper, Grapefruit (Rio Red), Pistachios, Cashews, Walnuts, Hazelnuts, white cheese, kashar cheese …). Kaymak, kısır, yufka, bazlama aynen.
- Rozet kademeleri: Fidan Sapling, Filiz Sprout, Kararlı Determined, Usta Master, Öncü Pioneer (Başlangıç/Dengeli/Rehber çekirdek ve diğer gruplarda). Rozetler: İlk Adım First Step, Takipçi I–IV Tracker I–IV, Süreklilik Consistency, “gününü kapat” close your day, Yedi Günlük Seri Seven-Day Streak, Program Ustası Program Master, Hedef Avcısı Goal Hunter, Keşif Discovery, Özel Special …; meydan okumalar 21 Days Sugar-Free, 14-Day Water Adventure.
- Pro dili (karar 1): `Pro planları henüz satışa açılmadı; bugün Pro için ödeme alınmıyor.` → “Pro plans aren't on sale yet; no payment is taken for Pro today.” · Örnek fiyat → Sample price · `Fiyatlar örnektir; …` → “Prices are samples; the amount for Pro and Pro Max hasn't been set yet.” · SSS: “No payment is taken for Pro plans today; Dada Diet Pro **doesn't ask for card details**. …”
- “Zeynep Hanım” → “Ms. Zeynep”.

## Lead'e notlar
1. `ekranlar/rehber.js` künye satırı: “6 bölüm” EN'de “6 section” görünüyor (tekil/çoğul; çekirdek ya da ekranlar-3 kalıbı).
2. #/pro bileşiği yukarıda (*): ekranlar-3 “kademeni ve diyetisyen paketini yönet” metnini yazınca kapanır.
3. Vurgu kalıbı EN kalın parçayı sezgisel seçer; ekran görüntülerinde okunur ve anlamlı (ör. “**The first mistake** is relying on a single plant source.”), ama ipucu ekranındaki öbek vurgularında (VURGU) EN karşılık bulunamazsa paragraf kalınsız kalır.

## Kanıt
`docs/screenshots/ceviri/veri-icerik-2/` (390 px, EN, üye): `rehber_dengeli-tabak`, `rehber_protein-kaynaklari-hayvansal-bitkisel` (+ `-1..3` kaydırılmış), `kac-kalori`, `kac-kalori_bir-avuc-badem-kac-kalori` (+ `-1..3`), `ipucu_buzdolabinda-hangi-raf-neye-ait` (+ `-1..3`), `rozetler`, `pro`, `sss`, `hesaplayici_bazal-metabolizma`, `destek-grubu_aralikli-oruc`.
Yeniden üretim: çeviri JSON'ları ve derleyici `…/scratchpad/en-icerik2/` (`derle.py` → sözlük, `supur.cjs` süpürme, `atfet.py` TR kalanını kaynağa göre ayırma).
