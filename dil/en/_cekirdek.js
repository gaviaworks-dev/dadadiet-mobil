/* EN sözlüğü: _cekirdek (D0). Kapsam: genel kalıplar (sayı, birim, tarih, saat, göreli zaman) + kanon ortak bileşen metinleri
   (dd-ui, dd-kalip, dd-kartlar, dd-gosterge, dd-cizici, dd-menu, dd-metin, dd-takvim, dd-ogun, dd-ogun-motor, dd-tokens nav) + birden çok ekranda geçen ortak arayüz sözcükleri.
   Kurallar: tasks/ceviri/STIL.md · API: kanon/dd-dil.js başı · Ölçüm: python3 tasks/ceviri/kapsam.py _cekirdek
   Grup ajanları bu dosyaya YAZMAZ; burada olanı kendi dosyasında tekrar etmez. Eksik ortak terim → lead'e bildir. */
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;

  // ---------------------------------------------------------------- Takvim sözcükleri
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const AYK = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const AY_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const AY_ENK = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const GUNK = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const GUN_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const GUN_ENK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const kucuk = s => s.toLocaleLowerCase('tr');
  const sozAy = {}, sozGun = {};
  AY.forEach((a, i) => { sozAy[a] = AY_EN[i]; sozAy[kucuk(a)] = AY_EN[i]; sozAy[AYK[i]] = AY_ENK[i]; sozAy[kucuk(AYK[i])] = AY_ENK[i]; });
  GUN.forEach((g, i) => { sozGun[g] = GUN_EN[i]; sozGun[kucuk(g)] = GUN_EN[i]; sozGun[GUNK[i]] = GUN_ENK[i]; sozGun[kucuk(GUNK[i])] = GUN_ENK[i]; });
  const ayK = a => { const i = AY.indexOf(a) >= 0 ? AY.indexOf(a) : AY.map(kucuk).indexOf(a) >= 0 ? AY.map(kucuk).indexOf(a) : AYK.indexOf(a) >= 0 ? AYK.indexOf(a) : AYK.map(kucuk).indexOf(a); return AY_ENK[i]; };
  const alt = l => l.slice().sort((a, b) => b.length - a.length).join('|');
  const AYRE = alt([...AY, ...AY.map(kucuk), ...AYK, ...AYK.map(kucuk)]);
  const GUNRE = alt([...GUN, ...GUN.map(kucuk), ...GUNK]);
  const GORELI = {'Bugün': 'Today', 'bugün': 'today', 'Dün': 'Yesterday', 'dün': 'yesterday', 'Yarın': 'Tomorrow', 'yarın': 'tomorrow', 'Önceki gün': 'The day before', 'Şimdi': 'Now', 'şimdi': 'now', 'Az önce': 'Just now', 'az önce': 'just now'};
  C.ekle({...sozAy, ...sozGun, ...GORELI});
  const saat = (h, m) => `${String(+h).padStart(2, '0')}:${m}`;

  // ---------------------------------------------------------------- Birimler
  // TR birim → [tekil, çoğul]. Sayı 1 ise tekil. Sıfat hali ("7 günlük") ayrı tablo.
  const B = {
    'kcal': ['kcal', 'kcal'], 'kJ': ['kJ', 'kJ'], 'g': ['g', 'g'], 'gr': ['g', 'g'], 'gram': ['gram', 'grams'], 'kg': ['kg', 'kg'], 'kilogram': ['kilogram', 'kilograms'],
    'mg': ['mg', 'mg'], 'mcg': ['mcg', 'mcg'], 'µg': ['µg', 'µg'], 'ml': ['ml', 'ml'], 'mL': ['ml', 'ml'], 'L': ['L', 'L'], 'lt': ['L', 'L'], 'litre': ['liter', 'liters'], 'mililitre': ['milliliter', 'milliliters'],
    'cm': ['cm', 'cm'], 'mm': ['mm', 'mm'], 'm': ['m', 'm'], 'km': ['km', 'km'], 'inç': ['in', 'in'], 'lb': ['lb', 'lb'], 'TL': ['TL', 'TL'], 'TL/ay': ['TL/month', 'TL/month'], 'TL/yıl': ['TL/year', 'TL/year'],
    'mg/dL': ['mg/dL', 'mg/dL'], 'mmol/L': ['mmol/L', 'mmol/L'], 'bpm': ['bpm', 'bpm'], 'atım/dk': ['bpm', 'bpm'], 'kcal/gün': ['kcal/day', 'kcal/day'], 'g/gün': ['g/day', 'g/day'], 'ml/gün': ['ml/day', 'ml/day'], 'kg/hafta': ['kg/week', 'kg/week'],
    'adım': ['step', 'steps'], 'gün': ['day', 'days'], 'hafta': ['week', 'weeks'], 'ay': ['month', 'months'], 'yıl': ['year', 'years'], 'yaş': ['years old', 'years old'], 'gece': ['night', 'nights'],
    'saat': ['hour', 'hours'], 'sa': ['h', 'h'], 'dakika': ['minute', 'minutes'], 'dk': ['min', 'min'], 'saniye': ['second', 'seconds'], 'sn': ['s', 's'],
    'öğün': ['meal', 'meals'], 'porsiyon': ['serving', 'servings'], 'bardak': ['glass', 'glasses'], 'su bardağı': ['cup', 'cups'], 'çay bardağı': ['tea glass', 'tea glasses'], 'fincan': ['cup', 'cups'],
    'kişi': ['person', 'people'], 'kez': ['time', 'times'], 'kere': ['time', 'times'], 'defa': ['time', 'times'],
    'tarif': ['recipe', 'recipes'], 'program': ['program', 'programs'], 'besin': ['food', 'foods'], 'yemek': ['dish', 'dishes'], 'öğe': ['item', 'items'], 'kalem': ['item', 'items'], 'ürün': ['product', 'products'],
    'kayıt': ['entry', 'entries'], 'sonuç': ['result', 'results'], 'yorum': ['review', 'reviews'], 'değerlendirme': ['review', 'reviews'], 'puan': ['point', 'points'], 'rozet': ['badge', 'badges'],
    'seçenek': ['option', 'options'], 'soru': ['question', 'questions'], 'yazı': ['article', 'articles'], 'makale': ['article', 'articles'], 'rehber': ['guide', 'guides'], 'ipucu': ['tip', 'tips'],
    'diyetisyen': ['dietitian', 'dietitians'], 'uzman': ['expert', 'experts'], 'mesaj': ['message', 'messages'], 'bildirim': ['notification', 'notifications'], 'görüşme': ['session', 'sessions'], 'seans': ['session', 'sessions'],
    'üye': ['member', 'members'], 'katılımcı': ['participant', 'participants'], 'mekan': ['venue', 'venues'], 'mekân': ['venue', 'venues'], 'test': ['test', 'tests'], 'hesaplayıcı': ['calculator', 'calculators'], 'filtre': ['filter', 'filters'],
    'fotoğraf': ['photo', 'photos'], 'tabak': ['plate', 'plates'], 'kase': ['bowl', 'bowls'], 'kupa': ['cup', 'cups'], 'kepçe': ['ladle', 'ladles'], 'dilim': ['slice', 'slices'], 'adet': ['piece', 'pieces'], 'avuç': ['handful', 'handfuls'],
    'yemek kaşığı': ['tbsp', 'tbsp'], 'tatlı kaşığı': ['dessert spoon', 'dessert spoons'], 'çay kaşığı': ['tsp', 'tsp'], 'paket': ['package', 'packages'], 'cihaz': ['device', 'devices'], 'oturum': ['session', 'sessions'],
    'karakter': ['character', 'characters'], 'hak': ['credit', 'credits'], 'tekrar': ['rep', 'reps'], 'set': ['set', 'sets'], 'gün önce': ['day ago', 'days ago'], 'hafta önce': ['week ago', 'weeks ago'], 'ay önce': ['month ago', 'months ago'], 'yıl önce': ['year ago', 'years ago'],
    'dk önce': ['min ago', 'min ago'], 'sa önce': ['h ago', 'h ago'], 'saat önce': ['hour ago', 'hours ago'], 'dakika önce': ['minute ago', 'minutes ago'], 'sn önce': ['s ago', 's ago'],
    'gün sonra': ['day later', 'days later'], 'gün kaldı': ['day left', 'days left'], 'saat kaldı': ['hour left', 'hours left'], 'dk kaldı': ['min left', 'min left'], 'hafta kaldı': ['week left', 'weeks left'],
    'gün seri': ['-day streak', '-day streak'], 'günlük seri': ['-day streak', '-day streak'],
    'bölüm': ['section', 'sections']
  };
  const SIFAT = {'günlük': 'day', 'haftalık': 'week', 'aylık': 'month', 'yıllık': 'year', 'saatlik': 'hour', 'dakikalık': 'minute', 'öğünlük': 'meal', 'kişilik': 'serving', 'porsiyonluk': 'serving', 'bardaklık': 'glass', 'kiloluk': 'kg', 'gramlık': 'g', 'kalorilik': 'calorie', 'adımlık': 'step'};
  const SAYI = '[~≈+±−-]?\\s?(?:\\d+(?:[.,]\\d+)*|[½¼¾⅓⅔])(?:[½¼¾])?(?:\\s?[-–]\\s?(?:\\d+(?:[.,]\\d+)*|[½¼¾]))?';
  const birimRe = new RegExp(`^(${SAYI})\\s?(${alt(Object.keys(B).map(k => k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')))})$`, 'u');
  const sifatRe = new RegExp(`^(${SAYI})\\s?(${alt(Object.keys(SIFAT))})$`, 'u');
  const tekil = n => /^[~≈+]?\s?1$/.test(n.trim()) || /^[½¼¾⅓⅔]$/.test(n.trim());
  const birimEN = (n, b, Y) => { const [t, c] = B[b]; const e = tekil(n) ? t : c; const ns = Y.sayi(n.replace(/\s+/g, '')); return e.startsWith('-') ? ns + e : `${ns} ${e}`; };

  // ---------------------------------------------------------------- Genel kalıplar (çekirdek: grup kalıplarından sonra denenir)
  C.kalip([
    // sayı + birim
    [birimRe, (m, Y) => birimEN(m[1], m[2], Y)],
    [sifatRe, (m, Y) => `${Y.sayi(m[1].replace(/\s+/g, ''))}-${SIFAT[m[2]]}`],
    [/^\*\*([^*]+)\*\* ?(kcal|g|kg|ml|L|dk|sa|gün|adım|öğün|porsiyon|bardak|kişi|TL)$/u, (m, Y) => { const r = Y.alt(`${m[1]} ${m[2]}`); const s = Y.sayi(m[1]); return `**${s}**${r.slice(s.length)}`; }],
    // süre
    [/^(\d+) ?sa(?:at)? (\d+) ?dk$/u, '{1} h {2} min'],
    [/^(\d+) saat (\d+) dakika$/u, (m) => `${m[1]} ${m[1] === '1' ? 'hour' : 'hours'} ${m[2]} ${m[2] === '1' ? 'minute' : 'minutes'}`],
    [/^(\d+) ?sa(?:at)? (\d+) ?dk önce$/u, '{1} h {2} min ago'],
    [/^(\d+) gün (\d+) saat$/u, (m) => `${m[1]} ${m[1] === '1' ? 'day' : 'days'} ${m[2]} ${m[2] === '1' ? 'hour' : 'hours'}`],
    // göreli zaman ve kalan
    [/^(\d.*) önce$/u, '{} ago'],
    [/^(\d.*) sonra$/u, 'in {}'],
    [/^(\d.*) kaldı$/u, '{} left'],
    [/^(\d.*) içinde$/u, 'within {}'],
    [/^(\d.*) boyunca$/u, 'for {}'],
    [/^(\d.*) üstünde$/u, '{} over'],
    [/^(\d.*) altında$/u, '{} under'],
    [/^Son (\d.+)$/u, 'Last {}'],
    [/^Her (\d.+)$/u, 'Every {}'],
    [/^Günde (\d.+)$/u, '{} a day'],
    [/^Haftada (\d.+)$/u, '{} a week'],
    [/^(\d.+) \/ gün$/u, '{} / day'],
    // sıra sayısı
    [/^(\d+)\. gün$/u, 'Day {1}'], [/^(\d+)\. Gün$/u, 'Day {1}'], [/^(\d+)\. hafta$/u, 'Week {1}'], [/^(\d+)\. Hafta$/u, 'Week {1}'], [/^(\d+)\. ay$/u, 'Month {1}'],
    [/^(\d+)\. adım$/u, 'Step {1}'], [/^(\d+)\. öğün$/u, 'Meal {1}'], [/^(\d+)\. sıra$/u, 'No. {1}'], [/^(\d+)\. soru$/u, 'Question {1}'],
    [/^Gün (\d+)$/u, 'Day {1}'], [/^Hafta (\d+)$/u, 'Week {1}'], [/^Soru (\d+)$/u, 'Question {1}'],
    [/^Adım (\d+) ?\/ ?(\d+)$/u, 'Step {1} of {2}'], [/^(\d+) ?\/ ?(\d+)\. adım$/u, 'Step {1} of {2}'], [/^Sayfa (\d+)$/u, 'Page {1}'], [/^Sayfa (\d+) ?\/ ?(\d+)$/u, 'Page {1} of {2}'],
    [/^(\d+)\. gün · (.+)$/u, 'Day {1} · {2}'],
    // tarih ve saat
    [new RegExp(`^(?:(${GUNRE}),? )?(\\d{1,2}) (${AYRE})(?: (\\d{4}))?(?:,? (${GUNRE}))?(?:,? (?:saat )?(\\d{1,2})[.:](\\d{2}))?$`, 'u'),
      m => { const g = m[1] || m[5]; let s = `${ayK(m[3])} ${+m[2]}`; if (m[4]) s += `, ${m[4]}`; if (g) s = `${sozGun[g]}, ${s}`; if (m[6]) s += `, ${saat(m[6], m[7])}`; return s; }],
    [new RegExp(`^(\\d{1,2}) ?[-–] ?(\\d{1,2}) (${AYRE})(?: (\\d{4}))?$`, 'u'), m => `${ayK(m[3])} ${+m[1]}–${+m[2]}${m[4] ? ', ' + m[4] : ''}`],
    [new RegExp(`^(${AYRE}) (\\d{4})$`, 'u'), m => `${AY_EN[AY.indexOf(m[1]) >= 0 ? AY.indexOf(m[1]) : AY_ENK.indexOf(ayK(m[1]))] || ayK(m[1])} ${m[2]}`],
    [new RegExp(`^(Bugün|Dün|Yarın|bugün|dün|yarın|${GUNRE}),? (?:saat )?(\\d{1,2})[.:](\\d{2})$`, 'u'), m => `${GORELI[m[1]] || sozGun[m[1]]}, ${saat(m[2], m[3])}`],
    [new RegExp(`^(Bugün|Dün|Yarın|bugün|dün|yarın),? (\\d{1,2} (?:${AYRE})(?: \\d{4})?)$`, 'u'), (m, Y) => `${GORELI[m[1]]}, ${Y.alt(m[2])}`],
    [/^(?:[Ss]aat )(\d{1,2})[.:](\d{2})$/u, m => `at ${saat(m[1], m[2])}`],
    [/^(?:[Ss]aat )(\d{1,2})[.:](\d{2}) ?[-–] ?(\d{1,2})[.:](\d{2})$/u, m => `${saat(m[1], m[2])}–${saat(m[3], m[4])}`],
    [/^(\d{1,2})[.:](\d{2})’?[’']?(?:e|a|ye|ya) kadar$/u, m => `until ${saat(m[1], m[2])}`],
    [/^(\d{1,2})[.:](\d{2})’?[’']?(?:de|da|te|ta)$/u, m => `at ${saat(m[1], m[2])}`],
    [/^(\d{1,2})[.:](\d{2}) ?[-–] ?(\d{1,2})[.:](\d{2}) arasında (.+)$/u, (m, Y) => `${Y.cevir(m[5]) ?? m[5]} between ${saat(m[1], m[2])} and ${saat(m[3], m[4])}`],
    [/^Son eşitleme (.+)$/u, 'Last synced {}'],
    [/^Güncelleme: (.+)$/u, 'Updated: {}'],
    [/^Son güncelleme:? (.+)$/u, 'Last updated: {}'],
    // unvan: Uzm. Dyt. → Spec. Dt., Dyt. → Dt. (ad olduğu gibi kalır)
    [/^Uzm\. Dyt\. (.+)$/u, 'Spec. Dt. {}'],
    [/^Dyt\. (.+)$/u, 'Dt. {}'],
    [/^Prof\. Dr\. (.+)$/u, 'Prof. Dr. {}'],
    [/^Doç\. Dr\. (.+)$/u, 'Assoc. Prof. {}'],
    // yüzde
    [/^%(\d[\d.,]*) (.+)$/u, (m, Y) => { const t = Y.cevir(m[2]); return t == null ? null : `${Y.sayi(m[1])}% ${t}`; }],
    // dd-gosterge öğün kartı alt satırı: ilk 3 ad + kalan sayısı ("Barbunya, Hindi Göğsü, Ispanak +4"); adlar bileşik olarak çevrilir
    [/^(.*\p{L}.*?) \+(\d+)$/u, (m, Y) => { const t = Y.cevir(m[1]); return t == null ? null : `${t} +${m[2]}`; }],
    // dd-gosterge dengeSatirlar ilerleme etiketi: "Sebze: 20 / 30" (ad: puan / en çok)
    [/^([^:]*\p{L}[^:]*): (\d+(?:[.,]\d+)?) \/ (\d+(?:[.,]\d+)?)$/u, (m, Y) => { const t = Y.cevir(m[1]); return t == null ? null : `${t}: ${Y.sayi(m[2])} / ${Y.sayi(m[3])}`; }]
  ], {cekirdek: true});

  // ---------------------------------------------------------------- Kanon şablon metinleri (kalıp)
  C.kalip([
    // dd-ui
    ['{} eklendi: **{#} kcal**', 'Added to {1}: **{2} kcal**'],
    ['Öğüne eklendi: **{#} kcal**', 'Added to meal: **{} kcal**'],
    ['Tabağım · 1 öğe', 'My Plate · 1 item'],
    ['Tabağım · {#} öğe', 'My Plate · {} items'],
        ['**{}** için bir şey bulamadık. Daha kısa yazmayı dene.', 'Nothing found for **{}**. Try a shorter search.'],
    ['Bu öğünle kalan **{#} kcal**', 'Left after this meal **{} kcal**'],
    ['Bu öğünle hedefin **{#} kcal üstünde**', 'This meal puts you **{} kcal over** your goal'],
    // dd-kalip
    ['Filtrele, {#} filtre etkin', 'Filter, {} active'],
    [/^\*\*([\d.,]+) (.+?)\*\* bulundu$/u, (m, Y) => { const t = Y.alt(`${m[1]} ${m[2]}`); return t == null || t === `${m[1]} ${m[2]}` ? null : `**${t}** found`; }],
    ['1 seçenek daha', '1 more option'],
    ['{#} seçenek daha', '{} more options'],
        // dd-kartlar
    ['{#} gün, günde {#} öğün', '{1} days, {2} meals a day'],
    // dd-cizici
    ['Adım {#} / {#}', 'Step {1} of {2}'],
    ['1 yıldız, {}', '1 star, {}'],
    ['{#} yıldız, {}', '{1} stars, {2}'],
        ['{} ile açılır', 'Unlocks with {}'],
    ['Bu bölüm **{}** üyelikte. {}', 'This section is part of **{1}**. {2}'],
    ['Bu bölüm **{}** üyelikte.', 'This section is part of **{}**.'],
    ['{} ile gelenler', 'What you get with {}'],
    ['{}’ya geç · {#} TL/ay', 'Upgrade to {1} · {2} TL/month'],
    ['{}’ya geç', 'Upgrade to {}'],
    ['{} ile paylaş', 'Share via {}'],
    ['“{}” bölümünü paylaş', 'Share the “{}” section'],
    ['{} profilini gör', 'View {}’s profile'],
    ['{} profili', '{}’s profile'],
    ['{#} değerlendirme', '{} reviews'],
    ['{} ile devam et', 'Continue with {}'],
    // dd-gosterge
    ['Hedef {#} kcal, alınan {#} kcal, kalan {#} kcal', 'Goal {1} kcal, eaten {2} kcal, {3} kcal left'],
    ['Hedef {#} kcal, alınan {#} kcal, hedefin üstünde {#} kcal', 'Goal {1} kcal, eaten {2} kcal, {3} kcal over goal'],
    ['**{#}** / {#} g', '**{1}** / {2} g'],
    ['Geçen süre · %{#}', 'Elapsed · {}%'],
    ['Hedef {#} saat', 'Goal {} hours'],
    ['Denge Skoru {#} / 100', 'Balance Score {} / 100'],
    ['Denge Skoru {#} / 100, {}', 'Balance Score {1} / 100, {2}'],
    ['Hedef {}', 'Goal {}'],
    ['{}’e kadar', 'until {}'], ['{}’a kadar', 'until {}'], ['{}’ye kadar', 'until {}'], ['{}’ya kadar', 'until {}'],
    ['Yenilen: **{#} kcal**', 'Eaten: **{} kcal**'],
    ['Hedef: {#} kcal', 'Goal: {} kcal'],
    ['Planlı · {#} kcal', 'Planned · {} kcal'],
    ['Hedef {#} kcal', 'Goal {} kcal'],
    ['{}: plana göre', '{}: vs. plan'],
    ['{} ekle', 'Add {}'],
    ['{} · Güven %{#}', '{1} · Confidence {2}%'],
    ['1 bardak kaldı', '1 glass left'], ['{#} bardak kaldı', '{} glasses left'],
    ['{#} bardaklık hedef', '{}-glass goal'],
    ['**Su hatırlatması** {}', '**Water reminder** {}'],
    ['{}: kazanıldı', '{}: earned'], ['{}: kazanılmadı', '{}: not earned'], ['{}: ilerleme {#} / {#}', '{1}: progress {2} / {3}'],
    ['ilerleme {#} / {#}', 'progress {1} / {2}'],
    ['Kilit ekranı önizlemesi: {}. {}', 'Lock screen preview: {1}. {2}'],
    ['Sıradaki {}', 'Next {}'],
    ['{} arasında hatırlatma gelmez.', 'No reminders between {}.'],
    ['1 su bardağı ({#} ml) içmeye ne dersin?', 'How about a glass of water ({} ml)?'],
    ['{} yüzde {#}-{#}', '{1} {2}–{3}%'],
    ['{} yüzde {#}', '{1} {2}%'],
    ['İdeal tabak: {}', 'Ideal plate: {}'],
    ['{}. Denge puanı {#} / 100', '{1}. Balance score {2} / 100'],
    ['ideal %{#}-{#}', 'ideal {1}–{2}%'],
    ['· **{#} kcal**', '· **{} kcal**'],
    ['{#} g · {#} kcal', '{1} g · {2} kcal'],
    ['{} düzelt', 'Edit {}'],
    ['Tabağımı göster: {#} öğe, {#} kcal', 'Show my plate: {1} items, {2} kcal'],
    ['Tabağımı aç: {#} öğe, {#} kcal', 'Open my plate: {1} items, {2} kcal'],
    ['**≈ {#} kcal**', '**≈ {} kcal**'],
    ['{#} g protein', '{} g protein'],
    ['Referans {}', 'Reference {}'],
    ['{#} görüşme · {}', '{1} sessions · {2}'],
    ['{} kaldır', 'Remove {}'],
    ['{}: Düzenle', '{}: Edit'],
    ['Sana uyumu %{#}', '{}% match for you'],
    // dd-takvim
    ['{}, bugün', '{}, today'],
    ['{}, {#} kayıt', '{1}, {2} entries'],
    ['{}, seçilemez', '{}, unavailable'],
    ['{#} ayları', 'Months of {}'],
    ['{} — ay seç', '{} — pick a month'],
    ['{} — ay ve yıl seç', '{} — pick month and year'],
    ['{} — bitiş gününü seç', '{} — pick an end date'],
    // dd-ogun
    ['{} · {#} kcal', '{1} · {2} kcal'],
    ['Bu öğüne yaklaşık {#} kcal düşüyor. {}', 'About {1} kcal fits this meal. {2}'],
    ['Bu öğüne yaklaşık {#} kcal düşüyor.', 'About {} kcal fits this meal.'],
    ['Öğün zamanı: {}', 'Meal time: {}'],
    ['Denge Skoru {#} / 100 {}', 'Balance Score {1} / 100 {2}'],
    [/^(.+?) ([\d.,]+ ?(?:ml|g|kcal|kg|L|dk|adım))$/u, (m, Y) => { const t = Y.cevir(m[1]); return t == null ? null : `${t} ${Y.alt(m[2])}`; }],
    // dd-ogun-motor (öğün saat zinciri notları; parçalar + ile birleşir)
    [/^(.+?) \+ ([\d,]+) sa(?:, en geç (\d{1,2})[.:](\d{2}))?$/u, (m, Y) => { const t = Y.cevir(m[1]); return t == null ? null : `${t} + ${Y.sayi(m[2])} h${m[3] ? `, no later than ${saat(m[3], m[4])}` : ''}`; }],
    [/^(.+?) \+ ([\d,]+)–([\d,]+) sa$/u, (m, Y) => { const t = Y.cevir(m[1]); return t == null ? null : `${t} + ${Y.sayi(m[2])}–${Y.sayi(m[3])} h`; }],
    [/^(.+?) (\d{1,2})[.:](\d{2})’(?:da|de|ta|te) yendiği için kaydı\.$/u, (m, Y) => `Shifted because ${(Y.cevir(m[1]) ?? m[1]).toLowerCase()} was eaten at ${saat(m[2], m[3])}.`],
    [/^Yeme penceren (\d{1,2})[.:](\d{2})’(?:da|de|ta|te) kapanıyor; öğün pencere sonuna çekildi\.$/u, m => `Your eating window closes at ${saat(m[1], m[2])}; the meal was moved to the end of the window.`],
    [/^Yeme penceren (\d{1,2})[.:](\d{2})’(?:da|de|ta|te) açılıyor; öğün pencere başına çekildi\.$/u, m => `Your eating window opens at ${saat(m[1], m[2])}; the meal was moved to the start of the window.`],
    [/^Akşam en geç (\d{1,2})[.:](\d{2}); zincir daha geçe düştüğü için sınıra çekildi\.$/u, m => `Dinner no later than ${saat(m[1], m[2])}; moved to the limit because the schedule ran late.`],
    // dd-menu
    ['Dada Diet {}', 'Dada Diet {}'],
    ['{} tümü', '{}: see all'],
    ['Dil: **{}**', 'Language: **{}**'],
    ['**{}** bağlandı', '**{}** connected'],
    ['**{}** bağlantısı kapatıldı', '**{}** disconnected'],
    ['Profilim {}', 'My profile {}']
  ]);

  // ---------------------------------------------------------------- Kanon düz metinler
  C.ekle({
    // dd-tokens nav (ürün adları: STIL.md terim sözlüğü)
    'Bugün': 'Today', 'Oruç': 'Fasting', 'Ne Yedim?': 'What Did I Eat?', 'Akıllı Tabak': 'Smart Plate', 'Profil': 'Profile',
    // dd-ui
    'Bugün’e dön': 'Back to Today', 'Tabakların burada birikir': 'Your plates collect here',
    'Çektiğin tabakları **görsel arşivinde** saklamak için giriş yap.': 'Sign in to keep the plates you snap in your **photo archive**.',
    'Sağlık dosyan': 'Your health file', 'Geçmiş günlerin **trendini** görmek için ücretsiz profil oluştur.': 'Create a free profile to see the **trend** of past days.',
    'Profilin': 'Your profile', 'Hedeflerini ve **verilerini** korumak için ücretsiz profil oluştur.': 'Create a free profile to protect your goals and **data**.',
    'Diyetisyeninle yazış': 'Message your dietitian', 'Diyetisyeninle **doğrudan iletişim** kurmak için kaydol.': 'Sign up to **talk directly** with your dietitian.',
    'Öğün hatırlatıcın': 'Your meal reminder', 'Öğün saatlerini kurup **zamanında hatırlatma** almak için giriş yap.': 'Sign in to set your meal times and get **reminders on time**.',
    'Tercihlerin': 'Your preferences', 'Alerjen ve sevmediklerini **hesabına kaydetmek** için giriş yap.': 'Sign in to **save your allergens and dislikes** to your account.',
    'Veri izinlerin': 'Your data permissions', 'Sağlık verilerine verdiğin izinleri **yönetmek** için giriş yap.': 'Sign in to **manage** the permissions you gave for your health data.',
    'Programların': 'Your programs', 'Başladığın programları **her cihazda** sürdürmek için giriş yap.': 'Sign in to continue your programs **on every device**.',
    'Kaydettiklerin': 'Your saved items', 'Beğendiğin program, besin ve yazıları **bir arada** tutmak için giriş yap.': 'Sign in to keep the programs, foods and articles you like **in one place**.',
    'Rozetlerin': 'Your badges', 'Kayıt tuttukça kazandığın **rozetleri** görmek için giriş yap.': 'Sign in to see the **badges** you earn as you log.',
    'Haftalık menün': 'Your weekly menu', 'Diyetisyeninin hazırladığı **haftalık menüyü** görmek için giriş yap.': 'Sign in to see the **weekly menu** your dietitian prepared.',
    'Beslenme planın': 'Your nutrition plan', 'Sana özel **beslenme planını** görmek için giriş yap.': 'Sign in to see your **personal nutrition plan**.',
    'Destek grupları': 'Support groups', 'Gruplara katılıp **deneyim paylaşmak** için giriş yap.': 'Sign in to join groups and **share experiences**.',
    'Paketlerin': 'Your packages', 'Üyelik ve diyetisyen **paketlerini** yönetmek için giriş yap.': 'Sign in to manage your membership and dietitian **packages**.',
    'Ödemelerin': 'Your payments', 'Ödeme geçmişini ve **faturalarını** görmek için giriş yap.': 'Sign in to see your payment history and **invoices**.',
    'Bildirimlerin': 'Your notifications', 'Hatırlatmaları ve **diyetisyen mesajlarını** almak için giriş yap.': 'Sign in to get reminders and **messages from your dietitian**.',
    'Apple ile devam et': 'Continue with Apple', 'Google ile devam et': 'Continue with Google', 'E-posta ile devam et': 'Continue with email',
    'Verilerin hesabına geçsin mi?': 'Move your data to your account?', 'Taslak metin · Hukuk onayı bekliyor': 'Draft text · Pending legal review',
    'Bu cihaza girdiğin **su, duygu, öğün ve tabak fotoğrafları** sağlık verisi sayılır. Hesabına aktarılması için **açık rızan** gerekir. Rıza vermezsen hesabın açılır, veriler yalnız bu cihazda kalır.':
      'The **water, mood, meal and plate photos** you entered on this device count as health data. Moving them to your account needs your **explicit consent**. Without consent your account is still created and the data stays on this device only.',
    'Açık rıza veriyorum, aktar': 'I give explicit consent, move it', 'Aktarma, cihazda kalsın': 'Don’t move, keep it on this device',
    'Bugünkü kayıtların **hesabına aktarıldı**': 'Today’s entries were **moved to your account**', 'Hesabın açıldı, kayıtların **bu cihazda kaldı**': 'Your account is ready, your entries **stayed on this device**',
    'Verilerini koru': 'Protect your data', 'Verilerini ve çektiğin tabağı buluta yedeklemek için **10 saniyede** üye ol.': 'Sign up in **10 seconds** to back up your data and plate photos to the cloud.',
    'Şimdi değil': 'Not now', 'Tekrar dene': 'Try again', 'Çevrimdışısın': 'You’re offline', 'Sayfa': 'Page', 'Kapat': 'Close', 'İptal': 'Cancel', 'Tamam': 'OK',
    'Kahvaltı': 'Breakfast', 'Öğle': 'Lunch', 'Ara': 'Search', 'Akşam': 'Dinner', 'Ara öğün': 'Snack', 'Ara Öğün': 'Snack', 'Öğle yemeği': 'Lunch', 'Öğle Yemeği': 'Lunch', 'Akşam yemeği': 'Dinner', 'Akşam Yemeği': 'Dinner', 'İkindi': 'Afternoon snack', 'Gece': 'Late snack',
    'Kahvaltıya': 'Breakfast', 'Öğle yemeğine': 'Lunch', 'Ara öğüne': 'Snack', 'Akşam yemeğine': 'Dinner', 'Öğüne': 'Meal',
    'Tabaklarım': 'My Plates', 'Öğünü gör': 'View meal', 'Tabağım': 'My Plate', 'Bu öğünle hedefin': 'This meal puts you', 'Bu öğünle kalan': 'Left after this meal', 'üstünde': 'over',
    'Öğün': 'Meal', 'Öğüne ekle': 'Add to meal', 'Toplam': 'Total', 'Yenileniyor': 'Refreshing', 'Güncellendi': 'Updated',
    '1 su bardağı ekle': 'Add 1 glass', '1 su bardağı geri al': 'Undo 1 glass', 'Flaş açık': 'Flash on', 'Flaş kapalı': 'Flash off', 'Kamera çevrildi': 'Camera flipped', 'Onayla': 'Confirm', 'geri al': 'undo', 'ekle': 'add',
    'Hızlı işlem': 'Quick actions', 'Tabak çek': 'Snap a plate', 'Fotoğraftan öğün taslağı': 'Meal draft from a photo', 'Barkod tara': 'Scan barcode', 'İçerik analizi': 'Ingredient analysis',
    'Sesle anlat': 'Tell by voice', 'Ne yediğini söyle': 'Say what you ate', 'Oruç & Saatler': 'Fasting & Times', 'Oruç sayacına git': 'Go to fasting timer',
    'Sil': 'Delete', 'Temizle': 'Clear', 'Son aramalar': 'Recent searches', 'Sonuç yok': 'No results',
    // dd-kalip
    'Öneriler, yatay kaydır': 'Suggestions, scroll sideways', 'Öne çıkanlar': 'Featured', 'Filtrele': 'Filter', 'sonuç': 'results', 'Sırala': 'Sort', 'Görünüm': 'View', 'Izgara': 'Grid', 'Liste': 'List',
    'Sayfalar': 'Pages', 'Sıralama': 'Sort by', 'Sonuçları göster': 'Show results', 'Seçtiğin filtreler burada görünür': 'Your selected filters appear here', 'Daha az göster': 'Show less',
    'Özellikler': 'Features', 'Devamını oku': 'Read more', 'Geç': 'Skip', 'Seç': 'Select', 'bulundu': 'found',
    // dd-kartlar
    'Kaydet': 'Save', 'Kaydedildi': 'Saved', 'Kayıt kaldırıldı': 'Removed from saved',
    // dd-cizici
    'Taslak': 'Draft', 'Planlı': 'Planned', 'Tamamlandı': 'Completed', 'Aktif': 'Active', 'Bekliyor': 'Pending', 'İptal edildi': 'Canceled', 'Başarısız': 'Failed',
    'İlerleme': 'Progress', 'Şifreyi göster': 'Show password', 'Şifreyi gizle': 'Hide password', 'Sesle ara': 'Search by voice', 'Azalt': 'Decrease', 'Artır': 'Increase',
    'Ek dosya': 'Attachment', 'Dosya seç': 'Choose file', 'Birim': 'Unit',
    'Çok kötü': 'Very bad', 'Kötü': 'Bad', 'İdare eder': 'Okay', 'İyi': 'Good', 'Harika': 'Great', 'Puanın': 'Your rating',
    'Telefon': 'Phone', 'Ülke kodu — şu an Türkiye +90': 'Country code — currently Türkiye +90', 'Dada Diet ana sayfa': 'Dada Diet home',
    'Menü': 'Menu', 'Bildirimler': 'Notifications', 'Mesajlar': 'Messages', 'Geri': 'Back', 'Alt menü': 'Bottom menu',
    'Bağlantı yok, kayıtlar bu cihazda duruyor': 'No connection, your entries are kept on this device', 'İpuçları': 'Tips', 'Belki bunlardan biri?': 'Maybe one of these?',
    'Bağlantı yok': 'No connection', 'İnternet bağlantını kontrol edip **tekrar dene**.': 'Check your internet connection and **try again**.',
    'Kontrol edebileceklerin': 'Things to check', 'Wi-Fi ya da mobil veri': 'Wi-Fi or mobile data', 'Bağlantının açık olduğundan emin ol.': 'Make sure your connection is on.',
    'Uçak modu': 'Airplane mode', 'Açıksa kapat.': 'Turn it off if it’s on.', 'Yeniden dene': 'Retry', 'Bağlantı gelince ekran kaldığı yerden açılır.': 'When you’re back online, the screen picks up where it left off.',
    'Bir şeyler ters gitti': 'Something went wrong', 'Beklenmedik bir hata oluştu. **Biraz sonra** tekrar dene.': 'An unexpected error occurred. Try again **in a moment**.',
    'Sunucuya ulaşamadık': 'We couldn’t reach the server', 'Sorun bizde, **kayıtların güvende**. Birkaç dakika sonra tekrar dene.': 'The problem is on our side, **your entries are safe**. Try again in a few minutes.',
    'Bu sırada': 'Meanwhile', 'Kayıtların cihazında': 'Your entries are on your device', 'Bağlantı düzelince kendiliğinden eşitlenir.': 'They sync automatically when the connection is back.',
    'Yanıt gecikti': 'Response timed out', 'Sunucu zamanında yanıt vermedi. **Tekrar dene.**': 'The server didn’t respond in time. **Try again.**',
    'Bu sayfa burada değil': 'This page isn’t here', 'Bağlantı eskimiş olabilir. **Bugün’e dönüp** oradan devam edebilirsin.': 'The link may be outdated. **Go back to Today** and continue from there.',
    'Dada Diet Pro': 'Dada Diet Pro', 'Önce giriş yap': 'Sign in first', 'Üye ol': 'Sign up', 'Giriş yap': 'Sign in', 'Giriş yapınca': 'Once you sign in',
    'Bu bölüm **hesabına bağlı**. Giriş yapınca kayıtların her cihazda seninle olur.': 'This section is **tied to your account**. Sign in and your entries go with you on every device.',
    'Ayarları aç': 'Open settings', 'İzin ver': 'Allow', 'Tümü': 'All', 'Yeni': 'New',
    'Henüz yorum yapılmamış. İlk yorumu sen yaz.': 'No reviews yet. Be the first to write one.', 'Yorumlar': 'Reviews',
    'E-posta': 'Email', 'Kopyala': 'Copy', 'Paylaşım bağlantısı': 'Share link', 'Diğer uygulamalar': 'Other apps', 'Paylaş': 'Share', 'Paylaşım kanalları': 'Share options',
    'Kopyalandı': 'Copied', 'Bağlantı kopyalandı': 'Link copied', 'Bağlantıyı seçip kopyalayabilirsin': 'You can select and copy the link', 'Videoyu oynat': 'Play video',
    'Atla': 'Skip', 'Devam': 'Continue',
    'Kilo Yönetimi': 'Weight Management', 'Sporcu Beslenmesi': 'Sports Nutrition', 'Gebelik & Emzirme': 'Pregnancy & Breastfeeding', 'Geriatri Beslenmesi': 'Geriatric Nutrition',
    'Hormonal Denge & PCOS': 'Hormonal Balance & PCOS', 'Bağırsak Sağlığı': 'Gut Health', 'Çocuk & Ergen Beslenmesi': 'Child & Teen Nutrition', 'Klinik / Hastalık Beslenmesi': 'Clinical / Medical Nutrition',
    'Vejetaryen & Vegan': 'Vegetarian & Vegan', 'İnsülin Direnci & Diyabet': 'Insulin Resistance & Diabetes', 'Yeme Davranışı': 'Eating Behavior', 'Onkoloji Beslenmesi': 'Oncology Nutrition',
    'Online, yüz yüze': 'Online, in person', 'Onaylı': 'Verified', 'Doğrulandı': 'Verified', 'Profili gör': 'View profile', 'Yükleniyor': 'Loading',
    // dd-menu
    'Hesabım': 'My Account', 'Programlarım': 'My Programs', 'Diyetisyenim': 'My Dietitian', 'Mesajlarım': 'My Messages', 'Veri İzinlerim': 'My Data Permissions', 'Rozetlerim': 'My Badges',
    'Meydan Okumalar': 'Challenges', 'Tercihlerim': 'My Preferences', 'Öğün Saatlerim': 'My Meal Times', 'Paketlerim': 'My Packages', 'Ödemelerim': 'My Payments', 'Hesap Ayarları': 'Account Settings',
    'Bağlı Uygulamalar': 'Connected Apps', 'Çözüm Merkezi': 'Help Center', 'Çıkış': 'Sign out', 'Ana Sayfa': 'Home', 'Sağlık Araçları': 'Health Tools', 'Bana Uygun Olanı Bul': 'Find What Suits Me',
    'Hesaplayıcılar': 'Calculators', 'Sağlık Testleri': 'Health Tests', 'Akıllı Tabak ve Değişim': 'Smart Plate & Swaps', 'Aralıklı Oruç Rehberi': 'Intermittent Fasting Guide', 'Etiket Okuma': 'Label Reading',
    'Beslenme': 'Nutrition', 'Besin Kütüphanesi': 'Food Library', 'Besin Karşılaştır': 'Compare Foods', 'Kaç Kalori?': 'How Many Calories?', 'Beslenme Rehberi': 'Nutrition Guide',
    'İpuçları & Püf Noktaları': 'Tips & Tricks', 'Dışarıda Ne Yesem?': 'Eating Out', 'Programlar': 'Programs', 'Tüm Programlar': 'All Programs', 'Program Bul': 'Program Finder',
    'Hedefe Göre': 'By Goal', 'Yaşam Biçimine Göre': 'By Lifestyle', 'Beslenme Tercihine Göre': 'By Diet Preference', 'İhtiyacına Göre': 'By Need', 'Süreye Göre': 'By Duration',
    'Diyetisyenler': 'Dietitians', 'Diyetisyen Bul': 'Find a Dietitian', 'Nasıl Çalışır?': 'How It Works', 'Uzmanla Çalışma Rehberi': 'Working with an Expert', 'Sağlık Bilgilendirmesi': 'Health Disclaimer',
    'Diyetisyen Ol': 'Become a Dietitian', 'Görüş Bildir': 'Send Feedback', 'Beslenme Planım': 'My Nutrition Plan', 'Sağlık Dosyam': 'My Health File', 'Alışveriş Listem': 'My Shopping List', 'Kaydettiklerim': 'My Saved Items',
    'Hakkımızda': 'About Us', 'Editoryal Kurul': 'Editorial Board', 'Künye': 'Imprint', 'İletişim': 'Contact', 'Yasal Metinler': 'Legal', 'SSS': 'FAQ',
    'Giriş Yap': 'Sign In', 'Üye Ol': 'Sign Up', 'Merhaba': 'Hello', 'Verilerini korumak ve takip etmek için giriş yap.': 'Sign in to protect and track your data.', 'Profilim': 'My Profile',
    'Dil': 'Language', '**Profilin ve hedefin** bağladığın uygulamalarla eşitlenir. Sağlık verilerin eşitlenmez.': '**Your profile and goal** sync with the apps you connect. Your health data doesn’t sync.',
    'bağlandı': 'connected', 'bağlantısı kapatıldı': 'disconnected', 'Yakında': 'Coming soon', 'Çıkış yapılsın mı?': 'Sign out?',
    'Bu cihazdaki **kayıtların ve tercihlerin** silinir.': '**Your entries and preferences** on this device will be deleted.', 'Çıkış yap': 'Sign out', 'Vazgeç': 'Cancel',
    // dd-gosterge
    'hedefin üstünde': 'over goal', 'Hedefin üstünde': 'Over goal', 'Kalan': 'Left', 'Protein': 'Protein', 'Karbonhidrat': 'Carbs', 'Yağ': 'Fat', 'Lif': 'Fiber', 'Karb.': 'Carbs',
    'Oruçtasın': 'You’re fasting', 'Yeme penceresi açık': 'Eating window open', 'Hazır': 'Ready', 'Geçen süre': 'Elapsed', 'Toplam süre': 'Total time', 'Hedef': 'Goal', 'Fazları göster': 'Show phases',
    'Hazırlanıyor': 'Preparing', 'Grafik': 'Chart', 'Saat': 'Time', 'Plandan değiştirildi': 'Changed from plan', 'Atlandı': 'Skipped', 'Henüz kayıt yok': 'No entries yet',
    'Uydum': 'Followed', 'Değiştirdim': 'Changed', 'Atladım': 'Skipped', 'Değişti': 'Changed',
    'Fotoğraftan': 'From photo', 'Galeriden': 'From gallery', 'Sesle': 'By voice', 'Aramadan': 'From search', 'Barkoddan': 'From barcode', 'Elle': 'Manual',
    'Birkaç kelime ekle': 'Add a few words', 'Ne eklemek istersin?': 'What would you like to add?', 'Hazır öneriler': 'Quick suggestions', 'Miktar': 'Amount',
    'Hedefe ulaştın': 'Goal reached', 'Kayıtlar': 'Entries', 'Su': 'Water', 'kazanıldı': 'earned', 'kazanılmadı': 'not earned',
    'Saat başı hatırlat': 'Remind me every hour', 'Kapalı': 'Off', 'Açık': 'On', 'Başlangıç': 'Start', 'Bitiş': 'End', 'Su zamanı': 'Water time', 'Sessiz saatler': 'Quiet hours', 'Bildirim görünümü': 'How notifications look',
    'Bildirim önizlemesi': 'Notification preview',
    'açıldı': 'turned on', 'kapatıldı': 'turned off', 'Sebze': 'Vegetables', 'Sağlıklı yağ': 'Healthy fat', 'İdeal': 'Ideal', 'Az': 'Low', 'Biraz az': 'A bit low', 'Fazla': 'Too much', 'İdeal aralıkta': 'In the ideal range',
    'Duygu': 'Mood', 'İpucunu kapat': 'Dismiss tip', 'Kamera': 'Camera', 'Flaş aç / kapat': 'Flash on / off', 'Kamera açılıyor': 'Opening camera', 'Çerçevenin içine al': 'Fit it inside the frame',
    'Galeriden seç': 'Choose from gallery', 'Fotoğraf çek': 'Take photo', 'Kamera izni gerekli': 'Camera access needed',
    'Fotoğraf çekmek için **kamera izni** gerekir. **Galeriden de** seçebilirsin.': 'Taking photos needs **camera access**. You can also pick **from your gallery**.',
    'Kamera iznini açmak için': 'To turn on camera access', 'Ayarlar’ı aç': 'Open Settings', 'Ayarlar’da Dada Diet’i bul.': 'Find Dada Diet in Settings.', 'Kamerayı aç': 'Turn on Camera',
    'Kamera iznini “İzin ver” yap.': 'Set camera access to “Allow”.', 'Uygulamaya dön': 'Return to the app', 'Kamera kendiliğinden açılır.': 'The camera opens automatically.',
    'Test': 'Test', 'Sonuç': 'Result', 'Referans': 'Reference', 'Eminim': 'Sure', 'Büyük ihtimalle': 'Likely', 'Kontrol et': 'Check',
    'Tabağı küçült': 'Minimize plate', 'Çıkarmak için satırı sola kaydır': 'Swipe a row left to remove', 'Tabağın boş': 'Your plate is empty', 'Tabağını tanıyalım': 'Let’s identify your plate',
    'Besin ara': 'Search foods', 'Listeden seç': 'Pick from the list', 'Paketli ürün ekle': 'Add a packaged product', 'En uygun': 'Best match', 'Kalori': 'Calories', 'Duyduğum': 'What I heard',
    'Uçtan uca şifreli': 'End-to-end encrypted', 'Hazır mesajlar': 'Quick messages', 'Dosya ya da fotoğraf ekle': 'Add a file or photo', 'Mesaj yaz': 'Write a message', 'Sesli mesaj': 'Voice message', 'Gönder': 'Send',
    'gün': 'day', 'Şu an buradasın': 'You are here', 'Normal': 'Normal', 'Düşük': 'Low', 'Yüksek': 'High', 'Düzenle': 'Edit',
    'Bu dosyaya **yalnız sen ve diyetisyenin** erişebilir.': 'Only **you and your dietitian** can access this file.', 'Yolculuğun': 'Your journey',
    // dd-cizici DD.porsiyon: adımlayıcıya aria verilmediğinde etiket olarak ad (kimlik) düşer
    'ai-porsiyon-miktar': 'Portion amount', 'urun-porsiyon-miktar': 'Portion amount',
    // dd-takvim
    'Ay': 'Month', 'Hafta': 'Week', 'Takvim görünümü': 'Calendar view', 'Önceki yıl': 'Previous year', 'Sonraki yıl': 'Next year', 'Önceki hafta': 'Previous week', 'Sonraki hafta': 'Next week',
    'Önceki ay': 'Previous month', 'Sonraki ay': 'Next month', 'Hızlı seçim': 'Quick pick', 'Tarih seç': 'Pick a date', '— bitiş gününü seç': '— pick an end date', 'Başlangıç gününü seç': 'Pick a start date', 'Bir gün seç': 'Pick a day',
    // dd-ogun, dd-ogun-motor
    've diğerleri': 'and more', 'Bir meyve ya da bir kâse yoğurt, yanında bir avuç kuruyemiş.': 'A piece of fruit or a bowl of yogurt, with a handful of nuts.',
    'Tabağın yarısı sebze, çeyreği protein, çeyreği tam tahıl.': 'Half the plate vegetables, a quarter protein, a quarter whole grains.',
    'Hatırlatma sessiz saatlerine düşüyor; gönderilmez.': 'This reminder falls in your quiet hours; it won’t be sent.',
    'Sessiz saat yok; hatırlatma her saat gelir.': 'No quiet hours; you’ll get a reminder every hour.',
    'Ne yediğini fotoğraf, arama, barkod ya da sesle ekle; **hepsi burada birikir**.': 'Add what you ate by photo, search, barcode or voice; **it all collects here**.',
        'Çapa: diğer öğünler buna göre kurulur': 'Anchor: other meals are set around this one', 'Yeme penceren': 'Your eating window', 'Akşam en geç': 'Dinner at the latest',

    // ------------------------------------------------------------ Ortak arayüz sözcükleri (3+ dosyada geçen)
    'Geri al': 'Undo', 'Diyetisyen bul': 'Find a dietitian', 'Enerji': 'Energy', 'Orta': 'Medium', 'Genel bilgi': 'General information', 'Genel bilgi notu': 'General information note',
    'Kilo': 'Weight', 'Boy': 'Height', 'Yaş': 'Age', 'Bel': 'Waist', 'Cinsiyet': 'Sex', 'Kadın': 'Female', 'Erkek': 'Male', 'Yağ oranı': 'Body fat',
    'Devam et': 'Continue', 'Günlüğe ekle': 'Add to log', 'Porsiyon': 'Serving', 'Program': 'Program', 'Seçimlerin': 'Your choices', 'Seçimleri temizle': 'Clear choices',
    'İzin verme': 'Don’t allow', 'Sağlık dosyam': 'My health file', 'Kategori': 'Category', 'Önerilen': 'Recommended', 'Diyetisyen': 'Dietitian', 'Diyetisyenime sor': 'Ask my dietitian',
    'Diyetisyene danış': 'Ask a dietitian', 'Diyetisyenin': 'Your dietitian', 'Diyetisyenine not': 'Note to your dietitian', 'Henüz diyetisyenin yok': 'You don’t have a dietitian yet',
    'Öğün saatlerim': 'My meal times', 'Vegan': 'Vegan', 'Vejetaryen': 'Vegetarian', 'Glütensiz': 'Gluten-free', 'Laktozsuz': 'Lactose-free', 'Besin ekle': 'Add food', 'Besin': 'Food', 'Besinler': 'Foods',
    'Tarih': 'Date', 'Dengeli': 'Balanced', 'Çıkar': 'Remove', 'Tabağıma ekle': 'Add to my plate', 'Apple Health': 'Apple Health', 'Health Connect': 'Health Connect', 'Aç': 'Open',
    'A’dan Z’ye': 'A to Z', 'Uzmanım': 'My Expert', 'Ekle': 'Add', 'Adım': 'Steps', 'Uyku': 'Sleep', 'Süre': 'Duration',
    'Sık tüketmeye uygun değil': 'Not for frequent eating', 'İyi seçim': 'Good choice', 'Ölçülü tüket': 'Eat in moderation', 'Dışarıda ne yesem?': 'Eating out',
    'Yeniden çek': 'Retake', 'Küçük': 'Small', 'Rehber': 'Guide', 'Ücretsiz': 'Free', 'Beslenme tarzı': 'Eating style', 'Veri izinlerim': 'My data permissions', 'Ad': 'First name', 'Soyad': 'Last name',
    'Yok': 'None', 'Şeker': 'Sugar', 'Tuz': 'Salt', 'Yüksek protein': 'High protein', 'Düşük kalori': 'Low calorie', 'Lifli': 'High fiber', 'Kıyasla': 'Compare', 'Kaynak': 'Source', 'Kaynaklar': 'Sources', 'Konu': 'Topic',
    'Yedim': 'I ate it', 'Bu hafta': 'This week', 'Geçen hafta': 'Last week', 'Alınan': 'Eaten', 'Hedefine ulaştın': 'You reached your goal', 'Pencere süresi doldu': 'Window ended', 'Hedefin': 'Your goal',
    'Kilo vermek': 'Lose weight', 'Kilo almak': 'Gain weight', 'Kiloyu korumak': 'Maintain weight', 'İpucu': 'Tip', 'Bunlar da işine yarar': 'You might also like', 'Kolay': 'Easy', 'Zor': 'Hard', 'Hazırlık': 'Prep', 'Tercih': 'Preference',
    'Görüşme': 'Session', 'D vitamini': 'Vitamin D', 'Fotoğrafın sende kalır': 'Your photo stays with you', 'İzinsiz paylaşılmaz.': 'Never shared without your permission.', 'Elle ekle': 'Add manually',
    'Sebzeler': 'Vegetables', 'Değiştir': 'Change', 'Biyolojik fazlar': 'Biological phases', 'Bağlı uygulamalar': 'Connected apps', 'KVKK Aydınlatma Metni': 'KVKK Privacy Notice',
    'Sağlık Verisi Politikası': 'Health Data Policy', 'Kullanım Koşulları': 'Terms of Use', 'Gizlilik Politikası': 'Privacy Policy', 'Çerez Politikası': 'Cookie Policy', 'Çözüm merkezi': 'Help center', 'Görüş bildir': 'Send feedback',
    'Bildirim izni': 'Notification permission', 'Tüm yasal metinler': 'All legal documents', 'Yasal metinler': 'Legal documents', 'Geçerli bir e-posta adresi yaz': 'Enter a valid email address', 'Hepsi okundu': 'All read',
    'İki adımlı doğrulama': 'Two-step verification', 'Diğer': 'Other', 'Baştan': 'Start over', 'İçindekiler': 'Ingredients', 'Tabağını tara': 'Scan your plate', 'Tabağını çek': 'Snap your plate', 'varsayılan': 'default',
    'İçecek': 'Drink', 'Sebze Yemeği': 'Vegetable Dish', 'Salata': 'Salad', 'Çorba': 'Soup', 'Seçili': 'Selected', 'Kısayollar': 'Shortcuts', 'Bildirimlere izin ver': 'Allow notifications', 'Mesaj': 'Message',
    'Tabakların': 'Your plates', 'Bardak': 'Glass', 'yaş': 'years old', 'Android': 'Android', 'Okunur': 'Read', 'Yazılır': 'Write', 'Sağlık uygulaması': 'Health app', 'Ödeme sorunu': 'Payment issue',
    'İptal ve iade': 'Cancellation and refund', 'Başlık': 'Title', 'Bir konu seç.': 'Choose a topic.', 'Geçerli bir e‑posta adresi yaz (ad@site.com).': 'Enter a valid email address (name@site.com).',
    'Göndermek için onay kutusunu işaretle.': 'Tick the box to send.', 'Sık sorulanlar': 'FAQ', 'Şehir': 'City', 'Haftalık menü': 'Weekly menu', 'Su hedefi': 'Water goal',
    'Hareketsiz': 'Sedentary', 'Hafif aktif': 'Lightly active', 'Orta aktif': 'Moderately active', 'Çok aktif': 'Very active', 'Püf noktası': 'Pro tip', 'En çok okunan': 'Most read',
    'Fotoğraf, öğün, kalori ve notun': 'Your photo, meal, calories and note', 'Geçmiş': 'History', 'Sıradaki': 'Next', 'İlk öğün': 'First meal', 'Son öğün': 'Last meal', 'Tempo': 'Pace', 'Aktivite': 'Activity',
    'Alerjenler': 'Allergens', 'Paket': 'Package', 'Ölçüm': 'Measurement', 'Ölçüm ekle': 'Add measurement', 'azaldı': 'decreased', 'arttı': 'increased',
    'Gluten': 'Gluten', 'Kabuklu deniz ürünleri': 'Shellfish', 'Yumurta': 'Egg', 'Yer fıstığı': 'Peanut', 'Soya': 'Soy', 'Sert kabuklu yemişler': 'Tree nuts', 'Süt': 'Milk', 'Balık': 'Fish', 'Susam': 'Sesame',
    'Program bulunamadı': 'No programs found', 'Başla': 'Start', 'Bırak': 'Quit', 'İleri': 'Next', 'Orucu başlat': 'Start fast', 'Orucu bitir': 'End fast',
    'Tahlil sonucumu gönderiyorum.': 'I’m sending my lab results.', 'Testler': 'Tests', 'Paket seç': 'Choose a package', 'Online': 'Online', 'Yüz yüze': 'In person', 'Öğün Düzeni': 'Meal Schedule', 'Öğün düzeni': 'Meal schedule',
    'Atıştırmalık': 'Snack', 'Total kolesterol': 'Total cholesterol', 'Baklagiller': 'Legumes', 'Süt Ürünleri & Yumurta': 'Dairy & Eggs', 'avuç': 'handful',
    'Evet': 'Yes', 'Hayır': 'No', 'Bitti': 'Done', 'Kaydedildi.': 'Saved.', 'Gönderildi': 'Sent', 'Daha fazla': 'More', 'Tümünü gör': 'See all', 'Detay': 'Details', 'Ayarlar': 'Settings',
    'Hepsi': 'All', 'Bilgi': 'Info', 'Uyarı': 'Warning', 'Hata': 'Error', 'Başarılı': 'Success', 'Orta düzey': 'Moderate',
    'Kahvaltı · Öğle · Akşam': 'Breakfast · Lunch · Dinner', 'Ara öğünler': 'Snacks', 'Öğünler': 'Meals', 'Öğünlerin': 'Your meals', 'Su içtim': 'I drank water',
    'Türkçe': 'Türkçe', 'English': 'English', 'Español': 'Español', 'Русский': 'Русский', 'Deutsch': 'Deutsch'
  });

  // ---------------------------------------------------------------- Bağlama göre: "Ara" genelde arama düğmesi, Tabağım öğün seçicide ara öğün
  C.baglam('[data-ad="tabagim-ogun"], [data-ogun], .dd-ogun-sec', {'Ara': 'Snack'});

  // ---------------------------------------------------------------- Çevrilmeyen adlar (marka, platform)
  C.ayni(['Dada Diet', 'Dada Diet Pro', 'Dada Gastro', 'Dada Fit', 'Dada', 'Pro', 'Google', 'Apple', 'Facebook', 'Instagram', 'X', 'Telegram', 'Pinterest', 'WhatsApp', 'LinkedIn', 'YouTube', 'TikTok',
    'Wi-Fi', 'iOS', 'iPhone', 'Android', 'Apple Health', 'Health Connect', 'Google Fit', 'Samsung Health', 'Garmin', 'Fitbit', 'Huawei Health', 'Withings', 'Apple Watch', 'Face ID', 'Touch ID',
    'Türkiye', 'İstanbul', 'Ankara', 'İzmir', 'carousel', 'slide', 'kcal', 'kJ', 'PCOS', 'BMI', 'KVKK', 'TÜBER 2022', 'TL', 'AI', 'OK', 'PDF', 'E-Nabız', 'e-Nabız']);
  // Bağlam: yasal/kurumsal sayfalardaki akordiyon içindekiler listesi 'Contents'; besin etiketi (barkod) 'Ingredients' kalır.
  C.baglam('.dd-akordiyon', {'İçindekiler': 'Contents', '**İçindekiler**': '**Contents**'});
})();
