#!/usr/bin/env python3
"""EN çeviri kapsamı (D0). Kaynak dosyalardan (ekranlar, veri, kanon) görünür Türkçe metin adaylarını çıkarır,
dil/en/*.js sözlüklerine (+ kalıplar, çekirdek kurallar) karşı ölçer.

Kullanım (depo kökünden):
  python3 tasks/ceviri/kapsam.py                 # bütün gruplar: özet tablo + tasks/ceviri/eksik-<grup>.txt
  python3 tasks/ceviri/kapsam.py ekranlar-1      # tek grup
  python3 tasks/ceviri/kapsam.py ekranlar-1 -v   # eksikleri ekrana da yaz
  python3 tasks/ceviri/kapsam.py --dosya ekranlar/bugun.js   # tek dosyanın adayları ve durumu
  python3 tasks/ceviri/kapsam.py --gruplar       # tasks/ceviri/gruplar.md'yi yeniden yazar (atamalar aşağıdaki GRUPLAR'dan)

Sözlük sözleşmesi (kanon/dd-dil.js ile aynı):
  - Düz aday   : TR tam metin. Sözlükte `DD.ceviri.ekle({'TR': 'EN'})` anahtarı olmalı.
  - Kalıp aday : şablon dizgisi; her ${...} yeri `{}` ile yazılır. `DD.ceviri.kalip([['TR {} metin', 'EN {} text']])`
                 ile karşılanır (ya da regex kalıbı). Ölçüm: {} yerine örnek değerler konur, motor çevirebiliyorsa karşılanmış sayılır.
  - <b>/<strong> → **…** (çalışma anında koyu parça içeren metin tek anahtar olarak aranır).
  - Diğer HTML etiketleri metni böler; her parça ayrı anahtardır (çalışma anındaki metin düğümü sınırı ile aynı).
  - Gerçekten görünmeyen adaylar (kimlik, anahtar): tasks/ceviri/yoksay-<grup>.txt (satır başına bir aday, tam metin).
  - Çevrilmeyecek özel adlar: sözlükte `DD.ceviri.ayni([...])` (çalışma anında da çevrilmiş sayılır).
Motor: tasks/ceviri/_motor.cjs (node) kanon/dd-dil.js'in kendi motorunu yükler; ölçüm çalışma anı ile birebir aynıdır.
"""
import html
import json
import os
import re
import subprocess
import sys
from bisect import bisect_right
from glob import glob

KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CEV = os.path.join(KOK, 'tasks', 'ceviri')

# ---------------------------------------------------------------------------
# Grup atamaları (SABİT; değişirse gruplar.md'yi --gruplar ile yeniden yaz).
# ekranlar/*.js alfabetik üç dilime bölündü; sınırlar karakter yüküne göre dengelendi (gruplar.md).
EKRAN_1_SON = 'denge.js'        # ai-kamera … denge (dahil)
EKRAN_2_SON = 'onboarding.js'   # destek-gruplari … onboarding (dahil)
VERI_PROGRAM = ['veri/programlar.js', 'veri/ogun-sablonu.js']
VERI_GUNLER = ['veri/program-gunleri.js']
VERI_YASAL = ['veri/yasal.js']
# Yük dengesi: uzun yazı içerikli veri dosyaları ayrı grupta (veri-icerik-2).
VERI_ICERIK_2 = ['veri/rehber.js', 'veri/kutuphane.js', 'veri/kac-kalori.js', 'veri/uye.js']
CEKIRDEK = ['kanon/dd-ui.js', 'kanon/dd-kalip.js', 'kanon/dd-kartlar.js', 'kanon/dd-gosterge.js', 'kanon/dd-cizici.js',
            'kanon/dd-menu.js', 'kanon/dd-metin.js', 'kanon/dd-takvim.js', 'kanon/dd-ogun.js', 'kanon/dd-ogun-motor.js',
            'kanon/dd-tokens.js', 'index.html']
GALERI = ['kanon/galeri.js', 'ekranlar/durumlar.js', 'ekranlar/katalog.js']
# kanon/dd-cihaz.js telefon.js ekranıyla aynı ajanda (E3 entegrasyonu); ekranlar-3'e atanır.
EK_ATAMA = {'kanon/dd-cihaz.js': 'ekranlar-3'}
GRUP_ADLARI = ['_cekirdek', 'ekranlar-1', 'ekranlar-2', 'ekranlar-3', 'veri-program', 'veri-program-gunleri', 'veri-yasal', 'veri-icerik', 'veri-icerik-2', 'galeri']
GRUP_ACIKLAMA = {
    '_cekirdek': 'D0: kalıplar (sayı, tarih, saat, birim) + kanon ortak bileşen metinleri',
    'ekranlar-1': 'ekranlar/*.js alfabetik 1. dilim',
    'ekranlar-2': 'ekranlar/*.js alfabetik 2. dilim',
    'ekranlar-3': 'ekranlar/*.js alfabetik 3. dilim + kanon/dd-cihaz.js',
    'veri-program': 'veri/programlar.js, veri/ogun-sablonu.js (açılışta yüklenir)',
    'veri-program-gunleri': 'veri/program-gunleri.js (sözlüğü yalnız DD.yukleVeri(\'program-gunleri\') ile, program detayında yüklenir)',
    'veri-yasal': 'veri/yasal.js',
    'veri-icerik': 'diğer veri/*.js (besinler, disarida, diyetisyenler, ai, hesap, onboarding, denge, ritim, bildirimler, testler, cihazlar, saglik, kayitlar, kullanici, tabak)',
    'veri-icerik-2': 'veri/rehber.js, veri/kutuphane.js, veri/kac-kalori.js, veri/uye.js',
    'galeri': 'kanon/galeri.js + ekranlar/durumlar.js + ekranlar/katalog.js',
}
# Grup → sözlük dosyaları (bir grubun birden çok dosyası olabilir; ajan yalnız kendi dosyalarına yazar).
SOZLUK = {g: [f'dil/en/{g}.js'] for g in GRUP_ADLARI}


def grup_dosyalari():
    ekr = sorted(os.path.basename(f) for f in glob(os.path.join(KOK, 'ekranlar', '*.js')))
    # durumlar.js ve katalog.js galeri grubunda (gruplar.md); ekran dilimlerine girmez
    ekr = [f for f in ekr if f not in ('_liste.js', 'durumlar.js', 'katalog.js')]
    G = {g: [] for g in GRUP_ADLARI}
    G['_cekirdek'] = list(CEKIRDEK)
    for f in ekr:
        g = 'ekranlar-1' if f <= EKRAN_1_SON else 'ekranlar-2' if f <= EKRAN_2_SON else 'ekranlar-3'
        G[g].append('ekranlar/' + f)
    for f, g in EK_ATAMA.items():
        G[g].append(f)
    G['veri-program'] = list(VERI_PROGRAM)
    G['veri-program-gunleri'] = list(VERI_GUNLER)
    G['veri-yasal'] = list(VERI_YASAL)
    veri = sorted('veri/' + os.path.basename(f) for f in glob(os.path.join(KOK, 'veri', '*.js')))
    G['veri-icerik'] = [f for f in veri if f not in VERI_PROGRAM + VERI_GUNLER + VERI_YASAL + VERI_ICERIK_2]
    G['veri-icerik-2'] = list(VERI_ICERIK_2)
    G['galeri'] = list(GALERI)
    return {g: [f for f in L if os.path.exists(os.path.join(KOK, f))] for g, L in G.items()}


# ---------------------------------------------------------------------------
# JS sözcük çözümleyici: dizgi ('…', "…") ve şablon (`…${}…`) değişmezlerini çıkarır; yorum ve regex değişmezlerini atlar.
KW = {'return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'instanceof', 'yield', 'await'}
ESC = {'n': '\n', 't': '\t', 'r': '', 'b': '', 'f': '', 'v': '', '0': '\0'}


def lex(src):
    n = len(src)
    out = []  # (tür, değer, konum)  tür 'q' → str, 't' → [str|None]

    def esc(i):  # src[i] == '\\'
        c = src[i + 1] if i + 1 < n else ''
        if c == 'u':
            if src[i + 2:i + 3] == '{':
                j = src.index('}', i + 3)
                return chr(int(src[i + 3:j], 16)), j + 1
            return chr(int(src[i + 2:i + 6], 16)), i + 6
        if c == 'x':
            return chr(int(src[i + 2:i + 4], 16)), i + 4
        if c == '\n':
            return '', i + 2
        return ESC.get(c, c), i + 2

    def dizgi(i, q):
        j = i + 1
        buf = []
        while j < n and src[j] != q:
            if src[j] == '\\':
                s, j = esc(j)
                buf.append(s)
            elif src[j] == '\n':
                break
            else:
                buf.append(src[j])
                j += 1
        return ''.join(buf), j + 1

    def sablon(i):
        j = i + 1
        parts, buf = [], []
        while j < n:
            c = src[j]
            if c == '\\':
                s, j = esc(j)
                buf.append(s)
            elif c == '`':
                parts.append(''.join(buf))
                return parts, j + 1
            elif c == '$' and src[j + 1:j + 2] == '{':
                parts.append(''.join(buf))
                parts.append(None)
                buf = []
                j = kod(j + 2, True)
            else:
                buf.append(c)
                j += 1
        parts.append(''.join(buf))
        return parts, j

    def regex_atla(i):
        j = i + 1
        sinif = False
        while j < n:
            c = src[j]
            if c == '\\':
                j += 2
                continue
            if c == '\n':
                return j
            if sinif:
                if c == ']':
                    sinif = False
            elif c == '[':
                sinif = True
            elif c == '/':
                j += 1
                while j < n and (src[j].isalpha()):
                    j += 1
                return j
            j += 1
        return j

    def kod(i, ifade):
        derin = 0
        son = ''
        while i < n:
            c = src[i]
            if c in ' \t\r\n':
                i += 1
                continue
            if src.startswith('//', i):
                j = src.find('\n', i)
                i = n if j < 0 else j
                continue
            if src.startswith('/*', i):
                j = src.find('*/', i + 2)
                i = n if j < 0 else j + 2
                continue
            if src.startswith('<!--', i) and not ifade:
                j = src.find('-->', i)
                i = n if j < 0 else j + 3
                continue
            if c in '\'"':
                s, j = dizgi(i, c)
                out.append(('q', s, i))
                i = j
                son = 's'
                continue
            if c == '`':
                p, j = sablon(i)
                out.append(('t', p, i))
                i = j
                son = 's'
                continue
            if c == '/':
                if son == '' or son == 'kw' or (len(son) == 1 and son in '(,=:[!&|?{};+-*%<>~^'):
                    i = regex_atla(i)
                    son = 's'
                    continue
            if c.isalnum() or c in '_$':
                j = i
                while j < n and (src[j].isalnum() or src[j] in '_$'):
                    j += 1
                w = src[i:j]
                son = 'kw' if w in KW else 'id'
                i = j
                continue
            if c == '{':
                derin += 1
            elif c == '}':
                if ifade and derin == 0:
                    return i + 1
                derin -= 1
            son = c
            i += 1
        return i

    kod(0, False)
    return out


def html_dizgi(src):
    """index.html: <title> ve görünür metin (script dışı)."""
    out = []
    for m in re.finditer(r'<title>(.*?)</title>', src, re.S):
        out.append(('q', m.group(1), m.start()))
    for m in re.finditer(r'content="([^"]*)"', src):
        pass
    return out


# ---------------------------------------------------------------------------
# Aday üretimi
ETIKET = re.compile(r'<(/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"\']|"[^"]*"|\'[^\']*\')*)>|<!--.*?-->', re.S)
OZNITELIK = re.compile(r'\b(aria-label|placeholder|title|alt|aria-description|aria-valuetext)\s*=\s*("([^"]*)"|\'([^\']*)\')')
HARF = re.compile(r'[^\W\d_]')
TRK = re.compile(r'[çğıöşüÇĞİÖŞÜ]')
M = '\x00'  # ${} yer tutucu
TUS = {'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Backspace', 'Delete', 'PageUp', 'PageDown', 'Space', 'Shift', 'Meta', 'Control', 'Alt'}


def normal(s):
    s = s.replace('­', '').replace('⁠', '').replace(' ', ' ').replace(' ', ' ')
    return re.sub(r'\s+', ' ', s).strip()


def metin_mi(s):
    t = s.replace('{}', '')
    if not HARF.search(t):
        return False
    if re.match(r'^(https?:|mailto:|tel:|data:|assets/|\.{0,2}/|#|www\.)', s):
        return False
    if re.search(r'var\(--|[{}]|=>|\$\(|\bfunction\b|&&|\|\||="|^\(|\[[a-z-]+[\^*$]?=|^[a-z-]+\s*:\s*[^ ;]+;|\w\(\{', s.replace('{}', '')) or re.search(r'\w\(\{\}', s):
        return False
    if s in TUS or s == 'use strict':
        return False
    if re.search(r'data-[a-z]|A-Z|a-z\]|sans-serif|system-ui|rgba?\(|linear\(|cubic-bezier|\d+(px|ms|em|vh|vw)\b|^[:$@]|^T\d', s):
        return False
    tok = s.split()
    if all(re.match(r'^(dd-|is-|has-|fa-|js-|icon$|data-)', x) for x in tok):
        return False
    if len(tok) == 1:
        w = tok[0]
        if re.fullmatch(r'[a-z0-9_\-.:/#?=&%{}\[\]@+,*]+', w):
            return False  # kimlik, rota, ikon, sınıf, anahtar (ASCII küçük harf)
        if re.fullmatch(r'[a-zA-Z][a-z0-9]*(?:[A-Z][a-z0-9]*)+', w) and not re.fullmatch(r'[A-Z][a-z]+', w):
            return False  # camelCase
        if re.fullmatch(r'[A-Z0-9_]{1,4}', w):
            return False  # kısaltma (TR, EN, BMI)
        if re.fullmatch(r'[a-zçğıöşü0-9]+[-_][a-zçğıöşü0-9_-]+', w):
            return False  # slug
        if re.fullmatch(r'[a-zA-Z-]+:[^ ]+', w) or '(' in w or re.fullmatch(r'[a-z]{2}-[A-Z]{2}', w) or re.fullmatch(r'[a-z,]+', w):
            return False  # css, işlev, yerel ayar, seçici listesi
    if re.match(r'^[MmLlCcAaZzHhVvQq]\s?(\{\}|-?\d)', s) or re.search(r'\{\}[LZ]\d|\d[LZ]$', s):
        return False  # SVG yol verisi
    if re.match(r'^[.\[][a-z]', s) or '[data-' in s or ':not(' in s:
        return False  # seçici
    if re.fullmatch(r'[a-z-]+\s*:\s*[^ ]+(\s*;.*)?', s):
        return False
    return True


def adaylar(parca):
    """parca: str ya da [str|None]. Dönüş: [(metin, kalip_mi)]."""
    if isinstance(parca, str):
        ham = parca
    else:
        ham = ''.join(M if p is None else p for p in parca)
    if not HARF.search(ham.replace(M, '')):
        return []
    sonuc = []
    if '<' in ham and ETIKET.search(ham):
        # öznitelikler
        for m in ETIKET.finditer(ham):
            if m.group(3):
                for a in OZNITELIK.finditer(m.group(3)):
                    sonuc.append(a.group(3) if a.group(3) is not None else a.group(4))
        b = re.sub(r'</?(?:b|strong)(?:\s[^>]*)?>', '**', ham)
        bas = 0
        for m in ETIKET.finditer(b):
            sonuc.append(b[bas:m.start()])
            bas = m.end()
        sonuc.append(b[bas:])
    else:
        sonuc.append(ham)
    cikti = []
    for s in sonuc:
        if not s or not isinstance(s, str):
            continue
        if s in ('/', ''):
            continue
        s = html.unescape(s)
        s = normal(s)
        s = re.sub(M + '+', M, s)
        if not s:
            continue
        s = s.replace('**' + M + '**', '**{}**').replace(M, '{}')
        s = re.sub(r'\*\*\*\*', '', s).strip()
        if not metin_mi(s):
            continue
        cikti.append((s, '{}' in s))
    return cikti


def dosya_adaylari(yol):
    src = open(os.path.join(KOK, yol), encoding='utf8').read()
    satirlar = [0] + [m.end() for m in re.finditer('\n', src)]
    toks = html_dizgi(src) if yol.endswith('.html') else lex(src)
    sonuc = {}
    for tur, deger, konum in toks:
        for s, k in adaylar(deger):
            if s not in sonuc:
                sonuc[s] = {'metin': s, 'kalip': k, 'satir': bisect_right(satirlar, konum), 'dosya': yol}
    return list(sonuc.values())


# ---------------------------------------------------------------------------
BAGLAM_JS = r'''
const fs = require('fs'), path = require('path'), vm = require('vm');
const KOK = process.argv[1];
const ctx = {console, URL, URLSearchParams}; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
const yukle = f => { const p = path.join(KOK, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, {filename: f}); };
yukle('kanon/dd-dil.js');
const C = ctx.DD.ceviri;
for (const ad of [...C.DOSYALAR, ...Object.values(C.GEC)]) { try { yukle(`dil/en/${ad}.js`); } catch (h) {} }
process.stdout.write(JSON.stringify((C._baglamlar || []).map(b => [b.sec, [...b.h.keys()]])));
'''


def baglamlar():
    """Sözlüklerdeki C.baglam(seçici, {...}) anahtarları: [(seçici, {anahtar})]."""
    p = subprocess.run(['node', '-e', BAGLAM_JS, KOK], capture_output=True, text=True, cwd=KOK)
    if p.returncode != 0:
        return []
    return [(sec, set(k)) for sec, k in json.loads(p.stdout or '[]')]


# Ekran dışı sayfaların kök seçicisi (kanon galerisi kanon/index.html: body.g-sayfa)
BAGLAM_KOK = {'kanon/galeri.js': '.g-sayfa'}


def baglamda(a, B):
    """Adayın dosyası kendi bağlamında çevriliyorsa karşılanmış sayılır: ekranlar/<x>.js → [data-ekran="<x>"], BAGLAM_KOK."""
    # Metin grubun birden çok dosyasında geçiyorsa hepsinin bağlamı karşılamalı (biri genel ekranda görünebilir).
    for dosya in a.get('dosyalar') or [a['dosya']]:
        m = re.match(r'ekranlar/(.+)\.js$', dosya)
        sec = f'[data-ekran="{m.group(1)}"]' if m else BAGLAM_KOK.get(dosya)
        if not sec or not any(sec in s and normal(a['metin']) in K for s, K in B):
            return False
    return True


def motor(metinler):
    """node _motor.cjs: her metin için çeviri (ya da null)."""
    p = subprocess.run(['node', os.path.join(CEV, '_motor.cjs')], input=json.dumps(metinler), capture_output=True, text=True, cwd=KOK)
    if p.returncode != 0:
        sys.exit('motor hatası:\n' + p.stderr)
    return json.loads(p.stdout)


ORNEK = ['12', '1.250', '2,5', 'Zeynep', 'Kahvaltı', '19.30', '11 Kasım']


def ornekler(m):
    # "{} Etiket": baştaki yer tutucu çoğunlukla ikon HTML'idir (${ik(...)}); boş örnek de denenir.
    return ORNEK + ([''] if re.match(r'^\{\} [A-ZÇĞİÖŞÜ]', m) else [])


def yoksay(g):
    f = os.path.join(CEV, f'yoksay-{g}.txt')
    if not os.path.exists(f):
        return set()
    return {normal(l) for l in open(f, encoding='utf8') if l.strip() and not l.startswith('#')}


# Aynı metin birden çok grupta geçerse SAHİBİ bu sıradaki ilk gruptur; diğer grupların eksik listesine girmez (çifte iş ve çakışma olmasın).
SAHIP_SIRA = ['_cekirdek', 'veri-yasal', 'veri-program', 'veri-program-gunleri', 'veri-icerik', 'veri-icerik-2', 'ekranlar-1', 'ekranlar-2', 'ekranlar-3', 'galeri']


def grup_adaylari(G):
    hepsi = {}
    for g in GRUP_ADLARI:
        Y = yoksay(g)
        tek = {}
        for f in G[g]:
            for a in dosya_adaylari(f):
                if a['metin'] not in Y:
                    tek.setdefault(a['metin'], a).setdefault('dosyalar', []).append(f)
        hepsi[g] = tek
    sahip = {}
    for g in SAHIP_SIRA:
        for m in hepsi[g]:
            sahip.setdefault(m, g)
    return hepsi, sahip


def olc(gruplar, ayrinti=False, dosya=None):
    G = grup_dosyalari()
    devir = {}
    if dosya:
        tek = {a['metin']: a for a in dosya_adaylari(dosya)}
        hepsi = {'dosya': list(tek.values())}
        gruplar = ['dosya']
    else:
        tum, sahip = grup_adaylari(G)
        hepsi = {}
        for g in gruplar:
            hepsi[g] = [a for m, a in tum[g].items() if sahip[m] == g]
            devir[g] = sum(1 for m in tum[g] if sahip[m] != g)
    sorgu = set()
    for L in hepsi.values():
        for a in L:
            if a['kalip']:
                for o in ornekler(a['metin']):
                    sorgu.add(a['metin'].replace('{}', o))
            else:
                sorgu.add(a['metin'])
    cev = motor(sorted(sorgu))
    B = baglamlar()
    tablo = []
    for g, L in hepsi.items():
        eksik = []
        duz = [a for a in L if not a['kalip']]
        kal = [a for a in L if a['kalip']]
        for a in L:
            if a['kalip']:
                ok = any(cev.get(a['metin'].replace('{}', o)) is not None for o in ornekler(a['metin']))
            else:
                ok = cev.get(a['metin']) is not None or baglamda(a, B)
            a['ok'] = ok
            if not ok:
                eksik.append(a)
        kar = sum(len(a['metin']) for a in eksik)
        tablo.append((g, len(duz), sum(1 for a in duz if not a['ok']), len(kal), sum(1 for a in kal if not a['ok']), kar, devir.get(g, 0)))
        if g != 'dosya':
            with open(os.path.join(CEV, f'eksik-{g}.txt'), 'w', encoding='utf8') as fh:
                fh.write(f'# {g}: eksik {len(eksik)} (düz {tablo[-1][2]}, kalıp {tablo[-1][4]}), {kar} karakter. Başka grubun sahip olduğu {devir.get(g, 0)} ortak metin listede yok. Biçim: dosya:satır<TAB>[K]<TAB>metin\n')
                fh.write('# [K] = kalıp adayı ({} = ${...} yeri): DD.ceviri.kalip([[\'…{}…\', \'…{}…\']]) ile karşılanır. Görünmeyen aday → tasks/ceviri/yoksay-' + g + '.txt\n')
                for a in sorted(eksik, key=lambda a: (a['dosya'], a['satir'])):
                    fh.write(f"{a['dosya']}:{a['satir']}\t{'K' if a['kalip'] else ''}\t{a['metin']}\n")
        if ayrinti or g == 'dosya':
            for a in sorted(eksik, key=lambda a: (a['dosya'], a['satir'])):
                print(f"  {a['dosya']}:{a['satir']}  {'[K] ' if a['kalip'] else ''}{a['metin']}")
    print(f"{'grup':<22}{'düz':>7}{'eksik':>7}{'kalıp':>7}{'eksik':>7}{'eksik kar.':>12}{'devir':>7}  kapsam")
    T = [0] * 6
    for g, d, de, k, ke, kar, dv in tablo:
        top = d + k
        oran = 100 * (top - de - ke) / top if top else 100
        print(f'{g:<22}{d:>7}{de:>7}{k:>7}{ke:>7}{kar:>12}{dv:>7}  %{oran:.1f}')
        for i, v in enumerate((d, de, k, ke, kar, dv)):
            T[i] += v
    if len(tablo) > 1:
        top = T[0] + T[2]
        print(f"{'TOPLAM':<22}{T[0]:>7}{T[1]:>7}{T[2]:>7}{T[3]:>7}{T[4]:>12}{T[5]:>7}  %{100 * (top - T[1] - T[3]) / top if top else 100:.1f}")
    print('düz/kalıp = grubun sahip olduğu aday sayısı; devir = başka grubun sahip olduğu ortak metin (sahiplik sırası: ' + ' > '.join(SAHIP_SIRA) + ')')
    return tablo


def gruplar_md():
    G = grup_dosyalari()
    sat = ['# EN çeviri grupları (D0, sabit)', '',
           'Her ajan YALNIZ kendi sözlük dosyasına (ve `tasks/ceviri/yoksay-<grup>.txt`) yazar. Kaynak dosyalara dokunulmaz.',
           'Ölçüm: `python3 tasks/ceviri/kapsam.py <grup>` → `tasks/ceviri/eksik-<grup>.txt`. Atamalar `tasks/ceviri/kapsam.py` başındaki sabitlerden gelir; bu dosya `--gruplar` ile üretilir.',
           'Yükleme sırası (kanon/dd-dil.js `DD.ceviri.DOSYALAR`): _cekirdek, ekranlar-1, ekranlar-2, ekranlar-3, galeri, veri-icerik, veri-icerik-2, veri-yasal, veri-program; veri-program-gunleri yalnız `DD.yukleVeri(\'program-gunleri\')` ile.',
           'Ortak metnin sahibi (eksik listesinde yalnız sahibinde görünür): ' + ' > '.join(SAHIP_SIRA) + '. Sahibi olmadığın ortak metni yazma; çekirdekteki gibi zaten çevrilmişse sayılmaz.',
           'Aynı TR anahtar iki dosyada varsa sonra yüklenen kazanır; çakışma olmasın diye ortak kısa metinler (Kaydet, Vazgeç…) _cekirdek\'te, ekran ajanı yalnız kendi ekranında geçen ve çekirdekte olmayanı yazar.', '']
    sat.append('| Grup | Sözlük dosyası | Kapsam | Kaynak dosya | Aday (düz+kalıp) | TR karakter |')
    sat.append('|---|---|---|---|---|---|')
    for g in GRUP_ADLARI:
        L = []
        for f in G[g]:
            A = dosya_adaylari(f)
            L.append((f, len(A), sum(len(a['metin']) for a in A)))
        top = sum(x[1] for x in L)
        kar = sum(x[2] for x in L)
        sat.append(f"| **{g}** | {', '.join('`' + s + '`' for s in SOZLUK[g])} | {GRUP_ACIKLAMA[g]} | {len(L)} dosya | {top} | {kar} |")
    sat.append('')
    for g in GRUP_ADLARI:
        sat.append(f'## {g}')
        for f in G[g]:
            A = dosya_adaylari(f)
            sat.append(f'- `{f}` — {len(A)} aday, {sum(len(a["metin"]) for a in A)} kar.')
        sat.append('')
    open(os.path.join(CEV, 'gruplar.md'), 'w', encoding='utf8').write('\n'.join(sat))
    print('yazıldı: tasks/ceviri/gruplar.md')


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--gruplar' in a:
        gruplar_md()
        sys.exit(0)
    if '--dosya' in a:
        olc([], dosya=a[a.index('--dosya') + 1])
        sys.exit(0)
    if '--adaylar-json' in a:  # en-tur.cjs kaynak grubu eşleşmesi: bütün adaylar sahiplik sırasıyla (yoksay dahil)
        hedef = a[a.index('--adaylar-json') + 1] if len(a) > a.index('--adaylar-json') + 1 else '-'
        G = grup_dosyalari()
        L, gor = [], set()
        for g in SAHIP_SIRA:
            for f in G[g]:
                for x in dosya_adaylari(f):
                    if x['metin'] in gor:
                        continue
                    gor.add(x['metin'])
                    L.append({'metin': x['metin'], 'kalip': x['kalip'], 'dosya': f, 'satir': x['satir'], 'grup': g})
        js = json.dumps(L, ensure_ascii=False)
        if hedef == '-':
            sys.stdout.write(js)
        else:
            open(hedef, 'w', encoding='utf8').write(js)
        sys.exit(0)
    if '--aday' in a:  # hata ayıklama: bir dosyanın bütün adayları
        for x in dosya_adaylari(a[a.index('--aday') + 1]):
            print(f"{x['satir']}\t{'K' if x['kalip'] else ''}\t{x['metin']}")
        sys.exit(0)
    v = '-v' in a
    a = [x for x in a if not x.startswith('-')]
    bilinmeyen = [x for x in a if x not in GRUP_ADLARI]
    if bilinmeyen:
        sys.exit(f'bilinmeyen grup: {bilinmeyen}; gruplar: {GRUP_ADLARI}')
    olc(a or GRUP_ADLARI, v)
