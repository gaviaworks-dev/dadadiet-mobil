# EN çeviri grupları (D0, sabit)

Her ajan YALNIZ kendi sözlük dosyasına (ve `tasks/ceviri/yoksay-<grup>.txt`) yazar. Kaynak dosyalara dokunulmaz.
Ölçüm: `python3 tasks/ceviri/kapsam.py <grup>` → `tasks/ceviri/eksik-<grup>.txt`. Atamalar `tasks/ceviri/kapsam.py` başındaki sabitlerden gelir; bu dosya `--gruplar` ile üretilir.
Yükleme sırası (kanon/dd-dil.js `DD.ceviri.DOSYALAR`): _cekirdek, ekranlar-1, ekranlar-2, ekranlar-3, galeri, veri-icerik, veri-icerik-2, veri-yasal, veri-program; veri-program-gunleri yalnız `DD.yukleVeri('program-gunleri')` ile.
Ortak metnin sahibi (eksik listesinde yalnız sahibinde görünür): _cekirdek > veri-yasal > veri-program > veri-program-gunleri > veri-icerik > veri-icerik-2 > ekranlar-1 > ekranlar-2 > ekranlar-3 > galeri. Sahibi olmadığın ortak metni yazma; çekirdekteki gibi zaten çevrilmişse sayılmaz.
Aynı TR anahtar iki dosyada varsa sonra yüklenen kazanır; çakışma olmasın diye ortak kısa metinler (Kaydet, Vazgeç…) _cekirdek'te, ekran ajanı yalnız kendi ekranında geçen ve çekirdekte olmayanı yazar.

| Grup | Sözlük dosyası | Kapsam | Kaynak dosya | Aday (düz+kalıp) | TR karakter |
|---|---|---|---|---|---|
| **_cekirdek** | `dil/en/_cekirdek.js` | D0: kalıplar (sayı, tarih, saat, birim) + kanon ortak bileşen metinleri | 12 dosya | 589 | 9433 |
| **ekranlar-1** | `dil/en/ekranlar-1.js` | ekranlar/*.js alfabetik 1. dilim | 21 dosya | 1619 | 39127 |
| **ekranlar-2** | `dil/en/ekranlar-2.js` | ekranlar/*.js alfabetik 2. dilim | 26 dosya | 1547 | 43318 |
| **ekranlar-3** | `dil/en/ekranlar-3.js` | ekranlar/*.js alfabetik 3. dilim + kanon/dd-cihaz.js | 26 dosya | 1687 | 39846 |
| **veri-program** | `dil/en/veri-program.js` | veri/programlar.js, veri/ogun-sablonu.js (açılışta yüklenir) | 2 dosya | 614 | 113651 |
| **veri-program-gunleri** | `dil/en/veri-program-gunleri.js` | veri/program-gunleri.js (sözlüğü yalnız DD.yukleVeri('program-gunleri') ile, program detayında yüklenir) | 1 dosya | 1225 | 38143 |
| **veri-yasal** | `dil/en/veri-yasal.js` | veri/yasal.js | 1 dosya | 792 | 62403 |
| **veri-icerik** | `dil/en/veri-icerik.js` | diğer veri/*.js (besinler, disarida, diyetisyenler, ai, hesap, onboarding, denge, ritim, bildirimler, testler, cihazlar, saglik, kayitlar, kullanici, tabak) | 15 dosya | 2496 | 70212 |
| **veri-icerik-2** | `dil/en/veri-icerik-2.js` | veri/rehber.js, veri/kutuphane.js, veri/kac-kalori.js, veri/uye.js | 4 dosya | 878 | 63024 |
| **galeri** | `dil/en/galeri.js` | kanon/galeri.js + ekranlar/durumlar.js | 2 dosya | 775 | 13567 |

## _cekirdek
- `kanon/dd-ui.js` — 99 aday, 2338 kar.
- `kanon/dd-kalip.js` — 24 aday, 265 kar.
- `kanon/dd-kartlar.js` — 6 aday, 61 kar.
- `kanon/dd-gosterge.js` — 166 aday, 2214 kar.
- `kanon/dd-cizici.js` — 131 aday, 1939 kar.
- `kanon/dd-menu.js` — 83 aday, 1177 kar.
- `kanon/dd-metin.js` — 0 aday, 0 kar.
- `kanon/dd-takvim.js` — 48 aday, 362 kar.
- `kanon/dd-ogun.js` — 7 aday, 198 kar.
- `kanon/dd-ogun-motor.js` — 9 aday, 263 kar.
- `kanon/dd-tokens.js` — 15 aday, 607 kar.
- `index.html` — 1 aday, 9 kar.

## ekranlar-1
- `ekranlar/ai-kamera.js` — 93 aday, 2322 kar.
- `ekranlar/ai-menu.js` — 28 aday, 650 kar.
- `ekranlar/ai-ses.js` — 36 aday, 779 kar.
- `ekranlar/ai-tabak.js` — 57 aday, 1159 kar.
- `ekranlar/ai-tahlil.js` — 30 aday, 656 kar.
- `ekranlar/ara.js` — 82 aday, 1436 kar.
- `ekranlar/ayarlar.js` — 426 aday, 11766 kar.
- `ekranlar/bakim.js` — 7 aday, 251 kar.
- `ekranlar/bana-uygun.js` — 97 aday, 2913 kar.
- `ekranlar/barkod.js` — 49 aday, 869 kar.
- `ekranlar/besin-ara.js` — 38 aday, 651 kar.
- `ekranlar/besin.js` — 63 aday, 1462 kar.
- `ekranlar/besinler.js` — 39 aday, 713 kar.
- `ekranlar/beslenme-plani.js` — 92 aday, 1995 kar.
- `ekranlar/bildirim-izni.js` — 17 aday, 705 kar.
- `ekranlar/bildirim-onizleme.js` — 24 aday, 738 kar.
- `ekranlar/bildirimler.js` — 59 aday, 893 kar.
- `ekranlar/bugun.js` — 132 aday, 2232 kar.
- `ekranlar/cihazlar.js` — 83 aday, 2303 kar.
- `ekranlar/cozum-merkezi.js` — 117 aday, 3387 kar.
- `ekranlar/denge.js` — 50 aday, 1247 kar.

## ekranlar-2
- `ekranlar/destek-gruplari.js` — 80 aday, 2130 kar.
- `ekranlar/disarida.js` — 54 aday, 1456 kar.
- `ekranlar/etiket.js` — 42 aday, 732 kar.
- `ekranlar/fazlar.js` — 25 aday, 820 kar.
- `ekranlar/giris.js` — 95 aday, 2901 kar.
- `ekranlar/gorus-bildir.js` — 47 aday, 1219 kar.
- `ekranlar/guncelle.js` — 12 aday, 409 kar.
- `ekranlar/haftalik-menu.js` — 52 aday, 1268 kar.
- `ekranlar/hata.js` — 10 aday, 85 kar.
- `ekranlar/hesaplayicilar.js` — 304 aday, 10324 kar.
- `ekranlar/ipuclari.js` — 37 aday, 893 kar.
- `ekranlar/ipucu.js` — 57 aday, 2023 kar.
- `ekranlar/izinler.js` — 84 aday, 3067 kar.
- `ekranlar/kac-kalori.js` — 44 aday, 971 kar.
- `ekranlar/kacamak.js` — 16 aday, 445 kar.
- `ekranlar/karsilama.js` — 14 aday, 281 kar.
- `ekranlar/kaydedilenler.js` — 31 aday, 816 kar.
- `ekranlar/kayit.js` — 53 aday, 1049 kar.
- `ekranlar/kilit.js` — 42 aday, 1300 kar.
- `ekranlar/kiyasla.js` — 23 aday, 617 kar.
- `ekranlar/kurumsal.js` — 46 aday, 933 kar.
- `ekranlar/muadil.js` — 27 aday, 513 kar.
- `ekranlar/odemelerim.js` — 99 aday, 2305 kar.
- `ekranlar/ogun-saatleri.js` — 74 aday, 2180 kar.
- `ekranlar/ogun.js` — 65 aday, 1172 kar.
- `ekranlar/onboarding.js` — 114 aday, 3409 kar.

## ekranlar-3
- `ekranlar/oturum-doldu.js` — 10 aday, 377 kar.
- `ekranlar/paketlerim.js` — 68 aday, 1577 kar.
- `ekranlar/pro.js` — 36 aday, 1465 kar.
- `ekranlar/profil.js` — 139 aday, 2487 kar.
- `ekranlar/program-bul.js` — 64 aday, 1246 kar.
- `ekranlar/program-detay.js` — 97 aday, 1914 kar.
- `ekranlar/programlar.js` — 33 aday, 621 kar.
- `ekranlar/programlarim.js` — 51 aday, 1253 kar.
- `ekranlar/rehber.js` — 38 aday, 757 kar.
- `ekranlar/ritim.js` — 119 aday, 2339 kar.
- `ekranlar/rozetler.js` — 94 aday, 2541 kar.
- `ekranlar/saglik.js` — 133 aday, 2868 kar.
- `ekranlar/splash.js` — 0 aday, 0 kar.
- `ekranlar/tabak-kur.js` — 36 aday, 723 kar.
- `ekranlar/tabaklarim.js` — 18 aday, 307 kar.
- `ekranlar/telefon.js` — 96 aday, 3486 kar.
- `ekranlar/tercihler.js` — 71 aday, 1562 kar.
- `ekranlar/testler.js` — 24 aday, 560 kar.
- `ekranlar/uzman-bul.js` — 62 aday, 1205 kar.
- `ekranlar/uzman-profil.js` — 52 aday, 1135 kar.
- `ekranlar/uzman-sohbet.js` — 43 aday, 1314 kar.
- `ekranlar/uzman.js` — 103 aday, 1953 kar.
- `ekranlar/veri-izinleri.js` — 184 aday, 5476 kar.
- `ekranlar/yasal.js` — 23 aday, 561 kar.
- `ekranlar/yetki-yok.js` — 26 aday, 1024 kar.
- `kanon/dd-cihaz.js` — 67 aday, 1095 kar.

## veri-program
- `veri/programlar.js` — 608 aday, 113583 kar.
- `veri/ogun-sablonu.js` — 6 aday, 68 kar.

## veri-program-gunleri
- `veri/program-gunleri.js` — 1225 aday, 38143 kar.

## veri-yasal
- `veri/yasal.js` — 792 aday, 62403 kar.

## veri-icerik
- `veri/ai.js` — 180 aday, 4355 kar.
- `veri/besinler.js` — 686 aday, 27268 kar.
- `veri/bildirimler.js` — 47 aday, 2223 kar.
- `veri/cihazlar.js` — 63 aday, 1634 kar.
- `veri/denge.js` — 146 aday, 3582 kar.
- `veri/disarida.js` — 491 aday, 7577 kar.
- `veri/diyetisyenler.js` — 211 aday, 6620 kar.
- `veri/hesap.js` — 174 aday, 4193 kar.
- `veri/kayitlar.js` — 72 aday, 1439 kar.
- `veri/kullanici.js` — 64 aday, 926 kar.
- `veri/onboarding.js` — 119 aday, 3300 kar.
- `veri/ritim.js` — 67 aday, 2438 kar.
- `veri/saglik.js` — 69 aday, 1952 kar.
- `veri/tabak.js` — 51 aday, 609 kar.
- `veri/testler.js` — 56 aday, 2096 kar.

## veri-icerik-2
- `veri/rehber.js` — 195 aday, 21773 kar.
- `veri/kutuphane.js` — 218 aday, 17234 kar.
- `veri/kac-kalori.js` — 115 aday, 11467 kar.
- `veri/uye.js` — 350 aday, 12550 kar.

## galeri
- `kanon/galeri.js` — 674 aday, 11893 kar.
- `ekranlar/durumlar.js` — 101 aday, 1674 kar.
