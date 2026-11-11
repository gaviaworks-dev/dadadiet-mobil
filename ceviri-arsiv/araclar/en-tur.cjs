// EN taraması: ?dil=en ile bütün rotalar × üye/misafir × durum halleri gezilir; görünür metin + öznitelikler toplanır,
// Türkçe kalanlar işaretlenir, window.__ddEksik toplanır, sheet/dialog/toast tetikleyicileri açılır, yatay taşma ölçülür.
// Kullanım (depo kökünden):  node tasks/ceviri/en-tur.cjs <port> <genişlik[,genişlik…]> <çıktıDizini> [seçenekler]
//   node tasks/ceviri/en-tur.cjs 8763 390,430 /tmp/en --md tasks/ceviri/kalan-<tarih>.md    # TAM TUR: iki genişlik, üye + misafir, tek komut
// KURAL (Beyar, AJAN-KURALLARI.md): her tur kuyruktan: `bash tasks/araclar/sira.sh <etiket> node tasks/ceviri/en-tur.cjs …`; ajanlar --rota ile
//   yalnız ilgili ekranları gezer; TAM tur yalnız lead'in final kontrolünde. Sunucu tek: 8763.
//   --rota <parça>    yalnız adresinde <parça> geçen sayfalar          --tam      bulunan bütün detay sayfaları (varsayılan: kalıp başına 3)
//   --haller hepsi    her rotada 6 hal (varsayılan: normal + çevrimdışı + boş(e.bos) ve diğer haller birer örnekte)
//   --ss              her sayfanın ekran görüntüsü (<çıktı>/ss/)         --tetik <n>  sayfa başına açılacak en çok tetikleyici (varsayılan 10, 0 = kapalı)
//   --misafir yok     misafir turunu atla                                 --paralel <n> eşzamanlı sayfa (varsayılan 4)
//   --md <yol>        kalan TR'yi kaynak grubuna göre markdown olarak yaz  --sure <dk>  bekçi süresi (varsayılan genişlik başına 15 dk; aşılırsa çıkış 2)
//   --sina            yalnız Türkçe tespitinin örnek sınaması (tarayıcı açılmaz)
// Tetikleyiciler üyede ve misafirde açılır (hal sayfaları hariç). Tarayıcı diyalogları (alert/confirm) otomatik kapatılır. Eylem zaman aşımı 15 sn.
// index.html'de kanon/dd-dil.js yoksa sayfaya enjekte edilir.
// Çıktı (tek genişlik): <çıktı>/sonuc.json, <çıktı>/ozet.txt. Birden çok genişlikte <çıktı>/<genişlik>/… + <çıktı>/ozet.txt (birleşik).
// Özet: rota (gezilen/toplam, gezilmeyen desenler), sayfa, popup, TR kalan (tekil) ve kaynak grubuna göre dağılımı
// (kaynak: `python3 tasks/ceviri/kapsam.py --adaylar-json`; eşleşme sırası tam metin → koyu parça → kalıp → alt dizgi, sahiplik sırası kapsam.py SAHIP_SIRA).
const fs = require('fs'), path = require('path');
const KOK = path.resolve(__dirname, '..', '..');
const ARG = process.argv.slice(2);
const SINA = ARG.includes('--sina'), MODUL = require.main !== module;
const [port, gen0, out0, ...sec] = ARG;
if (!SINA && !MODUL && (!port || !gen0 || !out0)) { console.error('kullanım: node tasks/ceviri/en-tur.cjs <port> <genişlik[,genişlik]> <çıktıDizini> [--rota x] [--tam] [--haller hepsi] [--ss] [--tetik n] [--misafir yok] [--md yol] | --sina'); process.exit(1); }
const opt = k => { const i = sec.indexOf(k); return i < 0 ? null : (sec[i + 1] && !sec[i + 1].startsWith('--') ? sec[i + 1] : true); };
const ROTA = opt('--rota'), TAM = !!opt('--tam'), HEPSI = opt('--haller') === 'hepsi', SS = !!opt('--ss'), TETIK = opt('--tetik') != null ? +opt('--tetik') : 10, MISAFIR = opt('--misafir') !== 'yok';
const HALLER = ['yukleniyor', 'bos', 'hata', 'cevrimdisi', 'giris', 'kilitli'];
const BASE = `http://localhost:${port}/`;
// ---------- Türkçe tespiti
const izinli = fs.readFileSync(path.join(__dirname, 'izinli.txt'), 'utf8').split('\n').map(l => l.replace(/#.*/, '').trim()).filter(Boolean);
let izinliTam = new Set(izinli.map(s => s.toLocaleLowerCase('tr')));
const reKur = L => (L.length ? new RegExp(`(^|[^\\p{L}])(${L.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|')})(?=$|[^\\p{L}])`, 'giu') : null);
// sözlüklerdeki DD.ceviri.ayni listesi tur başında sayfadan alınıp izinli listesine katılır
const ayniKat = L => { const T = [...new Set([...izinli, ...L])]; izinliTam = new Set(T.map(s => s.toLocaleLowerCase('tr'))); izinliRe = reKur(T); };
let izinliRe = izinli.length ? new RegExp(`(^|[^\\p{L}])(${izinli.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|')})(?=$|[^\\p{L}])`, 'giu') : null;
const TRK = /[çğıöşüÇĞİÖŞÜ]/;
// Türkçeye özgü sık sözcükler (İngilizcede sözcük olarak geçmeyenler; Türkçe harfli olanlar zaten TRK ile yakalanır).
const TRSOZ = new Set(('ve ile bir bu da de ki mi mu ya ne daha gibi kadar sonra her hem veya ama yok var evet hayir lutfen sana seni sen ben bana bize biz '
  + 'olarak icin gun hafta yil saat dakika kilo boy hedef hedefin kayit kayitlar tamam kapat devam ekle sil ara yeni eski tarif sebze meyve yemek kahvalti aksam '
  + 'ogle ogun su tabak porsiyon kalori yag lif besin besinler programlar diyetisyen diyetisyenin uzman uzmanim profilin ayarlar bildirim bildirimler mesaj yazi '
  + 'rehber rehberi bul bulunamadi yukleniyor giris yap uye ol olun et edin al alin goster gor seç sec tum tumu hepsi ilk son sonraki onceki bugun dun yarin '
  + 'oruc pencere denge skor puan rozet rozetler talep destek grup gruplar odeme odemeler paket paketler ucretsiz deneme hakki hak sinir ozel genel bilgi notu '
  + 'icerik kaynak kaynaklar tercih tercihler izin izinler veri veriler hesap hesabim sifre eposta telefon adres sehir ilce ulke dogum cinsiyet kadin erkek').split(/\s+/));
// Sözcük sınırı ve kesme işareti farkındalığı (İngilizce metindeki yanlış alarmı önler, Türkçeyi kaçırmaz):
//  - Sözcük = harf dizisi + iç kesme işareti ("You’ve", "Pro’ya", "Diet’i" tek sözcük). Türkçe tespiti parçaya değil sözcüğe bakar.
//  - İngilizce kısaltma/iyelik eki (’ve ’ll ’re ’s ’t ’d ’m) Türkçe sayılmaz; "You’ve" → "ve" yanlış alarmı biter.
//  - Kesme işaretinden sonra başka ek (Pro’ya, Ayarlar’da, Diet’i, X’e) Türkçe özel ad ekidir → Türkçe.
//  - ZAYIF: İngilizcede de sözcük olan TRSOZ öğeleri (her, son, boy, ben, bin, gun, ...): metinde açık İngilizce işlev sözcüğü
//    (the, your, and, to …) yoksa Türkçe sayılır. Soru eki mi/mu yalnız küçük harfle Türkçedir ("Mi smart scale" marka adıdır).
const ZAYIF = new Set('her son boy al et ben sen bin hem su ara bul var kilo ilk yap ama biz dun sec gun'.split(' '));
const SORU = new Set(['mi', 'mu']);
const ENG = new Set(('the and you your yours to of is are for with this that these those be been can will not from have has was were our my what when how which '
  + 'its or by in if into about after before there their they them we us would could should does here more than any all only').split(' '));
const EN_KESME = new Set(["o’clock", "o'clock", "ma’am", "ma'am", "y’all", "y'all"]);
const EN_EK = /^(?:ve|ll|re|s|t|d|m)$/;
const SOZCUK = /\p{L}+(?:['’]\p{L}+)*/gu;
const turkce = s => {
  if (!s || s.length < 2) return false;
  if (izinliTam.has(s.toLocaleLowerCase('tr'))) return false;
  // rota, adres, e-posta ve @kullanıcı metin değildir (motor da çevirmez)
  const t = (izinliRe ? s.replace(izinliRe, '$1') : s).replace(/(?:#\/|https?:\/\/|www\.)\S*|[\w.+-]+@[\w-]+\.[\w.]+|@[\w.]+/gu, ' ');
  if (TRK.test(t)) return true;
  const W = t.match(SOZCUK) || [];
  let zayif = false, ing = false;
  for (const w0 of W) {
    if (EN_KESME.has(w0.toLowerCase())) { ing = true; continue; }
    const [kok, ...ekler] = w0.split(/['’]/);
    const k = kok.toLowerCase(), kt = kok.toLocaleLowerCase('tr');
    if (ekler.length) {
      if (ekler.length === 1 && EN_EK.test(ekler[0].toLowerCase())) { ing = true; if (TRSOZ.has(k) && !ZAYIF.has(k) && !SORU.has(k)) return true; continue; }
      return true;   // Türkçe özel ad eki (’ya ’da ’i ’e …)
    }
    if (ENG.has(k)) { ing = true; continue; }
    if (k.length < 2) continue;
    if (SORU.has(k)) { if (kok === k) return true; continue; }   // soru eki küçük harfle: Türkçe
    if (ZAYIF.has(k) || ZAYIF.has(kt)) { zayif = true; continue; }
    if (TRSOZ.has(k) || TRSOZ.has(kt)) return true;
  }
  return zayif && !ing;
};

// ---------- sayfa içi toplayıcı
const TOPLA = () => {
  const OZ = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description', 'aria-valuetext', 'aria-roledescription', 'data-yer'];
  const atla = 'script,style,noscript,[data-cevirme],textarea';
  const gor = el => { if (!el || !el.isConnected) return false; if (el.closest('[hidden],[inert]')) return false; const r = el.getClientRects(); if (!r.length) return false; const st = getComputedStyle(el); return st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity !== 0; };
  const norm = s => String(s).replace(/[­⁠​]/g, '').replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
  const L = new Map();
  const ekle = (m, tur, el) => { m = norm(m); if (!m || !/\p{L}/u.test(m)) return; const k = tur + '\u0001' + m; if (!L.has(k)) L.set(k, {m, tur, g: gor(el)}); else if (gor(el)) L.get(k).g = true; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, p = n.parentElement; if (!p || p.closest(atla)) continue; ekle(n.nodeValue, 'metin', p); }
  document.querySelectorAll(OZ.map(a => `[${a}]`).join(',') + ',input[type=button],input[type=submit]').forEach(el => { if (el.closest('script,style,[data-cevirme]')) return; for (const a of OZ) if (el.hasAttribute(a)) ekle(el.getAttribute(a), a, el); if (el.matches('input[type=button],input[type=submit]')) ekle(el.value, 'value', el); });
  ekle(document.title, 'title', document.body);
  const ayni = [...L.values()].filter(x => window.DD?.ceviri?.ayniMi?.(x.m)).map(x => x.m);
  // yatay taşma (Gastro kalıbı kaydırıcıları hariç)
  const ek = [...document.querySelectorAll('.dd-ekran:not(.is-gizli)')].pop() || document.body;
  const tasma = [...ek.querySelectorAll('*'), ...document.querySelectorAll('#dd-katman *')].filter(e => { const x = e.getBoundingClientRect(); return x.width > 0 && x.right > innerWidth + 2 && !e.closest('[class*=serit],[class*=seg],[class*=kaydir],[class*=hero],[class*=slider],[class*=strip],[class*=shortcuts],.dd-sira,[class*=cip],[class*=rail],.dd-chip-rail,.dd-mesaj-oneri,[class*=track],[class*=gunler],.dd-tk-'); }).map(e => `${e.tagName.toLowerCase()}.${String(e.className).split(' ').slice(0, 2).join('.')}: ${norm(e.textContent).slice(0, 40)}`).slice(0, 8);
  const sw = Math.max(document.documentElement.scrollWidth, (ek.querySelector('[data-scroll]') || document.documentElement).scrollWidth) - innerWidth;
  // tek satırlık metinde kesilme (… ile değil, taşan) — düğme ve etiket
  const kesik = [...ek.querySelectorAll('button,.dd-btn,.dd-cip,.dd-t-label,.dd-nav a')].filter(e => gor(e) && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible').map(e => norm(e.textContent).slice(0, 40)).slice(0, 8);
  const linkler = [...document.querySelectorAll('[data-git],[data-yerine],a[href^="#/"]')].map(e => e.getAttribute('data-git') || e.getAttribute('data-yerine') || e.getAttribute('href')).filter(h => h && h.startsWith('#/'));
  return {metinler: [...L.values()], ayni, eksik: [...(window.__ddEksik || [])], tasma, sw, kesik, linkler: [...new Set(linkler)], ekran: ek.dataset?.ekran || '', hash: location.hash, dil: window.DD?.dil?.(), lang: document.documentElement.lang};
};


// ---------- Türkçe tespiti sınaması (--sina): bilinen TR örnekleri yakalanmalı, bilinen EN örnekleri yakalanmamalı.
const SINA_TR = ['ve diğerleri', 'Kaydedilsin mi?', 'Sebze: 20 / 30', 'Sürüm 1.0 · Son güncelleme 28 Ekim 2026', 'Önceki metin', 'Pro’ya geç', 'Ayarlar’da aç',
  'Dada Diet’i bul', '19.30’da', 'Her gün', 'Son aramalar', 'Ara', 'Bul', 'Bu ne?', 'Hedef', 'kayit yok', 'Ne Yedim?', 'SIL', 'Kahvalti', 'Program bulunamadi',
  'Barbunya, Hindi Göğsü, Ispanak +4', 'Domates porsiyon', '6 bölüm', 'Kilo ver', 'Her hafta yeni tarif', 'olarak kaydet', 'Bilgi notu', 'Su ekle', 'son 7 gun',
  'Tabak mi?', 'ben de', 'Paket sec', 'iyi mi', 'Ne kadar su?', 'Var', 'Son', 'Yok', 'Ara ogun', 'Bugun'];
const SINA_EN = ['You’ve been logging for 3 days.', 'You’ve had 1,250 ml of water.', 'Connect your Mi smart scale directly.', 'Mi smart scale', 'Xiaomi / Mi Fit',
  'We’ll remind you', 'It’s 19:30', 'Don’t allow', 'Dada Diet’s team', 'Her goal is set', 'Son of a dietitian', 'at 7 o’clock', 'Kilo and grams', 'Ben & Jerry’s is not in the list',
  'Save', 'Today', 'Fasting', 'Big boy portions for you', 'Show all', 'Settings', 'It is here', 'Sec. 4 of the guide'];
// Not: tek başına ZAYIF sözcük ("Var", "Son", "Gun") bilerek Türkçe sayılır (yanlış negatif olmasın).
const sina = () => {
  const yanlisNeg = SINA_TR.filter(s => !turkce(s)), yanlisPoz = SINA_EN.filter(s => turkce(s));
  console.log(`Türkçe tespiti sınaması: TR ${SINA_TR.length - yanlisNeg.length}/${SINA_TR.length} yakalandı · EN ${SINA_EN.length - yanlisPoz.length}/${SINA_EN.length} temiz`);
  if (yanlisNeg.length) console.log('  kaçırılan TR:', yanlisNeg);
  if (yanlisPoz.length) console.log('  yanlış alarm EN:', yanlisPoz);
  return !yanlisNeg.length && !yanlisPoz.length;
};
if (MODUL) module.exports = {turkce, sina, SINA_TR, SINA_EN, ayniKat};
if (SINA) process.exit(sina() ? 0 : 1);

// ---------- kaynak grubu: kapsam.py adayları (sahip grup + dosya:satır)
const kaynakIndeks = () => {
  const {execFileSync} = require('child_process');
  let A = [];
  try { A = JSON.parse(execFileSync('python3', [path.join(__dirname, 'kapsam.py'), '--adaylar-json', '-'], {cwd: KOK, maxBuffer: 1 << 28, encoding: 'utf8'})); } catch (h) { console.error('kapsam.py --adaylar-json çalışmadı:', h.message.slice(0, 200)); }
  const n = s => String(s).replace(/\s+/g, ' ').trim();
  const tam = new Map(), parca = new Map(), kalip = [], uzun = [];
  const kac = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const a of A) {   // A sahiplik sırasına göre dizili: ilk yazılan kazanır
    const m = n(a.metin), r = {grup: a.grup, yer: `${a.dosya}:${a.satir}`};
    if (!a.kalip) {
      if (!tam.has(m)) tam.set(m, r);
      const d = n(m.replace(/\*\*/g, '')); if (!tam.has(d)) tam.set(d, r);
      if (m.includes('**')) for (const p of m.split('**').map(n)) if (/\p{L}{2}/u.test(p) && !parca.has(p)) parca.set(p, r);
      if (m.length >= 12) uzun.push([m.replace(/\*\*/g, ''), r]);
    } else {
      const d = n(m.replace(/\*\*/g, ''));
      // sabit harf sayısı: çok genel şablon ("{} kcal{}") her şeye uymasın; eşleşenlerden en çok sabit harflisi seçilir
      const harf = x => (x.replace(/\{\}/g, '').match(/\p{L}/gu) || []).length;
      for (const p of new Set([d, ...m.split('**').map(n)])) if (harf(p) >= 6) kalip.push([new RegExp('^' + p.split('{}').map(kac).join('(.+?)') + '$', 'u'), r, harf(p)]);
    }
  }
  const bul = s0 => {
    const s = n(s0), d = n(s.replace(/\*\*/g, ''));
    const x = tam.get(s) || tam.get(d) || parca.get(s);
    if (x) return {...x, nasil: 'tam'};
    let en = null;
    for (const [re, r, h] of kalip) if ((!en || h > en[1]) && re.test(d)) en = [r, h];
    if (en) return {...en[0], nasil: 'kalıp'};
    if (d.length >= 6) for (const [u, r] of uzun) if (u.includes(d)) return {...r, nasil: 'parça'};
    for (const [u, r] of uzun) if (u.length >= 15 && d.includes(u)) return {...r, nasil: 'içerir'};
    return {grup: 'bilinmeyen', yer: '', nasil: ''};
  };
  return {bul, aday: A.length};
};

// ---------- tek genişlik turu
const tur = async (tarayici, gen, out) => {
  fs.mkdirSync(out, {recursive: true}); if (SS) fs.mkdirSync(path.join(out, 'ss'), {recursive: true});
  let enjekte = false, sayac = 0;
  // İşçi: kendi bağlamı (ayrı localStorage), kendi sayfası. --paralel n (varsayılan 4).
  const isciKur = async () => {
    const ctx = await tarayici.newContext({viewport: {width: +gen, height: +gen > 400 ? 932 : 844}, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'en-US'});
    ctx.setDefaultTimeout(15000);
    // dd-dil.js index.html'de yoksa enjekte
    // Sunucu anlık yanıt vermezse (bağlantı sıfırlandı) tur çökmez: bir kez yeniden denenir, olmazsa istek olduğu gibi geçer.
    await ctx.route(new RegExp(`localhost:${port}/(index\\.html)?(\\?[^#]*)?$`), async r => {
      try {
        const res = await r.fetch().catch(() => r.fetch()); let t = await res.text();
        if (!t.includes('dd-dil.js')) { enjekte = true; t = t.replace('<script src="kanon/dd-ui.js"></script>', '<script src="kanon/dd-ui.js"></script>\n<script src="kanon/dd-dil.js"></script>'); }
        await r.fulfill({response: res, body: t, headers: {...res.headers(), 'content-type': 'text/html; charset=utf-8'}});
      } catch { await r.continue().catch(() => {}); }
    });
    const p = await ctx.newPage();
    p.setDefaultTimeout(15000);
    const w = {p, E: []};
    p.on('pageerror', e => w.E.push('PAGE ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) w.E.push('CON ' + m.text().slice(0, 140)); });
    p.on('dialog', d => d.dismiss().catch(() => {}));
    w.ac = async (hash, kip) => {
      if (!p.url().startsWith(BASE)) await p.goto(BASE + 'index.html?dil=en#/splash');
      // Her sayfa temiz durumla açılır (önceki sayfadaki tetik tıklamaları durumu değiştirmesin): bütün durum silinir, üyede oturum yazılır, dil EN. ?_=n tam yükleme sağlar.
      await p.evaluate(k => { localStorage.clear(); if (k === 'uye') localStorage.setItem('dd-oturum', JSON.stringify({yol: 'giris'})); localStorage.setItem('dada-dil', 'en'); }, kip);
      await p.goto(`${BASE}index.html?dil=en&_=${++sayac}${hash}`);
      await p.waitForFunction(() => window.DD && DD.ceviri && document.querySelector('.dd-ekran'), null, {timeout: 8000}).catch(() => {});
      await p.waitForTimeout(hash.includes('splash') ? 1400 : 900);
    };
    return w;
  };
  const PARALEL = Math.max(1, +(opt('--paralel') || 4));
  const isciler = [];
  for (let k = 0; k < PARALEL; k++) isciler.push(await isciKur());
  const {p, ac} = isciler[0];

  // ---------- rota listesi: #/durumlar (durumlar.js ornek() örnek parametreleri) + akışlar + ekrana özgü haller + _liste.js
  await ac('#/durumlar', 'uye');
  const kaynak = await p.evaluate(() => {
    const git = sec => [...document.querySelectorAll(sec)].map(e => e.getAttribute('data-git') || e.getAttribute('href')).filter(h => h && h.startsWith('#/'));
    return {liste: git('[data-yuva="durumlar-liste"] [data-git], [data-yuva="durumlar-liste"] a[href^="#/"]'), hepsi: git('[data-git], a[href^="#/"]'), rotalar: Object.entries(window.DD_ROTALAR || {}),
      onb: (window.DDV?.onboarding?.adimlar || []).map(a => a.id), bos: Object.fromEntries(Object.values(window.DD_ROTALAR || {}).map(ad => [ad, !!DD.ekranTanim(ad)?.bos])),
      haller: Object.fromEntries(Object.values(window.DD_ROTALAR || {}).map(ad => [ad, DD.ekranTanim(ad)?.haller !== false]))};
  });
  // katalog ekranının bağlantıları da rota kaynağıdır (ekran kataloğu bütün ekranları listeler)
  await ac('#/katalog', 'uye');
  kaynak.hepsi.push(...await p.evaluate(() => [...document.querySelectorAll('[data-git], a[href^="#/"]')].map(e => e.getAttribute('data-git') || e.getAttribute('href')).filter(h => h && h.startsWith('#/') && !h.startsWith('#/katalog'))));
  ayniKat(await p.evaluate(() => window.DD?.ceviri?.ayniListe?.() || []));
  const halsiz = h => h.replace(/([?&])hal=[^&]*&?/, '$1').replace(/[?&]$/, '');
  const sayfalar = new Map(); // anahtar → {hash, kip, hal}
  const ekle = (hash, kip, hal = '') => { hash = halsiz(hash); const h = hal ? `${hash}${hash.includes('?') ? '&' : '?'}hal=${hal}` : hash; const k = `${kip} ${h}`; if (!sayfalar.has(k) && (!ROTA || h.includes(ROTA))) sayfalar.set(k, {hash: h, kip, hal}); };
  const desenler = kaynak.rotalar.map(([d, ad]) => ({d, ad, re: new RegExp('^' + d.replace(/:[^/]+/g, '[^/?]+') + '(\\?.*)?$')}));
  const adBul = h => (desenler.find(x => !x.d.includes(':') && h.split('?')[0] === x.d) || desenler.find(x => x.re.test(h)))?.ad;
  const temel = [...kaynak.liste, ...kaynak.hepsi.filter(h => !h.startsWith('#/durumlar'))];
  for (const h of temel) ekle(h, 'uye', /[?&]hal=/.test(h) && !HALLER.some(x => h.includes('hal=' + x)) ? h.match(/hal=([^&]+)/)[1] : '');
  ekle('#/durumlar', 'uye'); ekle('#/katalog', 'uye'); ekle('#/hata', 'uye');
  for (const id of kaynak.onb) ekle(`#/onboarding/${id}`, 'uye');
  for (const b of ['profil', 'gizlilik', 'bildirim', 'guvenlik', 'dil', 'bagli', 'veri', 'dondur', 'sil', 'uygulama']) ekle(`#/ayarlar/${b}`, 'uye');
  // hal varyantları
  const halOrnek = {};
  for (const [, {hash}] of [...sayfalar]) {
    const ad = adBul(hash); if (!ad || !kaynak.haller[ad] || /hal=/.test(hash)) continue;
    if (HEPSI) { HALLER.forEach(h => (h !== 'bos' || kaynak.bos[ad]) && ekle(hash, 'uye', h)); continue; }
    ekle(hash, 'uye', 'cevrimdisi');
    if (kaynak.bos[ad]) ekle(hash, 'uye', 'bos');
    for (const h of ['yukleniyor', 'hata', 'giris', 'kilitli']) if (!halOrnek[h]) { halOrnek[h] = 1; ekle(hash, 'uye', h); }
  }
  if (MISAFIR) for (const {hash, hal} of [...sayfalar.values()]) if (!hal) ekle(hash, 'misafir');

  // ---------- tur
  const sonuc = [], trTum = new Map(), eksikTum = new Map(), gezilen = new Set(), desenSay = {};
  let popupSay = 0, tetikSinir = 0;
  const isle = async (s, i, top, w) => {
    const {p, ac} = w;
    w.E = [];
    try { await ac(s.hash, s.kip); } catch (h) { w.E.push('AÇILMADI ' + h.message.slice(0, 100)); }
    const t = await p.evaluate(TOPLA).catch(() => ({metinler: [], ayni: [], eksik: [], tasma: [], sw: 0, kesik: [], linkler: [], ekran: '', hash: '', dil: ''}));
    const tr = t.metinler.filter(x => !t.ayni.includes(x.m) && turkce(x.m));
    const kayit = {url: s.hash, kip: s.kip, hal: s.hal, ekran: t.ekran, son: t.hash, dil: t.dil, tr: tr.map(x => ({m: x.m, tur: x.tur, gorunur: x.g})), eksik: t.eksik.filter(turkce), tasma: t.tasma, sw: t.sw, kesik: t.kesik, hata: [], popup: []};
    for (const l of t.linkler) { const ad = adBul(l); if (!ad) continue; const d = desenler.find(x => x.re.test(l))?.d; if (d && d.includes(':')) { desenSay[d] = desenSay[d] || new Set(); desenSay[d].add(halsiz(l)); } }
    // tetikleyiciler: sheet / dialog / toast / menü (üye ve misafir; hal sayfaları hariç)
    if (TETIK && !s.hal) {
      const isaretle = () => p.evaluate(n => {
        const sec = '[data-eylem]:not([data-eylem*="sil"]):not([data-eylem*="cikis"]):not([data-eylem*="sifirla"]):not([data-eylem*="dondur"]), [aria-haspopup], [data-menu], .dd-more, [data-uzun]';
        const L = [...document.querySelectorAll(`.dd-ekran:not(.is-gizli) :is(${sec})`)].filter(e => e.getClientRects().length && !e.closest('[inert]'));
        const tek = new Map(); L.forEach((e, i) => { const k = (e.dataset.eylem || e.getAttribute('aria-haspopup') || e.className) + '|' + (e.dataset.id || ''); if (!tek.has(k)) tek.set(k, i); });
        L.forEach(e => e.removeAttribute('data-en-tetik'));
        return {top: tek.size, L: [...tek.values()].slice(0, n).map(i => { L[i].setAttribute('data-en-tetik', String(i)); return {i, ad: (L[i].dataset.eylem || L[i].getAttribute('aria-label') || L[i].textContent || '').trim().slice(0, 40)}; })};
      }, TETIK).catch(() => ({top: 0, L: []}));
      const {top: tetikTop, L: adaylar} = await isaretle();
      kayit.tetik = {bulunan: tetikTop, acilan: adaylar.length};
      if (tetikTop > adaylar.length) tetikSinir++;
      for (const a of adaylar) {
        try {
          if (!(await p.$(`[data-en-tetik="${a.i}"]`))) { await ac(s.hash, s.kip); await isaretle(); }
          const once = await p.evaluate(() => location.hash);
          await p.click(`[data-en-tetik="${a.i}"]`, {timeout: 1500, force: true});
          await p.waitForTimeout(450);
          const k = await p.evaluate(() => { const kat = document.querySelectorAll('#dd-katman > *, .dd-menu-kap, .dd-toast, [role=dialog], [role=alertdialog]'); return kat.length; });
          if (k) {
            popupSay++;
            const t2 = await p.evaluate(TOPLA);
            const yeni = t2.metinler.filter(x => !t2.ayni.includes(x.m) && turkce(x.m) && !tr.some(y => y.m === x.m));
            kayit.popup.push({tetik: a.ad, tr: yeni.map(x => x.m), tasma: t2.tasma});
            yeni.forEach(x => tr.push(x));
            t2.eksik.filter(turkce).forEach(e => { if (!kayit.eksik.includes(e)) kayit.eksik.push(e); });
          }
          await p.keyboard.press('Escape').catch(() => {});
          await p.evaluate(() => { document.querySelectorAll('[data-sheet-kapat],[data-menu-kapat]').forEach(b => b.click()); }).catch(() => {});
          await p.waitForTimeout(250);
          if (await p.evaluate(() => location.hash) !== once) { await ac(s.hash, s.kip); await isaretle(); }
        } catch { /* tıklanamadı */ }
      }
      kayit.tr = tr.map(x => ({m: x.m, tur: x.tur, gorunur: x.g}));
    }
    kayit.hata = w.E.slice(0, 4);
    if (SS) await p.screenshot({path: path.join(out, 'ss', `${String(i).padStart(3, '0')}-${s.kip}-${s.hash.replace(/[#\/?=&:]+/g, '_').replace(/^_|_$/g, '')}.png`)}).catch(() => {});
    for (const x of kayit.tr) { if (!trTum.has(x.m)) trTum.set(x.m, new Set()); trTum.get(x.m).add(`${s.kip} ${s.hash}`); }
    for (const x of kayit.eksik) { if (!eksikTum.has(x)) eksikTum.set(x, new Set()); eksikTum.get(x).add(`${s.kip} ${s.hash}`); }
    sonuc.push(kayit);
    gezilen.add(halsiz(s.hash));
    const sorun = kayit.tr.length || kayit.tasma.length || kayit.sw > 1 || kayit.hata.length;
    if (sorun) console.log(`${gen} ${String(i).padStart(3)}/${top} ${s.kip} ${s.hash}  TR ${kayit.tr.length}${kayit.tasma.length || kayit.sw > 1 ? `  TAŞMA ${kayit.sw}px` : ''}${kayit.hata.length ? '  HATA ' + kayit.hata[0] : ''}`);
  };
  let i = 0;
  const kuyruk = async (L, top) => { let j = 0; await Promise.all(isciler.map(async w => { while (j < L.length) { const s = L[j++]; await isle(s, ++i, top, w); } })); };
  const L = [...sayfalar.values()];
  await kuyruk(L, L.length);
  // keşif: detay kalıpları için bulunan ek sayfalar (varsayılan kalıp başına 3, --tam: hepsi); misafirde de birer örnek
  const ekler = [];
  for (const [d, set] of Object.entries(desenSay)) {
    const yeni = [...set].filter(h => !gezilen.has(h) && (!ROTA || h.includes(ROTA)));
    const zaten = [...gezilen].filter(h => desenler.find(x => x.d === d).re.test(h)).length;
    ekler.push(...yeni.slice(0, TAM ? yeni.length : Math.max(0, 3 - zaten)).map(h => ({hash: h, kip: 'uye', hal: ''})));
  }
  await kuyruk(ekler, L.length + ekler.length);
  for (const w of isciler) await w.p.context().close().catch(() => {});

  // ---------- çıktı
  sonuc.sort((a, b) => (a.url + ' ' + a.kip).localeCompare(b.url + ' ' + b.kip));
  const desenOf = u => desenler.find(x => x.re.test(halsiz(u)))?.d;
  const rotalar = new Set(sonuc.map(s => adBul(s.url.split('?hal=')[0]) && desenOf(s.url)).filter(Boolean));
  const gezilmeyen = desenler.map(x => x.d).filter(d => !rotalar.has(d));
  const ozet = {tarih: new Date().toISOString(), genislik: +gen, enjekte, sayfa: sonuc.length, sayfaUye: sonuc.filter(s => s.kip === 'uye').length, sayfaMisafir: sonuc.filter(s => s.kip === 'misafir').length,
    halSayfa: sonuc.filter(s => s.hal).length, popup: popupSay, tetikSinir, rota: rotalar.size, rotaToplam: kaynak.rotalar.length, gezilmeyen: ROTA ? [] : gezilmeyen,
    trKalan: trTum.size, trGorunur: [...new Set(sonuc.flatMap(s => s.tr.filter(x => x.gorunur).map(x => x.m)))].length, eksik: eksikTum.size,
    tasmaSayfa: sonuc.filter(s => s.tasma.length || s.sw > 1).length, hataSayfa: sonuc.filter(s => s.hata.length).length,
    dilEnDegil: sonuc.filter(s => s.dil !== 'en').map(s => s.url)};
  fs.writeFileSync(path.join(out, 'sonuc.json'), JSON.stringify({ozet, sayfalar: sonuc, trTum: Object.fromEntries([...trTum].map(([k, v]) => [k, [...v]])), eksikTum: Object.fromEntries([...eksikTum].map(([k, v]) => [k, [...v]]))}, null, 1));
  const satir = [`EN turu ${ozet.tarih} · ${gen}px · dd-dil.js ${enjekte ? 'enjekte edildi' : 'index.html’de'}`,
    `rota ${ozet.rota}/${ozet.rotaToplam} · sayfa ${ozet.sayfa} (üye ${ozet.sayfaUye} + misafir ${ozet.sayfaMisafir}; ${ozet.halSayfa} hal sayfası; ${ozet.popup} popup açıldı; tetik sınırına takılan ${ozet.tetikSinir} sayfa) · TR kalan (tekil) ${ozet.trKalan} (görünür ${ozet.trGorunur}) · __ddEksik (TR) ${ozet.eksik} · taşma ${ozet.tasmaSayfa} sayfa · hata ${ozet.hataSayfa} sayfa`,
    ozet.gezilmeyen.length ? `gezilmeyen rota deseni: ${ozet.gezilmeyen.join(', ')}` : (ROTA ? `(--rota ${ROTA})` : 'gezilmeyen rota deseni: yok'), ''];
  const rotaBazli = new Map();
  for (const s of sonuc) { const d = desenOf(s.url) || s.url; if (!rotaBazli.has(d)) rotaBazli.set(d, new Set()); s.tr.forEach(x => rotaBazli.get(d).add(x.m)); }
  satir.push('## Rota bazında TR kalan (tekil metin)');
  for (const [d, set] of [...rotaBazli].sort((a, b) => b[1].size - a[1].size)) if (set.size) satir.push(`${String(set.size).padStart(4)}  ${d}  ·  ${[...set].slice(0, 6).join(' | ').slice(0, 220)}`);
  satir.push('', '## Taşma', ...sonuc.filter(s => s.tasma.length || s.sw > 1).map(s => `${s.kip} ${s.url}  ${s.sw}px  ${s.tasma.join(' ; ')}`));
  satir.push('', '## Kesik düğme/etiket', ...sonuc.filter(s => s.kesik.length).map(s => `${s.kip} ${s.url}  ${s.kesik.join(' ; ')}`));
  satir.push('', '## Hata', ...sonuc.filter(s => s.hata.length).map(s => `${s.kip} ${s.url}  ${s.hata.join(' | ')}`));
  fs.writeFileSync(path.join(out, 'ozet.txt'), satir.join('\n'));
  return {ozet, sonuc, trTum, eksikTum};
};

// ---------- ana akış: genişlikler sırayla, birleşik özet + kaynak grubu dağılımı
if (!MODUL) process.on('unhandledRejection', h => console.error('yakalanmamış:', String(h?.message || h).slice(0, 200)));
if (!MODUL) (async () => {
  const GEN = String(gen0).split(',').map(x => +x).filter(Boolean);
  const SURE = (+opt('--sure') || 15 * GEN.length) * 60000;
  setTimeout(() => { console.error(`bekçi: ${SURE / 60000} dk aşıldı, çıkılıyor`); process.exit(2); }, SURE).unref();
  const pw = require('/Users/gaviaworks/Developer/Revenge Projects/DadaMentor/DadaDiet/node_modules/playwright');
  const out = path.resolve(out0);
  const tarayici = await pw.chromium.launch();
  const R = [];
  for (const g of GEN) R.push([g, await tur(tarayici, g, GEN.length > 1 ? path.join(out, String(g)) : out)]);
  await tarayici.close();
  // birleşik TR kalan: metin → {sayfalar, genişlikler}
  const T = new Map();
  for (const [g, r] of R) for (const [m, set] of r.trTum) { if (!T.has(m)) T.set(m, {sayfa: new Set(), gen: new Set()}); set.forEach(x => T.get(m).sayfa.add(x)); T.get(m).gen.add(g); }
  for (const [g, r] of R) for (const [m, set] of r.eksikTum) if (!T.has(m)) T.set(m, {sayfa: new Set([...set].map(x => x + ' (__ddEksik)')), gen: new Set([g]), yalnizEksik: true});
  const {bul, aday} = kaynakIndeks();
  const G = new Map();
  for (const [m, v] of T) { const k = bul(m); v.kaynak = k; if (!G.has(k.grup)) G.set(k.grup, []); G.get(k.grup).push([m, v]); }
  const SIRA = ['_cekirdek', 'veri-yasal', 'veri-program', 'veri-program-gunleri', 'veri-icerik', 'veri-icerik-2', 'ekranlar-1', 'ekranlar-2', 'ekranlar-3', 'galeri', 'bilinmeyen'];
  const grupSay = SIRA.filter(g => G.has(g)).map(g => `${g} ${G.get(g).length}`).join(' · ') || '—';
  const ust = [`EN tam tur ${new Date().toISOString()} · genişlik ${GEN.join(', ')} · üye + misafir${MISAFIR ? '' : ' (misafir kapalı)'}${ROTA ? ` · --rota ${ROTA}` : ''}`];
  for (const [g, r] of R) { const o = r.ozet; ust.push(`${g}px: rota ${o.rota}/${o.rotaToplam} · sayfa ${o.sayfa} (üye ${o.sayfaUye} + misafir ${o.sayfaMisafir}; ${o.halSayfa} hal; ${o.popup} popup; tetik sınırı ${o.tetikSinir} sayfa) · TR kalan ${o.trKalan} (görünür ${o.trGorunur}) · __ddEksik ${o.eksik} · taşma ${o.tasmaSayfa} · hata ${o.hataSayfa}${o.gezilmeyen.length ? ` · gezilmeyen: ${o.gezilmeyen.join(', ')}` : ''}`); }
  ust.push(`TR kalan (birleşik, tekil; __ddEksik dahil) ${T.size} · kaynak grubuna göre: ${grupSay} · (${aday} kaynak adayıyla eşleştirildi)`);
  const md = ['# EN turu: kalan Türkçe metin (kaynak grubuna göre)', '', ...ust.map(x => `- ${x}`), '',
    'Kaynak eşleşmesi tahminidir: `tam` = kaynak dizgisiyle aynı, `kalıp` = şablon dizgisine uyuyor, `parça` = daha uzun bir kaynak dizgisinin parçası, `içerir` = kaynak dizgisini içeren bileşik metin. Yer = sahip grubun ilk kaynak satırı.', ''];
  for (const g of SIRA.filter(g => G.has(g))) {
    md.push(`## ${g} (${G.get(g).length})`, '', '| Metin | Kaynak | Eşleşme | Genişlik | Örnek sayfa |', '|---|---|---|---|---|');
    for (const [m, v] of G.get(g).sort((a, b) => a[0].localeCompare(b[0], 'tr'))) md.push(`| ${m.replace(/\|/g, '\\|').slice(0, 160)} | ${v.kaynak.yer} | ${v.kaynak.nasil} | ${[...v.gen].join(',')} | ${[...v.sayfa].slice(0, 2).join('; ').replace(/\|/g, '\\|')}${v.sayfa.size > 2 ? ` (+${v.sayfa.size - 2})` : ''} |`);
    md.push('');
  }
  fs.mkdirSync(out, {recursive: true});
  if (GEN.length > 1) fs.writeFileSync(path.join(out, 'ozet.txt'), ust.join('\n') + '\n');
  fs.writeFileSync(path.join(out, 'kalan.md'), md.join('\n'));
  fs.writeFileSync(path.join(out, 'kalan.json'), JSON.stringify(Object.fromEntries([...T].map(([m, v]) => [m, {kaynak: v.kaynak, gen: [...v.gen], sayfa: [...v.sayfa]}])), null, 1));
  if (opt('--md') && opt('--md') !== true) fs.writeFileSync(path.resolve(opt('--md')), md.join('\n'));
  console.log(ust.join('\n'));
  console.log(`ayrıntı: ${path.join(out, 'kalan.md')} · ${GEN.length > 1 ? GEN.map(g => path.join(out, String(g), 'ozet.txt')).join(' · ') : path.join(out, 'ozet.txt')}`);
  process.exit(0);
})().catch(h => { console.error(h); process.exit(3); });
