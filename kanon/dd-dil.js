/* Arayüz dili (DD.dil, DD.dilSec, DD.ceviri). Kaynak metin Türkçedir; ekran dosyaları yeniden yazılmaz.
   EN'de çizimden sonra DOM katmanında sözlükle çevrilir: metin düğümleri, koyu parçalı metin (<b>/<strong> → **…**) ve
   öznitelikler (placeholder, aria-label, title, alt, aria-description, aria-valuetext, data-yer, düğme value'su).
   İlk çizimden önce dil/en/*.js sözlükleri sırayla yüklenir (DD.baslat bekletilir); sonra MutationObserver her değişimi çevirir.
   TR'de hiçbir şey yapmaz, sözlük yüklenmez. Rapor ve kullanım: tasks/ceviri/rapor-D0.md, stil: tasks/ceviri/STIL.md.

   Dil kaynağı sırası: URL ?dil=en|tr (adres satırında ya da hash sorgusunda; kalıcı yazılır ve adresten silinir)
   → DD.durum 'hesap-ayar'.dil.dil (Ayarlar > Dil) → localStorage 'dada-dil' (çıkışta silinmeyen yedek) → 'tr'.

   Sözlük API (dil/en/<grup>.js içinde):
     DD.ceviri.ekle({'TR tam metin': 'EN', ...})          anahtar boşlukları normalleştirilir; koyu parça **…** ile yazılır
     DD.ceviri.kalip([['TR {} metin', 'EN {} text'], [/^regex (\d+)$/, 'EN $1' | (m, Y) => '...'], ...])
         '{}' yer tutucu (sırayla) ya da '{1}' '{2}' (yeniden sıralama). Yakalanan parça önce sözlükte aranır,
         yoksa sayısı EN biçimine çevrilir (1.250 → 1,250; 2,5 → 2.5; 19.30 → 19:30). Kalıp tam metne uymalıdır.
     DD.ceviri.ayni(['Dada Diet', 'Zeynep', ...])       çevrilmeyen özel adlar (çevrilmiş sayılır, eksik listesine girmez)
     DD.ceviri.baglam('[data-ad="tabagim-ogun"]', {'Ara': 'Snack'})   aynı TR metnin bağlama göre farklı karşılığı (öğe closest(seçici) ise önce bu)
   Çalışma anı: DD.ceviri.cevir(s) → EN | null, DD.ceviri.t(s) → EN ya da s, DD.ceviri.eksik (Set, window.__ddEksik). */
(() => {
  const W = typeof window !== 'undefined' ? window : globalThis;
  const DD = W.DD = W.DD || {};
  if (DD.ceviri) return;
  const belge = typeof document !== 'undefined' ? document : null;
  const DILLER = ['tr', 'en'];
  const YEDEK = 'dada-dil';
  // Yükleme sırası sabittir; aynı anahtar iki dosyada varsa sonraki kazanır. GEC: veri yüklenince gelen sözlük.
  const DOSYALAR = ['_cekirdek', 'ekranlar-1', 'ekranlar-2', 'ekranlar-3', 'galeri', 'veri-icerik', 'veri-icerik-2', 'veri-yasal', 'veri-program'];
  const GEC = {'program-gunleri': 'veri-program-gunleri'};
  const betik = belge && belge.currentScript;

  // ---------- Dil seçimi ----------
  const sorguDil = () => {
    try {
      const h = new URLSearchParams(location.hash.split('?')[1] || '').get('dil');
      const s = new URLSearchParams(location.search).get('dil');
      const v = h || s;
      return DILLER.includes(v) ? v : null;
    } catch { return null; }
  };
  const kayitli = () => {
    try {
      const v = JSON.parse(localStorage.getItem('dd-hesap-ayar') || 'null')?.dil?.dil;
      if (DILLER.includes(v)) return v;
      const y = localStorage.getItem(YEDEK);
      return DILLER.includes(y) ? y : null;
    } catch { return null; }
  };
  const kaydet = v => {
    try {
      const h = JSON.parse(localStorage.getItem('dd-hesap-ayar') || 'null') || {};
      h.dil = {...(h.dil || {}), dil: v};
      localStorage.setItem('dd-hesap-ayar', JSON.stringify(h));
      localStorage.setItem(YEDEK, v);
    } catch { /* özel pencere */ }
  };
  // ?dil= adresten silinir: yeniden yüklemede seçim kayıttan gelir, router hash'i temiz görür.
  const adresTemizle = () => {
    try {
      const u = new URL(location.href);
      u.searchParams.delete('dil');
      const [yol, q = ''] = u.hash.split('?');
      const hq = new URLSearchParams(q); hq.delete('dil');
      u.hash = yol + (hq.toString() ? '?' + hq : '');
      if (u.href !== location.href) history.replaceState(history.state, '', u.href);
    } catch { /* yok */ }
  };
  const AKTIF = (() => {
    if (!belge) return 'tr';
    const u = sorguDil();
    if (u) { kaydet(u); adresTemizle(); return u; }
    return kayitli() || 'tr';
  })();
  DD.dil = () => AKTIF;
  // Ayarlar > Dil seçimi: DD.dilSec('en'). Kaydeder; dil değiştiyse uygulama yeniden yüklenir (çeviri katmanı açılışta kurulur).
  DD.dilSec = (v, o = {}) => {
    if (!DILLER.includes(v)) return false;
    kaydet(v); adresTemizle();
    if (v !== AKTIF && o.yenile !== false && belge) location.reload();
    return v !== AKTIF;
  };

  // ---------- Motor ----------
  const HARF = /\p{L}/u;
  const norm = s => String(s ?? '').replace(/[­⁠​﻿]/g, '').replace(/[   ]/g, ' ').replace(/\s+/g, ' ').trim();
  const kucult = s => s.toLocaleLowerCase('tr');
  const sozluk = new Map(), kucuk = new Map(), ayniSet = new Set();
  const kaliplar = [], cekirdek = [], baglamlar = [];
  let onbellek = new Map();
  const eksik = new Set();

  const SAYI_RE = '([~≈+±−-]?\\s?\\d+(?:[.,]\\d+)*(?:\\s?[-–]\\s?\\d+(?:[.,]\\d+)*)?)';
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const AY_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const AY_EN_K = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // Sayı biçimi TR → EN: gg.aa.yyyy tarih, ondalık virgül, binlik nokta, 19.30 saat, %12 → 12%.
  const sayi = s => {
    let t = String(s);
    if (!/\d/.test(t)) return t;
    t = t.replace(/(^|[^\d.])(\d{1,2})\.(\d{1,2})\.(\d{4})(?![\d.])/g, (m, o, g, a, y) => (+a >= 1 && +a <= 12 ? `${o}${AY_EN_K[+a - 1]} ${+g}, ${y}` : m));
    t = t.replace(/(\d),(\d)/g, '$1\u0001$2');
    t = t.replace(/(^|[^\d.\u0001])(\d{1,3}(?:\.\d{3})+)(?!\d|\.\d)/g, (m, o, n) => o + n.replace(/\./g, ','));
    t = t.replace(/(^|[^\d.,\u0001])([01]?\d|2[0-3])\.([0-5]\d)(?![\d.,\u0001])/g, '$1$2:$3');
    t = t.replace(/\u0001/g, '.');
    t = t.replace(/%\s?(\d[\d.,]*)/g, '$1%');
    return t;
  };

  const derle = ([desen, yerine]) => {
    if (desen instanceof RegExp) return {re: desen, yerine};
    // {} her şey, {#} yalnız sayı (1.250, 2,5, 8-10, ~3).
    const kacir = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const govde = norm(desen).split(/(\{#?\})/).map(p => (p === '{}' ? '(.+?)' : p === '{#}' ? SAYI_RE : kacir(p))).join('');
    return {re: new RegExp('^' + govde + '$', 'u'), yerine, kaynak: desen};
  };

  const buyukMu = s => s === s.toLocaleUpperCase('tr') && s !== kucult(s);
  const kucukBul = s => {
    const v = kucuk.get(kucult(s));
    if (v == null) return null;
    if (buyukMu(s)) return v.toUpperCase();
    const ilk = s[0];
    if (ilk && ilk !== ilk.toLocaleUpperCase('tr')) return v[0] ? v[0].toLowerCase() + v.slice(1) : v;
    return v[0] ? v[0].toUpperCase() + v.slice(1) : v;
  };

  // Yakalanan parça: sözlük/kalıp → yoksa sayı biçimi (Türkçe harfsiz adlar olduğu gibi kalır).
  // Çevrilemeyen ve Türkçe harf içeren parça null döner: kalıp uygulanmaz (yarı Türkçe çıktı üretilmez; ad ise sözlükte ayni()).
  const TRK = /[çğıöşüÇĞİÖŞÜ]/;
  const alt = (g, derin) => {
    if (g == null) return '';
    const n = norm(g);
    const t = n && HARF.test(n) ? ic(n, derin + 1) : null;
    if (t != null) return t;
    return TRK.test(n) ? null : sayi(g);
  };
  const Y = {cevir: s => ic(norm(s), 1), sayi, alt: g => alt(g, 1), AYLAR, AY_EN, AY_EN_K};
  const kalipBul = (s, L, derin) => {
    for (const k of L) {
      const m = s.match(k.re);
      if (!m || m.index !== 0 || m[0].length !== s.length) continue;
      if (typeof k.yerine === 'function') { const r = k.yerine(m, Y); if (r != null) return r; continue; }
      let sira = 0, bos = false;
      const r = k.yerine.replace(/\{#?(\d?)\}|\$(\d)/g, (_, a, b) => { const x = alt(m[a ? +a : b ? +b : ++sira], derin); if (x == null) bos = true; return x ?? ''; });
      if (!bos) return r;
    }
    return null;
  };
  // Bileşik metin: "Kahvaltı · 450 kcal", "Türkçe · kg · kcal": bütün parçalar çevrilirse birleştirilir.
  const AYRAC = [' · ', ' • ', ' | ', ' — ', ' – ', ' / ', ', '];
  const bilesik = (s, derin) => {
    for (const a of AYRAC) {
      if (!s.includes(a)) continue;
      const P = s.split(a).map(p => (HARF.test(p) ? ic(p, derin + 1) : sayi(p)));
      if (P.every(p => p != null)) return P.join(a);
    }
    return null;
  };
  // Sarmal: sondaki noktalama, parantez, koyu sarmal, madde imi, ** olmadan arama.
  const sarmal = (s, derin) => {
    let m;
    if ((m = s.match(/^([\s\S]+?)\s*([:：*…!?.]+)$/u)) && HARF.test(m[1])) { const t = ic(m[1], derin + 1); if (t != null) return t + (m[0].slice(m[1].length).startsWith(' ') ? ' ' : '') + m[2]; }
    if ((m = s.match(/^\((.+)\)$/u))) { const t = ic(m[1], derin + 1); if (t != null) return `(${t})`; }
    if ((m = s.match(/^(.+?) \(([^()]+)\)$/u))) { const a = ic(m[1], derin + 1), b = HARF.test(m[2]) ? ic(m[2], derin + 1) : sayi(m[2]); if (a != null && b != null) return `${a} (${b})`; }
    if ((m = s.match(/^\*\*([^*]+)\*\*$/u))) { const t = ic(m[1], derin + 1); if (t != null) return `**${t}**`; }
    if ((m = s.match(/^([•·✓✔+\-–—]\s*)(.+)$/u))) { const t = ic(m[2], derin + 1); if (t != null) return m[1] + t; }
    if (s.includes('**')) { const d = norm(s.replace(/\*\*/g, '')); const t = sozluk.get(d); if (t != null) return t; }
    return null;
  };
  const KOD = /^(?:@[\w.]+|[\w.+-]+@[\w-]+\.[\w.]+|(?:https?:\/\/|www\.)\S+|#\/\S*)$/u;
  function ic(s, derin = 0) {
    if (!s) return s;
    if (derin > 4) return null;
    const c = onbellek.get(s);
    if (c !== undefined) return c;
    let r;
    if (!HARF.test(s)) r = sayi(s);
    else if (KOD.test(s)) r = s;   // e-posta, @kullanıcı, adres, rota: çevrilmez
    else r = sozluk.get(s) ?? kucukBul(s) ?? kalipBul(s, kaliplar, derin) ?? kalipBul(s, cekirdek, derin) ?? bilesik(s, derin) ?? sarmal(s, derin) ?? null;
    onbellek.set(s, r);
    return r;
  }
  const cevir = (s, kayit) => {
    const r = ic(s, 0);
    if (r == null && kayit && HARF.test(s)) eksik.add(s);
    return r;
  };
  const sifirla = () => { onbellek = new Map(); };

  const C = DD.ceviri = {
    DOSYALAR, GEC, eksik, sayi, norm,
    ekle(o = {}) { for (const [k, v] of Object.entries(o)) { const n = norm(k); if (!n || v == null) continue; sozluk.set(n, String(v)); kucuk.set(kucult(n), String(v)); } sifirla(); return C; },
    kalip(L = [], o = {}) { (o.cekirdek ? cekirdek : kaliplar).push(...L.map(derle)); sifirla(); return C; },
    ayni(L = []) { for (const k of L) { const n = norm(k); if (!n) continue; ayniSet.add(n); if (!sozluk.has(n)) { sozluk.set(n, n); kucuk.set(kucult(n), n); } } sifirla(); return C; },
    cevir: s => ic(norm(s), 0),
    t: s => (AKTIF === 'en' ? (ic(norm(s), 0) ?? s) : s),
    baglam(sec, o = {}) { const h = new Map(); for (const [k, v] of Object.entries(o)) h.set(norm(k), String(v)); baglamlar.push({sec, h}); return C; },
    ayniMi: s => ayniSet.has(norm(s)),
    ayniListe: () => [...ayniSet],
    boyut: () => ({sozluk: sozluk.size, kalip: kaliplar.length, cekirdek: cekirdek.length, ayni: ayniSet.size, baglam: baglamlar.length}),
    _baglamlar: baglamlar,
    isle: () => {},
    hazir: Promise.resolve()
  };
  W.__ddEksik = eksik;
  if (!belge || AKTIF !== 'en') return;

  // ---------- DOM katmanı (yalnız EN) ----------
  const OZ = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description', 'aria-valuetext', 'aria-roledescription', 'data-yer'];
  const ATLA = 'script,style,noscript,textarea,code,pre,[data-cevirme],[contenteditable="true"],[contenteditable=""]';
  const cikti = new WeakMap();   // metin düğümü → son yazdığımız (normal) değer
  const ozCikti = new WeakMap(); // öğe → {öznitelik: son yazdığımız değer}
  const atlanir = el => !el || el.nodeType !== 1 || !!el.closest(ATLA);
  // Öznitelikte textarea atlanmaz: içeriği kullanıcının metnidir ama placeholder/aria-label arayüz metnidir.
  const ATLA_OZ = ATLA.replace('textarea,', '');
  const KALIN = n => n.nodeType === 1 && (n.tagName === 'B' || n.tagName === 'STRONG') && n.childNodes.length > 0 && [...n.childNodes].every(c => c.nodeType === 3);
  const bizim = n => (n.nodeType === 3 ? cikti.get(n) === norm(n.nodeValue) : [...n.childNodes].every(bizim));
  const baglamBul = (el, s) => { for (const b of baglamlar) { const v = b.h.get(s); if (v != null && el?.closest?.(b.sec)) return v; } return null; };
  const bosluk = (v, son) => (son ? v.match(/\s*$/)[0] : v.match(/^\s*/)[0]);

  // Tek karakter (avatar harfi, P/K/Y kısaltması) çevrilmez, eksik sayılmaz.
  const metinIsle = (n, kayit = true) => {
    const v = n.nodeValue, s = norm(v);
    if (!s || cikti.get(n) === s) return true;
    if (!HARF.test(s) && !/\d/.test(s) || s.length < 2) return true;
    const t = baglamBul(n.parentElement, s) ?? cevir(s, kayit);
    if (t == null) return false;
    const o = bosluk(v) + t.replace(/\*\*/g, '') + bosluk(v, true);
    cikti.set(n, norm(o));
    if (o !== v) n.nodeValue = o;
    return true;
  };

  // Koşu: kardeş metin + <b>/<strong> dizisi. Koyu parça varsa tek anahtar (**…**) olarak çevrilir; düğümler yerinde kalır (ekran başvuruları kopmaz).
  const kosuIsle = k => {
    const kalin = k.filter(n => n.nodeType === 1);
    if (!kalin.length) { k.forEach(n => metinIsle(n)); return; }
    if (k.every(bizim)) return;
    const ham = k.map(n => (n.nodeType === 3 ? n.nodeValue : `**${n.textContent}**`)).join('');
    const s = norm(ham).replace(/\*\*\s*\*\*/g, ' ').trim();
    const t = HARF.test(s) && !k.some(bizim) ? baglamBul(k[0].parentElement, s) ?? cevir(s, false) : null;
    if (t != null) {
      const P = t.split('**');
      if (P.length % 2 === 1 && (P.length - 1) / 2 === kalin.length) {
        // boşluklar: ilk ve son metne kaynak koşunun dış boşluğu eklenir
        P[0] = bosluk(ham) + P[0].replace(/^\s+/, ''); P[P.length - 1] = P[P.length - 1].replace(/\s+$/, '') + bosluk(ham, true);
        let bi = 0, ara = [];
        const yerlestir = (once, metin) => {
          const tn = ara.shift();
          if (tn) { tn.nodeValue = metin; cikti.set(tn, norm(metin)); ara.forEach(x => { x.nodeValue = ''; cikti.set(x, ''); }); }
          else if (metin) { const y = belge.createTextNode(metin); cikti.set(y, norm(metin)); once.parentNode.insertBefore(y, once); }
          ara = [];
        };
        for (const n of k) {
          if (n.nodeType === 3) { ara.push(n); continue; }
          yerlestir(n, P[bi * 2]);
          const tx = n.firstChild; tx.nodeValue = P[bi * 2 + 1]; cikti.set(tx, norm(tx.nodeValue));
          n.querySelectorAll && [...n.childNodes].slice(1).forEach(x => { x.nodeValue = ''; cikti.set(x, ''); });
          bi++;
        }
        const sonMetin = P[P.length - 1];
        if (ara.length) { const tn = ara.shift(); tn.nodeValue = sonMetin; cikti.set(tn, norm(sonMetin)); ara.forEach(x => { x.nodeValue = ''; cikti.set(x, ''); }); }
        else if (sonMetin) { const son = k[k.length - 1]; const y = belge.createTextNode(sonMetin); cikti.set(y, norm(sonMetin)); son.parentNode.insertBefore(y, son.nextSibling); }
        return;
      }
      // Koyu parça sayısı tutmuyor: koşu yeniden kurulur.
      const par = k[0].parentNode, once = k[k.length - 1].nextSibling;
      const fr = belge.createDocumentFragment();
      P.forEach((p, i) => {
        if (i === 0) p = bosluk(ham) + p; if (i === P.length - 1) p += bosluk(ham, true);
        if (!p) return;
        const tn = belge.createTextNode(p); cikti.set(tn, norm(p));
        if (i % 2) { const b = belge.createElement('b'); b.append(tn); fr.append(b); } else fr.append(tn);
      });
      k.forEach(n => n.remove());
      par.insertBefore(fr, once);
      return;
    }
    // Tam anahtar yok: parça parça; çevrilemeyen parça varsa eksik listesine tam anahtar yazılır.
    let tamam = true;
    for (const n of k) { if (!(n.nodeType === 3 ? metinIsle(n, false) : [...n.childNodes].every(x => metinIsle(x, false)))) tamam = false; }
    if (!tamam && HARF.test(s)) eksik.add(/^\*\*[^*]+\*\*$/.test(s) ? s.slice(2, -2) : s);
  };

  const kosular = el => {
    const L = []; let cur = [];
    for (const c of el.childNodes) {
      if (c.nodeType === 3 || KALIN(c)) cur.push(c);
      else { if (cur.length) L.push(cur); cur = []; }
    }
    if (cur.length) L.push(cur);
    return L;
  };
  const dogrudan = el => {
    if (!el || el.nodeType !== 1) return;
    if (KALIN(el)) { dogrudan(el.parentNode); return; }
    if (atlanir(el)) return;
    kosular(el).forEach(kosuIsle);
  };
  const DUGME = /^(button|submit|reset)$/i;
  const ozIsle = (el, ad) => {
    if (ad === 'value' && !(el.tagName === 'INPUT' && DUGME.test(el.type))) return;
    const v = el.getAttribute(ad);
    if (v == null) return;
    const s = norm(v), k = ozCikti.get(el) || {};
    if (!s || k[ad] === s || !HARF.test(s) && !/\d/.test(s) || s.length < 2) return;
    const t = baglamBul(el, s) ?? cevir(s, true);
    if (t == null) return;
    const o = t.replace(/\*\*/g, '');
    k[ad] = norm(o); ozCikti.set(el, k);
    if (o !== v) el.setAttribute(ad, o);
  };
  const SECICI = OZ.map(a => `[${a}]`).join(',') + ',input[value]';
  const oznitelikler = el => { for (const a of OZ) if (el.hasAttribute(a)) ozIsle(el, a); if (el.tagName === 'INPUT') ozIsle(el, 'value'); };
  const agac = kok => {
    if (!kok) return;
    if (kok.nodeType === 3) { dogrudan(kok.parentNode); return; }
    if (kok.nodeType === 1 && kok.tagName === 'TEXTAREA' && !kok.closest(ATLA_OZ)) { oznitelikler(kok); return; }
    if (kok.nodeType !== 1 || atlanir(kok)) return;
    if (KALIN(kok)) { dogrudan(kok.parentNode); return; }
    const w = belge.createTreeWalker(kok, NodeFilter.SHOW_ELEMENT, {acceptNode: e => (e.matches(ATLA) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)});
    const L = [kok];
    while (w.nextNode()) L.push(w.currentNode);
    for (const e of L) { if (!KALIN(e)) dogrudan(e); }
    if (kok.matches(SECICI)) oznitelikler(kok);
    kok.querySelectorAll(SECICI).forEach(e => { if (!e.closest(ATLA_OZ) && !e.parentElement?.closest(ATLA)) oznitelikler(e); });
  };
  C.isle = (kok = belge.documentElement) => { agac(kok); };

  // Döngü koruması: kendi yazdığımız düğüm/öznitelik (cikti, ozCikti) yeniden çevrilmez, kendi kayıtlarımız takeRecords ile atılır;
  // bir karede 200'den çok geri çağrı olursa (ekran kodu metni sürekli TR'ye geri yazıyorsa) o kare atlanır.
  let gozcu = null, kare = 0;
  const isleKayit = kayitlar => {
    if (++kare > 200) return;
    if (kare === 1) requestAnimationFrame(() => { kare = 0; });
    try {
      const kok = new Set(), ebeveyn = new Set();
      for (const m of kayitlar) {
        if (m.type === 'childList') {
          m.addedNodes.forEach(n => { if (n.nodeType === 1 && !KALIN(n)) kok.add(n); else if (n.parentNode) ebeveyn.add(n.parentNode); });
          if (m.removedNodes.length && m.target.nodeType === 1) ebeveyn.add(m.target);
        } else if (m.type === 'characterData') { if (m.target.parentNode) ebeveyn.add(m.target.parentNode); }
        else if (m.type === 'attributes') { if (m.target.isConnected) ozIsle(m.target, m.attributeName); }
      }
      const L = [...kok].filter(n => n.isConnected);
      for (const n of L) if (!L.some(o => o !== n && o.contains(n))) agac(n);
      for (const p of ebeveyn) if (p.isConnected && !L.some(o => o.contains(p))) dogrudan(p);
    } catch (h) { console.error('[dd-dil]', h); }
    gozcu?.takeRecords();
  };
  const basla = () => {
    belge.documentElement.lang = 'en';
    agac(belge.documentElement);
    gozcu = new MutationObserver(isleKayit);
    gozcu.observe(belge.documentElement, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [...OZ, 'value']});
  };

  // Sözlük yükleyici: dil/en/<ad>.js sırayla (async=false), biri yoksa atlanır.
  const taban = (() => { try { return new URL('../dil/en/', betik.src).href; } catch { return 'dil/en/'; } })();
  const yuklu = {};
  const yukle = ad => (yuklu[ad] ||= new Promise(ok => {
    const s = belge.createElement('script');
    s.src = taban + ad + '.js'; s.async = false;
    s.onload = () => ok(true);
    s.onerror = () => { console.warn('[dd-dil] sözlük yok:', ad); ok(false); };
    (belge.head || belge.documentElement).append(s);
  }));
  belge.documentElement.lang = 'en';
  C.hazir = Promise.all(DOSYALAR.map(yukle)).then(() => {
    if (belge.readyState === 'loading') return new Promise(ok => belge.addEventListener('DOMContentLoaded', ok, {once: true}));
  }).then(basla);

  // Kanca: dd-ui.js'te değişiklik yok. DD.baslat ilk çizimden önce sözlükleri bekler; DD.yukleVeri geç sözlüğü (GEC) yükler.
  // dd-dil.js dd-ui.js'ten önce yüklenirse atama anında sarılır.
  const sar = (ad, sarici) => {
    if (typeof DD[ad] === 'function') { DD[ad] = sarici(DD[ad]); return; }
    let v;
    Object.defineProperty(DD, ad, {configurable: true, enumerable: true, get: () => v, set: f => { v = typeof f === 'function' ? sarici(f) : f; }});
  };
  sar('baslat', f => async (...a) => { await C.hazir; return f(...a); });
  sar('yukleVeri', f => ad => f(ad).then(v => (GEC[ad] ? yukle(GEC[ad]).then(() => v) : v)));
})();
