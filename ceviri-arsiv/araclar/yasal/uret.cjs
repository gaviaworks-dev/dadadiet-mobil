// veri/yasal.js (TR) + EN mirror (en*.js) → dil/en/veri-yasal.js. Mirrors runtime splitting of ekranlar/yasal.js + kanon/dd-dil.js.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = '/Users/gaviaworks/Developer/Revenge Projects/DadaMentor/dadadiet-mobil';
const S = __dirname;
const OUT = process.argv[2] || path.join(ROOT, 'dil/en/veri-yasal.js');

const trc = {}; trc.window = trc; vm.createContext(trc);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'veri/yasal.js'), 'utf8'), trc);
const TR = trc.DDV;
const enc = {EN: {}}; vm.createContext(enc);
const enSrc = ['en1.js', 'en2.js', 'en3.js', 'en4.js', 'en5.js'].filter(f => fs.existsSync(path.join(S, f))).map(f => fs.readFileSync(path.join(S, f), 'utf8')).join('\n');
vm.runInContext(enSrc, enc);
const EN = {yasal: enc.EN.yasal, kurumsal: enc.EN.kurumsal};

// core-only motor
const cc = {console, URL, URLSearchParams}; cc.window = cc; cc.globalThis = cc; vm.createContext(cc);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'kanon/dd-dil.js'), 'utf8'), cc);
const CK = new Set(), CA = new Set();
{ const C0 = cc.DD.ceviri, e0 = C0.ekle.bind(C0), a0 = C0.ayni.bind(C0);
  C0.ekle = o => { for (const k of Object.keys(o)) CK.add(C0.norm(k).toLocaleLowerCase('tr')); return e0(o); };
  C0.ayni = L => { for (const k of L) CA.add(C0.norm(k)); return a0(L); }; }
vm.runInContext(fs.readFileSync(path.join(ROOT, 'dil/en/_cekirdek.js'), 'utf8'), cc);
// Çekirdekte TAM anahtar (ya da ayni) varsa yazılmaz; kalıpla üretilen çekirdek çıktısı sayılmaz (sözlük kalıptan önce gelir).
const core = s => (CK.has(s.toLocaleLowerCase('tr')) || CA.has(s) ? cc.DD.ceviri.cevir(s) : null);
const norm = cc.DD.ceviri.norm;
const HARF = /\p{L}/u;

// ---- runtime emulation (ekranlar/yasal.js) ----
const YT = /\[[^\]]+\]/, YT_G = /\[[^\]]+\]/g;
const temizle = html => {
  if (!YT.test(html || '')) return html || '';
  return html.split(/(?<=[.!?])\s+(?=[<A-ZÇĞİÖŞÜ"])/).map(c => {
    if (!YT.test(c)) return c;
    const l = c.split(/;\s+/).filter(x => !YT.test(x));
    return l.length ? l.join('; ').replace(/[\s,;:]*$/, '').replace(/([^.!?])$/, '$1.') : '';
  }).filter(Boolean).join(' ');
};
const ENT = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
// tiny parser for strong/em/code/a
const parse = html => {
  const root = {tag: '#', ch: []}, st = [root];
  const re = /<(\/?)(strong|em|code|a|b)\b[^>]*>/g; let i = 0, m;
  while ((m = re.exec(html))) {
    if (m.index > i) st[st.length - 1].ch.push(ENT(html.slice(i, m.index)));
    if (m[1]) st.pop(); else { const n = {tag: m[2], ch: []}; st[st.length - 1].ch.push(n); st.push(n); }
    i = re.lastIndex;
  }
  if (i < html.length) st[st.length - 1].ch.push(ENT(html.slice(i)));
  return root;
};
const metin = n => (typeof n === 'string' ? n : n.ch.map(metin).join(''));
const KALIN = n => typeof n !== 'string' && (n.tag === 'strong' || n.tag === 'b') && n.ch.length && n.ch.every(c => typeof c === 'string');
const kosular = (el, out, yt) => {
  let cur = [];
  const flush = () => { if (cur.length) out.push(cur.map(c => (typeof c === 'string' ? c : `**${metin(c)}**`)).join('')); cur = []; };
  for (const c of el.ch) {
    if (typeof c === 'string') cur.push(yt ? c.replace(YT_G, '') : c);
    else if (KALIN(c)) cur.push(yt ? {tag: c.tag, ch: c.ch.map(x => x.replace(YT_G, ''))} : c);
    else { flush(); if (c.tag !== 'code') kosular(c, out, yt); }
  }
  flush();
  return out;
};
const anahtar = s => norm(s).replace(/\*\*\s*\*\*/g, ' ').trim();
const runs = (html, yt) => kosular(parse(html || ''), [], yt).map(anahtar).filter(s => s);
const duz = html => norm(metin(parse(html || '')));
const yerTutucu = x => {
  const t = duz(x); if (!YT.test(t)) return false;
  return duz(temizle(x)).replace(/^[^:[\]—–]{1,60}(?::|\s[—–-])\s*/, '').replace(/[\s.,;:·()/—–-]/g, '') === '';
};

// ---- dictionary ----
const sozluk = new Map(), ayni = new Set(), hatalar = [], cekirdekte = [], B = new Map();
let bolum = '';
const sira = [];
const ekle = (tr, en, yer) => {
  if (!tr) return;
  if (!HARF.test(tr)) { if (tr !== en) hatalar.push(`harfsiz parça farklı @${yer}: ${JSON.stringify(tr)} → ${JSON.stringify(en)}`); return; }
  let k = tr, v = en;
  const m = tr.match(/^\*\*([^*]+)\*\*$/u);
  if (m) { k = m[1]; v = en.replace(/^\*\*([^*]+)\*\*$/u, '$1'); if (v.includes('**')) hatalar.push(`koyu tek parça uyuşmuyor @${yer}: ${en}`); }

  if (k === v) { ayni.add(k); return; }
  const c = core(k);
  if (c != null) { if (!sozluk.has(k)) cekirdekte.push([k, c, v]); return; }
  if ((tr.match(/\*\*/g) || []).length !== (en.match(/\*\*/g) || []).length) hatalar.push(`koyu sayısı farklı @${yer}: ${tr} ⇄ ${en}`);
  if (sozluk.has(k)) { if (sozluk.get(k).v !== v) hatalar.push(`çakışma "${k}":\n   ${sozluk.get(k).v} (@${sozluk.get(k).yer})\n   ${v} (@${yer})`); return; }
  sozluk.set(k, {v, yer, bolum}); sira.push(k);
};
const cift = (trH, enH, yer, {yt = false} = {}) => {
  if (enH == null) { hatalar.push(`EN yok @${yer}: ${String(trH).slice(0, 80)}`); return; }
  const a = runs(trH, yt), b = runs(enH, yt);
  if (a.length !== b.length) { hatalar.push(`parça sayısı ${a.length}≠${b.length} @${yer}\n   TR ${JSON.stringify(a)}\n   EN ${JSON.stringify(b)}`); return; }
  a.forEach((t, i) => ekle(t, b[i], yer));
};
// block (p/ul/ol/h2/h3) pair: raw (kapsam) + runtime-cleaned
const blok = (trB, enB, yer) => {
  const [t, x] = trB, y = enB?.[1];
  if (!enB || enB[0] !== t) { hatalar.push(`blok türü/eksik @${yer}`); return; }
  if (t === 'h2') { baslikEkle(x, y, yer, /^\d+\.\s*/); return; }
  if (t === 'h3') {
    const a = runs(x), b = runs(y);
    if (a.length !== b.length) { hatalar.push(`h3 parça @${yer}`); return; }
    a.forEach((s, i) => { if (i === 0) baslikEkle(s, b[i], yer, /^\d+\.\d+\s/); else ekle(s, b[i], yer); });
    return;
  }
  const L = t === 'p' ? [[x, y]] : x.map((li, i) => [li, y[i]]);
  if (t !== 'p' && x.length !== y.length) hatalar.push(`liste uzunluğu ${x.length}≠${y.length} @${yer}`);
  L.forEach(([a, b], i) => {
    const yy = `${yer}${t === 'p' ? '' : '/' + i}`;
    cift(a, b, yy);                                        // ham (kapsam.py anahtarı)
    if (YT.test(a) && !yerTutucu(a)) {
      if (b == null) return;
      if (YT.test(b) !== true) hatalar.push(`EN'de yer tutucu yok @${yy}`);
      cift(temizle(a), temizle(b), yy + '~', {yt: true});  // çalışma anı (yer tutucu süzgeci)
    }
  });
};
const baslikEkle = (tr, en, yer, NO) => {
  const tn = norm(tr), e = norm(en);
  if (NO.test(tn)) {
    const k = tn.replace(NO, ''), v = e.replace(NO, '');
    if (!NO.test(e)) hatalar.push(`EN başlık numarasız @${yer}`);
    if (B.has(k) && B.get(k) !== v) hatalar.push(`başlık çakışma ${k}: ${B.get(k)} / ${v}`);
    B.set(k, v);
  } else ekle(tn, e, yer);
};
// sections: summary (ozet) keys, as DD.yasalMetin.ozet
const belge = (tr, en, ad) => {
  if (!en) { hatalar.push(`belge EN yok: ${ad}`); return; }
  bolum = ad;
  for (const k of ['baslik', 'ayak']) if (tr[k]) cift(tr[k], en[k], `${ad}.${k}`);
  if (tr.uyari) { cift(tr.uyari.baslik, en.uyari?.baslik, `${ad}.uyari.baslik`); cift(tr.uyari.metin, en.uyari?.metin, `${ad}.uyari.metin`); }
  if (tr.bloklar.length !== en.bloklar.length) hatalar.push(`blok sayısı ${tr.bloklar.length}≠${en.bloklar.length} @${ad}`);
  tr.bloklar.forEach((b, i) => blok(b, en.bloklar[i], `${ad}#${i}`));
  // ozet
  const bol = bl => { const o = []; bl.forEach(b => { if (b[0] === 'h2') o.push([]); else if (o.length) o[o.length - 1].push(b); }); return o; };
  const A = bol(tr.bloklar), Bx = bol(en.bloklar);
  A.forEach((sec, i) => {
    const es = Bx[i] || [];
    const l = sec.flatMap(([t, x], j) => (t === 'p' ? [[x, es[j]?.[1]]] : t === 'ul' || t === 'ol' ? x.map((li, n) => [li, es[j]?.[1]?.[n]]) : [])).filter(([x]) => !yerTutucu(x));
    const s = l.find(([x]) => !YT.test(duz(x))) ?? l[0];
    if (s && s[1] != null) {
      const a = duz(temizle(s[0])), b = duz(temizle(s[1]));
      if (a.includes('**') || b.includes('**')) return;
      ekle(a, b, `${ad}§${i + 1} özet`);
    }
  });
};
// generic walk for flat objects (kurumsal pages except bloklar handled by blok)
const ATLA = new Set(['ikon', 'git', 'slug', 'k', 'kabul', 'hedef', 'surum', 'tarih', 'yururluk', 'guncelleme', 'min', 'max', 'en', 'coklu', 'bekliyor']);
const yuru = (tr, en, yer) => {
  if (typeof tr === 'string') {
    if (!HARF.test(tr) || /^[a-z0-9_.,-]+$/.test(tr) || /^#\//.test(tr) || /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(tr)) return;
    cift(tr, en, yer); return;
  }
  if (Array.isArray(tr)) { tr.forEach((x, i) => yuru(x, en?.[i], `${yer}[${i}]`)); return; }
  if (tr && typeof tr === 'object') {
    for (const [k, v] of Object.entries(tr)) {
      if (ATLA.has(k)) continue;
      if (k === 'bloklar') { if ((v.length !== en?.bloklar?.length)) hatalar.push(`blok sayısı @${yer}`); v.forEach((b, i) => blok(b, en?.bloklar?.[i], `${yer}#${i}`)); continue; }
      yuru(v, en?.[k], `${yer}.${k}`);
    }
  }
};

// dizin
bolum = 'dizin';
yuru(TR.yasal.dizin, EN.yasal?.dizin, 'dizin');
const SKIP = (process.env.ATLA || '').split(',').filter(Boolean);
for (const [slug, m] of Object.entries(TR.yasal.metinler)) if (!SKIP.includes(slug)) belge(m, EN.yasal?.metinler?.[slug], slug);
for (const [ad, m] of Object.entries(TR.kurumsal)) {
  if (m.bloklar && m.surum) { belge(m, EN.kurumsal?.[ad], ad); continue; }
  bolum = ad; yuru(m, EN.kurumsal?.[ad], ad);
}
// numbered adım titles (adimSatir "1. X") and headings go to the B map
for (const a of TR.kurumsal['editoryal-kurul'].isleyis.adimlar.map((x, i) => [x.baslik, EN.kurumsal['editoryal-kurul'].isleyis.adimlar[i].baslik])
  .concat(TR.kurumsal.iletisim.yol.adimlar.map((x, i) => [x.baslik, EN.kurumsal.iletisim.yol.adimlar[i].baslik]))
  .concat(TR.kurumsal['diyetisyen-ol'].surec.adimlar.map((x, i) => [x.baslik, EN.kurumsal['diyetisyen-ol'].surec.adimlar[i].baslik]))) B.set(a[0], a[1]);

// ---- write ----
const J = s => JSON.stringify(s);
let out = `/* EN sözlüğü: veri-yasal. Kapsam: veri/yasal.js (anlam birebir; hüküm ekleme/çıkarma yok).
   Yalnız bu grubun ajanı yazar. Kurallar: tasks/ceviri/STIL.md · API: kanon/dd-dil.js başı · Ölçüm: python3 tasks/ceviri/kapsam.py veri-yasal
   Anahtar = ekranda görünen TR tam metin (boşluk farkı önemsiz; <b>/<strong> parçası **…**). Çekirdekte (dil/en/_cekirdek.js) olanı tekrar yazma.
   Yapı (ekranlar/yasal.js + kurumsal.js çizimine göre): satır içi bağlantı (<a>), <em> ve <code> metni böler; her parça ayrı anahtar.
   Yer tutucu ([…]) içeren paragraf/madde için iki anahtar var: ham (kapsam.py) ve ekranda görünen süzülmüş hali (cümle/yan cümle düşer).
   Akordiyon özeti (bölümün ilk paragrafı, düz metin) ayrıca anahtar. Bölüm başlıkları numarasız B tablosunda; numarayı (görünen sıraya göre
   yeniden verilir: "4. …", "4.5 …", adım "1. …") kalıp ekler.
   Terimler: veri sorumlusu → data controller; açık rıza → explicit consent; özel nitelikli kişisel veri → special category personal data;
   ilgili kişi → data subject; aydınlatma metni → privacy notice; KVKK ilk geçişte "the Turkish Personal Data Protection Law (KVKK)".
   Şirket unvanı, adres, e-posta çevrilmez (ayni). */
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
`;
let son = null;
for (const k of sira) {
  const e = sozluk.get(k);
  if (e.bolum !== son) { out += `    // ---- ${e.bolum} ----\n`; son = e.bolum; }
  out += `    ${J(k)}: ${J(e.v)},\n`;
}
out += `    // <code> içeriği (çerez adı): DOM katmanı <code>'u çevirmez (ATLA); anahtar kapsam ve olası kaynak düzeltmesi için. Bkz. rapor-veri-yasal.md.
    "_ga_<kimlik>": "_ga_<id>",
  });
  // Hakkımızda künye satırı (DD.kunye: etiket + sayı): sayı yanında çoğul. Tekil genel karşılık başka ekranlarda (hesaplayıcı başlığı) geçerli kalır.
  C.baglam('.dd-kunye', {'Hesaplayıcı': 'Calculators', 'Beslenme programı': 'Nutrition programs'});
  // Bölüm ve alt bölüm başlıkları (numarasız). Numara ekranda görünen sıradan gelir; kalıp numarayı korur.
  const B = {
${[...B].map(([k, v]) => `    ${J(k)}: ${J(v)},`).join('\n')}
  };
  const SON = 'Bu metin bilgilendirme amaçlıdır; güncel sürüm her zaman bu sayfada yayımlanır.';
  C.kalip([
    [/^(\\d+(?:\\.\\d+)?\\.?) (.+)$/u, m => (B[m[2]] != null ? \`\${m[1]} \${B[m[2]]}\` : null)],
    // ekranlar/yasal.js: yürürlük tarihi + metnin ayak notu tek paragraf
    [/^Yürürlük tarihi: (.+?)\\. (.+)$/u, (m, Y) => { const t = Y.alt(m[1]), a = m[2] === SON ? ${J(EN.yasal.metinler['kullanim-kosullari'].ayak)} : Y.cevir(m[2]); return t == null || a == null ? null : \`Effective date: \${t}. \${a}\`; }],
    // ekranlar/kurumsal.js durumMetni: "{ad}, başvurun {tarih} tarihinde alındı." ({ad} yoksa "Başvurun …"), bantta "**İncelemede.** " önekiyle
    [/^(\\*\\*İncelemede\\.\\*\\* )?(?:(.+), b|B)aşvurun (.+) tarihinde alındı\\. Doğrulama 2-3 iş günü sürer\\.$/u, (m, Y) => {
      const t = m[3] === '{tarih}' ? '{tarih}' : Y.alt(m[3]);
      if (t == null) return null;
      return (m[1] ? '**Under review.** ' : '') + (m[2] ? \`\${m[2]}, your application was received on \${t}.\` : \`Your application was received on \${t}.\`) + ' Verification takes 2-3 business days.';
    }]
  ]);
  C.ayni([
${[...ayni].map(k => `    ${J(k)},`).join('\n')}
    'Dada İst Ajans Hizmetleri Ticaret Limited Şirketi', 'Yavuz Sultan Selim Mah. No:52/B, Fatih/İstanbul 34083', 'Art. 5(2)(ç)'
  ]);
})();
`;
fs.writeFileSync(OUT, out);
console.error(`sözlük ${sozluk.size} · başlık ${B.size} · ayni ${ayni.size} · çekirdekte ${cekirdekte.length} · hata ${hatalar.length}`);
fs.writeFileSync(path.join(S, 'hatalar.txt'), hatalar.join('\n') + '\n');
fs.writeFileSync(path.join(S, 'cekirdekte.txt'), cekirdekte.map(x => x.join(' | ')).join('\n') + '\n');
