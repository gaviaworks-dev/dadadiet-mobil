# İngilizce çeviri arşivi (en-ceviri-arsiv)

Beyar kararı (11 Kasım 2026): prototipte İngilizce çeviri yapılmaz; diller Flutter aşamasında dil dosyalarından gelir. Bu dal, prototip için yapılmış EN çevirilerini **Flutter'da kaynak** olarak saklar. `main`'e birleştirilmez.

- `dil/en/*.js` — TR tam metin → EN sözlükleri ve kalıplar (`DD.ceviri.ekle/kalip/baglam`). Gruplar: `ceviri-arsiv/gruplar.md`.
- `kanon/dd-dil.js` — prototipteki DOM çeviri katmanı (yalnız EN'de çalışır; sözlükleri yükler). Prototipte denemek için `index.html`'de `kanon/dd-ui.js` satırının altına `<script src="kanon/dd-dil.js"></script>` eklenir ve `?dil=en` açılır.
- `ceviri-arsiv/STIL.md` — üslup ve tek terim listesi (Flutter ARB anahtarları için de temel).
- `ceviri-arsiv/rapor-*.md` — grup raporları; `kalan-*.md` — son taramada kalan TR.
- `ceviri-arsiv/araclar/` — `kapsam.py`, `en-tur.cjs`, izinli/yoksay listeleri, yasal sözlük üreticisi.

Durum (arşive alınırken): veri-program, veri-program-gunleri, veri-yasal, veri-icerik, veri-icerik-2, _cekirdek, galeri, ekranlar-1 kapsamı %100. ekranlar-2 ve ekranlar-3 yarım (ajanlar durduruldu). Son tam turda 24 TR metin kalmıştı.
