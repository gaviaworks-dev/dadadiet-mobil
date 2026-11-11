# Rapor: veri-yasal EN çevirisi (11 Kasım 2026)

## Özet
- Yazılan tek dosya: `dil/en/veri-yasal.js` (+ bu rapor, `docs/screenshots/ceviri/veri-yasal/*.png`). Kaynak `veri/yasal.js`'e yazılmadı.
- Kapsam (`python3 tasks/ceviri/kapsam.py veri-yasal`): **önce** eksik 732 / 762 (61.703 eksik karakter, %3,9) → **sonra eksik 0 / 762 (%100)**.
- Çevrilen metin: 688 sözlük girdisi (paragraf/madde parçası, başlık, özet, form metni) + 109 bölüm/alt bölüm/adım başlığı (numara kalıbıyla) + 3 kalıp + 11 `ayni` (özel ad). 106 aday çekirdekte zaten vardı, yeniden yazılmadı.
- Çevrilen metinler: Kullanım Koşulları 1.1, Tıbbi Sorumluluk Reddi, **Sağlık Verisi Politikası 1.4** (bugünkü güncel hali: Ayarlar › Hesabımı sil / Verilerim maddeleri dahil), Gizlilik Politikası 1.1, KVKK Aydınlatma Metni 1.1, Çerez Politikası, Diyetisyen Doğrulama ve Kabul Politikası, Yasal Metinler dizini; kurumsal: Künye, Hakkımızda, İletişim (form), SSS, Bilimsel Kaynaklar, Editoryal Kurul, Nasıl Çalışır?, Sağlık Bilgilendirmesi, Uzmanla Çalışma Rehberi, Diyetisyen Ol (form, süreç, SSS, gönderildi hali). Kısaltma/özet yok; madde numaraları, sıra ve yapı birebir.
- Koordinatör uyarısı (KVKK, Gizlilik, Kullanım Koşulları 1.1; Sağlık Verisi Politikası 1.4): bu dört metin en son, düzeltme bittikten sonra çevrildi. `tasks/entegrasyon/rapor-E5.md` "İkinci doğrulama turu" listesindeki bütün bölümler kontrol edildi (Kullanım Koşulları §5 maddeler 2-4 + "Rıza vermemek…" paragrafı, hesap kapatma paragrafı; Gizlilik §2, §4, §7, §8, §9; KVKK §4.2, §5; Sağlık Verisi §8 "Kopya ve silme", §9; önceki turların §2, §3, §4.4, §5, §7, §8, §11 değişiklikleri). Kaynak bitiş bildiriminden sonra değişmedi (md5 `45bfae43…`). Sözlük kaynaktan üretildiği için eski TR anahtarlı ölü girdi yok: "Bulunmamaktadır / Bugünkü durum / Veri ve İzinlerim / Sağlık Profilim" kaynakta 0, karşılıkları (does not exist, Current situation, My Data and Permissions, My Health Profile) sözlükte 0. Bildirimden sonra kapsam (eksik 0) ve `#/yasal --tam` EN turu (18 sayfa, veri-yasal kaynaklı TR 0, taşma 0, hata 0) yeniden koşuldu. Kaynak yeniden değişirse aşağıdaki "Bakım" adımı yeterli.

## Yöntem (neden düz liste değil)
Ekran (`ekranlar/yasal.js` + `kurumsal.js`) metni şöyle çiziyor ve DOM çeviri katmanı anahtarı buna göre görüyor:
1. Satır içi `<a>`, `<em>`, `<code>` metni böler (her parça ayrı anahtar; `<strong>` ise `**…**` ile aynı anahtarda). EN cümlesi bağlantılar aynı sırada kalacak şekilde kuruldu ("… set out in the" + **Medical Disclaimer** + ".").
2. `[yer tutucu]` içeren cümle / yan cümle ekranda düşer: bu paragraflar için hem ham (kapsam.py) hem süzülmüş (ekranda görünen) anahtar var. EN'de yer tutucu aynı cümle/yan cümlede tutuldu, böylece aynı kısım düşer.
3. Akordiyon özeti (bölümün ilk paragrafı, düz metin) ayrı anahtar.
4. Bölüm numarası görünen sıradan yeniden verilir (Künye'de "3. Sorumlular" gizlendiği için sonrakiler kayar): başlıklar numarasız `B` tablosunda, kalıp numarayı korur ("4.5 …", adım "1. …" dahil).

Bunun için EN, `veri/yasal.js` ile aynı yapıda bir ayna olarak yazıldı ve sözlük bir üreteçle (ekran süzgecinin aynısı) çıkarıldı; üreteç parça sayısı, koyu sayısı, çakışan karşılık ve harfsiz parçanın değişmemesini denetliyor (son çalıştırma: 0 hata).

## EN turu (390 px, `node tasks/ceviri/en-tur.cjs 8763 390 <dizin> --rota "#/<rota>" --tam --tetik 6`)
Rotalar: `#/yasal` (dizin + 7 metin, hal örnekleri), `#/hakkimizda`, `#/iletisim`, `#/kunye`, `#/sss`, `#/bilimsel-kaynaklar`, `#/editoryal-kurul`, `#/diyetisyen-ol`, `#/nasil-calisir`, `#/saglik-bilgilendirmesi`, `#/uzmanla-calisma`; üye + misafir, 88 sayfa, taşma 0, hata 0.
- **veri/yasal.js kaynaklı TR kalan: 0** (aşağıdaki 2 textarea yer tutucusu hariç; sözlükte var, motor uygulamıyor).
- Toplam TR kalan 41 tekil metin; hepsi başka grubun ekran metni (`ekranlar-3` henüz boş): `Sürüm 1.0 · 28 Ekim 2026`, `Sürüm … · Son güncelleme …`, `N başlık`, `Önceki metin`, `Sonraki metin`, `Metin ara`, `Metin henüz yayımlanmadı…`, `Yasal ve iletişim`, `Başvuru ve talepler için`, `Sorunu birkaç kelimeyle yaz`, `Pro ve ödeme: 3 soru.` (kalıp, parça benim), `X (isteğe bağlı)`, `KVKK Aydınlatma Metni’ni oku`; `?hal=kilitli` örneğinde Pro kilidi metinleri (Gelişmiş programlar, Fiyatlar örnektir… vb.). Sahiplik kuralı gereği yazılmadı.
- Ekran görüntüleri (390, EN, tam sayfa): `docs/screenshots/ceviri/veri-yasal/` — yasal, kvkk (içindekiler açık), kvkk-bolum4, saglik-verisi-bolum3, gizlilik-bolum7, kullanim-kosullari-bolum5, cerez-bolum2, kunye, hakkimizda, diyetisyen-ol-tamam. Kesilme yok; "1. Identity of the Data Controller" gibi uzun başlıklar iki satıra makul kırılıyor.
- `node --check dil/en/veri-yasal.js` temiz.

## Terim kararları
| TR | EN |
|---|---|
| KVKK (gövde metninde ilk geçiş) | the Turkish Personal Data Protection Law (KVKK); KVKK metninde: "the Turkish Personal Data Protection Law No. 6698 ("KVKK")"; sonra KVKK |
| KVKK Aydınlatma Metni (başlık/bağlantı) | KVKK Privacy Notice (STIL terimi; başlıkta açılım yapılmadı) |
| veri sorumlusu / ilgili kişi / aydınlatma metni | data controller / data subject / privacy notice |
| açık rıza / özel nitelikli kişisel veri | explicit consent / special category personal data |
| Kanun / Kurul / Tebliğ | the Law / the Personal Data Protection Board (sonra the Board) / the Communiqué on the Procedures and Principles of Application to the Data Controller |
| m.10, m.5/2-ç, m.5/1 | Article 10, Art. 5(2)(ç), Art. 5(1) (bent harfi resmi numaralandırma olduğu için "ç" kaldı; `ayni` ile bildirildi) |
| 5651 sayılı Kanun | Law No. 5651 on the Regulation of Publications on the Internet and Combating Crimes Committed by Means of Such Publications |
| yer sağlayıcı / içerik sağlayıcı | hosting provider / content provider; Künye / Yer Sağlayıcı Bilgisi → Imprint / Hosting Provider Information |
| Unvan / MERSİS no / Vergi dairesi / KEP adresi | Trade name / MERSİS no. / Tax office / tax no. / KEP (registered email) address |
| Şirket unvanı, adres, e-posta | **çevrilmedi** (Dada İst Ajans Hizmetleri Ticaret Limited Şirketi; Yavuz Sultan Selim Mah. No:52/B, Fatih/İstanbul 34083; dadamentorcom@gmail.com) |
| Tıbbi Sorumluluk Reddi / Platformun Rolü ve Aracılık Bildirimi | Medical Disclaimer / Platform Role and Intermediation Notice |
| Hesaplayıcı Sınırlılıkları Bildirimi / Hassas Gruplar ve Kontrendikasyon Bildirimi | Calculator Limitations Notice / Sensitive Groups and Contraindications Notice |
| Açık Rıza Metni (Özel Nitelikli Veri) / Yaş Sınırı ve Küçüklerin Korunması | Explicit Consent Text (Special Category Data) / Age Limit and Protection of Minors |
| Editoryal ve Tıbbi Denetim Politikası / Diyetisyen Doğrulama ve Kabul Politikası | Editorial and Medical Review Policy / Dietitian Verification and Admission Policy |
| Veri izinlerim / Sağlık dosyam / Hesabımı sil / Verilerim / Verilerimi indir | My data permissions / My health file / Delete my account / My Data / Download my data |
| Erişim kaydı / İzin hareketleri / "elle" / "cihazdan" | Access log / Permission history / "manual" (çekirdekle aynı) / "from device" |
| künye (kaynak kaydı, Hakkımızda) | source details |
| Konu, Cinsiyet, Sağlık Bilgilendirmesi, Uzmanla Çalışma Rehberi, Sıradaki Adım | çekirdekteki karşılıkla aynı: Topic, Sex, Health Disclaimer, Working with an Expert, Next Steps |
| Hesaplayıcı / Beslenme programı (genel) | Calculator / Nutrition program; Hakkımızda künye satırında (`.dd-kunye`, sayı yanında) bağlamla çoğul |

## Öneriler / açık kalemler (lead)
1. **"İçindekiler" → "Ingredients" (çekirdek):** yasal ve kurumsal metinlerdeki içindekiler akordiyonunda yanlış ("Contents" olmalı). Çekirdeğin sahibi lead; öneri: `C.baglam('[data-ad="toc"]', {'İçindekiler': 'Contents'})` ya da akordiyonun gerçek seçicisiyle. Ekran görüntüsü: `kvkk.png`.
2. **Textarea yer tutucusu çevrilmiyor (motor):** `kanon/dd-dil.js` `ATLA` `textarea`'yı tamamen dışlıyor; `oznitelikler` de `closest(ATLA)` ile eliyor, bu yüzden Diyetisyen Ol "Kısa biyografi" ve "Hizmet ve ücret notu" `placeholder`'ları TR kalıyor (karşılıkları sözlükte var). Öneri: `ozIsle`'de `placeholder`/`aria-label` için textarea'ya izin ver (metin düğümü yine çevrilmez).
3. **`<code>_ga_&lt;kimlik&gt;</code>` (Çerez Politikası §2.3, §7):** `<code>` çevrilmediği için EN'de "_ga_<kimlik>" görünür. Sözlüğe `_ga_<id>` yazıldı ama uygulanmaz. Öneri (kaynak sahibi): çerez adını dilden bağımsız yazmak (`_ga_<ID>`), ya da `<code>` içinde yalnız bu kalıbı çevirmeye izin vermek.
4. **TR metnin bağlayıcılığı:** EN metinlere "Türkçe metin esastır" cümlesi **eklenmedi** (hüküm eklemek olur). Gerekiyorsa hukuk onayıyla TR kaynağa ve dizin açıklamasına bir hüküm olarak eklenip ikisi birlikte çevrilmeli.
5. **Belirsizlik notu:** KVKK eski "bugünkü durum" paragrafındaki "girişten ayrı" ifadesi düzeltilen metinde kalktı; bugünkü metinde yorum gerektiren cümle kalmadı. "Acil sağlık durumunda Platform kullanılmaz." → "is not to be used" (TR'deki kural bildiren edilgen; güçlendirme/yumuşatma yok).
6. **Bakım:** sözlük, EN ayna + üreteçle üretildi: `/private/tmp/claude-501/-Users-gaviaworks-Developer-Revenge-Projects-DadaMentor-dadadiet-mobil/7f7e0c9c-6207-4e87-abda-b51be249c3ba/scratchpad/yasal/` (`en1.js`…`en5.js` ayna, `uret.cjs` üreteç; `node uret.cjs` → `dil/en/veri-yasal.js` + `hatalar.txt`). Oturum geçicidir; kalıcı olsun isteniyorsa lead `tasks/ceviri/veri-yasal/` altına taşıyabilir. TR değişince: değişen bloğu aynada güncelle → `node uret.cjs` → `hatalar.txt` boş → `kapsam.py veri-yasal` 0.
