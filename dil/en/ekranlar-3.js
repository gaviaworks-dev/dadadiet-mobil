/* EN sözlüğü: ekranlar-3. Kapsam: ekranlar/*.js alfabetik 3. dilim + kanon/dd-cihaz.js (liste: tasks/ceviri/gruplar.md).
   Yalnız bu grubun ajanı yazar. Kurallar: tasks/ceviri/STIL.md · API: kanon/dd-dil.js başı · Ölçüm: python3 tasks/ceviri/kapsam.py ekranlar-3
   Anahtar = ekranda görünen TR tam metin (boşluk farkı önemsiz; <b>/<strong> parçası **…**). Çekirdekte (dil/en/_cekirdek.js) olanı tekrar yazma.
   Dosya ekran sırasıyla bloklara bölündü; her blok kendi ekle/kalip çağrısını yapar. Kullanıcı girdisi ({q}) yakalayan kalıplar işlevle yazıldı
   (yakalanan arama metni çevrilmeden aynen konur; düz {} kalıbı Türkçe harfli girdide uygulanmazdı). */

// ---------------------------------------------------------------- Ortak yardımcılar: koyu parçalı veri metinleri
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  // Ekran, başka grubun çevirdiği bir veri cümlesindeki öbeği koyu yapıyor (program-bul, uzman-bul, ritim, sağlık, veri izinleri).
  // Koyusuz cümle birleşik sözlükte aranır, EN karşılıktaki eş öbek koyu yapılır; öbek bulunamazsa kalıp uygulanmaz (sarmal koyusuz çevirir).
  const OBEK = {
    'en belirleyici adımı': 'matters most', 'uygun programların': 'programs that fit your goal', 'Uyumsuz programları': 'programs that don’t fit',
    'uzman desteğiyle': 'expert support', 'listeden çıkarıyoruz': 'off the list', 'daha uzun planları': 'longer plans',
    'kişiye özel tıbbi ya da beslenme önerisi değildir': 'not personal medical or nutrition advice', 'sağlık teşhisi koymaz': 'doesn’t diagnose',
    'eşleşme nedenleri': 'why it matches', 'en uygun uzmanlık alanını': 'the specialty that suits you best', 'nasıl buluşacağını': 'how you’ll meet',
    'İstersen atla': 'Skip if you like', 'sana en yakın uzmanları': 'the closest matches', 'tıbbi teşhis ya da tedavi sağlamaz': 'doesn’t provide medical diagnosis or treatment',
    'herkese uygun değildir': 'not suitable for everyone', 'yalnız sen ve izin verdiğin diyetisyen': 'only you and the dietitian you allow',
    'genel açık rızaya': 'general explicit consent'
  };
  const kacir = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  C.kalip([
    [/^(?=[\s\S]*\*\*[^*]+\*\*)[\s\S]+$/u, (m, Y) => {
      const s = m[0], parca = [...s.matchAll(/\*\*([^*]+)\*\*/gu)].map(x => x[1]);
      if (!parca.every(p => OBEK[p] || OBEK[p.trim()])) return null;
      let t = Y.cevir(s.replace(/\*\*/g, ''));
      if (!t) return null;
      for (const p of parca) {
        const e = OBEK[p] || OBEK[p.trim()], re = new RegExp(kacir(e), 'iu'), b = t.match(re);
        if (!b) return null;
        t = t.slice(0, b.index) + `**${b[0]}**` + t.slice(b.index + b[0].length);
      }
      return t;
    }]
  ]);
})();

// ---------------------------------------------------------------- oturum-doldu, paketlerim, pro
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    // oturum-doldu
    'Oturumun sona erdi': 'Your session has ended',
    'Güvenliğin için oturumunu kapattık. **Tekrar giriş yap**, kaldığın yerden devam et.': 'We signed you out for your security. **Sign in again** to pick up where you left off.',
    'Kayıtların duruyor': 'Your entries are safe', 'Oturumun kapanması bu cihazdaki kayıtlarını silmez.': 'Signing out doesn’t delete the entries on this device.',
    'Aynı hesapla gir': 'Use the same account', 'Aynı e-postayla giriş yaptığında kayıtlarına ulaşırsın.': 'Sign in with the same email to get to your entries.',
    'Tekrar giriş yap': 'Sign in again', 'Yardım al': 'Get help',
    // paketlerim
    'Süresiz': 'No end date', 'Dönem sonunda bitiyor': 'Ends at period end', 'Ücret': 'Price', 'Süresi dolmaz': 'Never expires', 'Dönem': 'Period',
    'Sonraki tahsilat': 'Next charge', 'kart yok': 'no card', 'Üyelik başlangıcı': 'Member since', 'İptali geri al': 'Undo cancellation',
    'Üyeliği iptal et': 'Cancel membership', 'Ücretsiz kademe': 'Free tier', 'Aylık üyelik': 'Monthly membership', 'Mevcut paketin': 'Your current plan',
    'Her zaman 0 TL': 'Always 0 TL', 'Aktif görüşme paketin yok': 'No active session package',
    'Bir diyetisyenle çalışmaya başladığında **görüşme hakların** burada görünür.': 'When you start working with a dietitian, **your sessions** show up here.',
    'Alınma': 'Purchased', 'Ödenen': 'Paid', 'Paketi yenile': 'Renew package', 'Önce bir **ödeme yöntemi** ekle': 'Add a **payment method** first',
    'Yükselt': 'Upgrade', 'Kademeyi değiştir': 'Change tier', 'İptal et': 'Cancel', 'İptal talebin alındı': 'Your cancellation request is in',
    'Üyeliğin': 'Your membership', 'Kademeler': 'Tiers', 'Diyetisyen paketin': 'Your dietitian package', 'Geçmiş paketler': 'Past packages', 'Ödemeler': 'Payments',
    'Diyetisyen paketleri üyeliğe dahil değildir': 'Dietitian packages aren’t part of membership',
    'Görüşme paketinin bedelini **diyetisyene ayrı** ödersin; Pro ise gelişmiş program ve plan katmanını açar.': 'You pay for a session package **separately to the dietitian**; Pro unlocks the advanced program and plan layer.',
    'Üyeliğin **yenilenmeye devam** edecek': 'Your membership will **keep renewing**',
    'Tahsilatlar, faturalar ve kartlar': 'Charges, invoices and cards', 'Onayla ve geç': 'Confirm and switch',
    // pro
    'Pro planlarda banner reklam yok: sayfalar daha sade, dikkat dağıtan banner yok.': 'Pro plans have no banner ads: cleaner pages, no distracting banners.',
    'Gelişmiş programlar, PDF olarak indirilebilen kişisel beslenme planı ve haftalık menü planlama.': 'Advanced programs, a personal nutrition plan you can download as a PDF, and weekly menu planning.',
    'Kayıt ve sağlık dosyası': 'Entries and health file',
    'Sınırsız kayıt geçmişi; belgelerin, tahlillerin ve verinin tek yerde durduğu sağlık dosyası.': 'Unlimited entry history; a health file that keeps your documents, lab results and data in one place.',
    'Öne çıkan': 'Featured', 'Ücretsiz üye ol': 'Sign up free',
    'Ücretsiz kademe her zaman 0 TL. **Kayıtların ve tercihlerin** hesabında saklanır.': 'The Free tier is always 0 TL. **Your entries and preferences** are kept in your account.',
    'Pro ve ödeme soruları': 'Pro and payment questions', 'Ödemelerini ve faturalarını görmek için giriş yap': 'Sign in to see your payments and invoices',
    'Pro, beslenme takibinin tamamını açar': 'Pro unlocks all of nutrition tracking',
    'Dada Diet Pro, programların, planların ve araçların tamamına erişim sağlayan **tek üyeliktir**. Pro’da reklamlar kalkar; gelişmiş programlar, kişisel beslenme planı ve menü planlama açılır. Pro Max bunların hepsine **diyetisyen katmanını** ekler.': 'Dada Diet Pro is **a single membership** that gives you access to all programs, plans and tools. Pro removes ads and unlocks advanced programs, a personal nutrition plan and menu planning. Pro Max adds **the dietitian layer** on top of all that.',
    'Sana uygun Pro’yu seç': 'Choose the Pro that suits you', 'İki ayrı katman': 'Two separate layers', 'Diyetisyen görüşmesi ayrı ödenir': 'Dietitian sessions are paid separately',
    'Ücretsiz ve Pro’da diyetisyen görüşmesi **diyetisyene ayrı** ödenir; Pro üyelik bu bedeli kapsamaz. Pro Max ise diyetisyen görüşme hakkını da içerir.': 'On Free and Pro, dietitian sessions are paid **separately to the dietitian**; Pro membership doesn’t cover this cost. Pro Max includes dietitian sessions as well.',
    'Bu sayfadaki içerik genel bilgilendirme amaçlıdır; **tıbbi teşhis veya tedavi yerine geçmez.** Kişiye özel beslenme planı yalnızca yetkili bir diyetisyen tarafından hazırlanır.': 'The content on this page is for general information; **it isn’t a substitute for medical diagnosis or treatment.** A personal nutrition plan can only be prepared by a qualified dietitian.'
  });
  C.kalip([
    [/^Güvenliğin için oturumunu kapattık\. \*\*(.+?)\*\* ile tekrar giriş yap, kaldığın yerden devam et\.$/u, m => `We signed you out for your security. Sign in again with **${m[1]}** to pick up where you left off.`],
    ['{}’ya geç', 'Switch to {}'], ['{}’a geç', 'Switch to {}'], ['{}’ye geç', 'Switch to {}'], ['{}’e geç', 'Switch to {}'],
    ['{}’a yükselt', 'Upgrade to {}'], ['{}’ya yükselt', 'Upgrade to {}'],
    ['Üyeliğin **{}** tarihinde biter, sonra Ücretsiz kademeye dönersin. Kayıtların, ölçümlerin ve rozetlerin **silinmez**.', 'Your membership ends on **{}**, then you go back to the Free tier. Your entries, measurements and badges **aren’t deleted**.'],
    ['**{}** kademesinin tamamı, üstüne:', 'Everything in **{}**, plus:'],
    ['{} kademesine dön', 'Back to {}'],
    ['1 görüşme tamamlandı', '1 session done'], ['{#} görüşme tamamlandı', '{} sessions done'],
    ['{} · 1 görüşme kullanıldı', '{} · 1 session used'], ['{} · {#} görüşme kullanıldı', '{} · {} sessions used'],
    ['**{}** aylık **{}**. İlk tahsilat bugün **{}** kartından alınır; istediğin zaman iptal edebilirsin.', '**{}** is **{}** a month. The first charge is taken from **{}** today; you can cancel anytime.'],
    ['{} · ilk dönem', '{} · first period'],
    ['**{}** aylık **{}**. Bu dönemin kalan **1 günü** için **{}** fark bugün **{}** kartından alınır; sonraki tahsilat {}.', '**{}** is **{}** a month. A difference of **{}** for the remaining **1 day** of this period is charged to **{}** today; next charge {}.'],
    [/^\*\*(.+?)\*\* aylık \*\*(.+?)\*\*\. Bu dönemin kalan \*\*(\d+) günü\*\* için \*\*(.+?)\*\* fark bugün \*\*(.+?)\*\* kartından alınır; sonraki tahsilat (.+)\.$/u, (m, Y) => {
      const a = Y.cevir(m[1]), s = Y.cevir(m[6]); if (!a || !s) return null;
      return `**${a}** is **${Y.sayi(m[2])}** a month. A difference of **${Y.sayi(m[4])}** for the remaining **${m[3]} ${m[3] === '1' ? 'day' : 'days'}** of this period is charged to **${m[5]}** today; next charge ${s}.`;
    }],
    ['{} · yükseltme farkı', '{} · upgrade difference'],
    ['**{}** etkin', '**{}** active'],
    ['**{}** tahsilatından itibaren **{}** ödersin. Bu dönemin sonuna kadar mevcut özelliklerin açık kalır.', 'From the **{}** charge you pay **{}**. Your current features stay on until the end of this period.'],
    ['Kademen **{}** oldu', 'Your tier is now **{}**'],
    ['**{}** yenilenmez; erişimin **{}** tarihine kadar sürer. Gelişmiş programlar ve kişisel plan sonra kapanır, **kayıtların silinmez**.', '**{}** won’t renew; your access lasts until **{}**. Advanced programs and your personal plan close after that; **your entries aren’t deleted**.'],
    ['{} · kademeni ve diyetisyen paketini yönet', '{} · manage your tier and dietitian package'],
    ['Kademelerin **kapsamı** aşağıda. {}', 'What each tier **includes** is below. {}']
  ]);
})();

// ---------------------------------------------------------------- profil
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Hedefini henüz seçmedin': 'You haven’t picked a goal yet', 'Hedef üstü': 'Over goal', 'Diyetisyeninden yeni mesaj': 'New message from your dietitian',
    'Seni biraz tanıyalım': 'Let’s get to know you', 'Birkaç soruyla planını kuralım': 'A few questions to set up your plan',
    'Kendine bir program seç': 'Pick a program', 'Bugünün öğünleri hemen hazır olsun': 'Get today’s meals ready right away',
    'Ölçüm zamanı': 'Time to measure', 'Bugün için her şey tamam': 'All done for today', 'Kayıtların diyetisyeninle paylaşıldı': 'Your entries are shared with your dietitian',
    'Yapılacaklar': 'To-dos', 'İlk hedefini belirle': 'Set your first goal', 'Önerilerin buna göre kurulur': 'Your suggestions are based on it', 'Belirle': 'Set',
    'Bir program seç': 'Pick a program', 'Bugünün öğünleri hazır olsun': 'Get today’s meals ready', 'Bul': 'Find',
    'İlk öğününü ekle': 'Add your first meal', 'Fotoğrafla, aramayla ya da sesle': 'By photo, search or voice',
    '**Atladın**': '**You skipped it**', 'Saati geçti. **Atladın mı?**': 'Its time has passed. **Did you skip it?**',
    'Öğün hatırlatıcısını aç': 'Turn on meal reminders', 'Öğün saatin gelince bildirimle haber verir': 'Notifies you when it’s time for a meal',
    'Saatler diyetisyen planından': 'Times from your dietitian’s plan', 'hatırlatma öğün saatinde, bildirimle': 'reminder at meal time, by notification',
    'Bildirimler kapalı': 'Notifications are off',
    'Telefonunda **Dada Diet bildirimleri** kapalı; hatırlatmalar gelmez, liste burada kalır.': '**Dada Diet notifications** are off on your phone; reminders won’t come through, but the list stays here.',
    'Hatırlatmaların gelmesi için **bildirim izni** gerekiyor.': 'Reminders need **notification permission**.',
    '**Bugünün öğünleri** tamam. Yarın saatler yeniden kurulur.': '**Today’s meals** are done. Times reset tomorrow.',
    'Bugünün öğün saatleri': 'Today’s meal times', 'Plana uyduysan işaretle': 'Check it off if you stuck to the plan',
    'Planlı görüşmen yok': 'No sessions planned', 'Randevu al': 'Book', 'Yanıtla': 'Reply',
    'değişim yok': 'no change', 'Değişim yok': 'No change', 'Son ölçümlerde kilo': 'Weight in recent measurements',
    'Beslenmem': 'My Nutrition', 'Menün ve alışveriş listen': 'Your menu and shopping list', 'Aktif programın yok': 'No active program',
    'Gelişimim': 'My Progress', 'Ölçümler, tahliller, notlar': 'Measurements, lab results, notes', 'Faturalar ve kayıtlı kart': 'Invoices and saved card',
    'Destek': 'Support', 'Aynı hedefteki üyelerle': 'With members who share your goal',
    'İlk adımların': 'Your first steps', 'Sıradaki adımın': 'Your next step', 'Hızlı kayıt': 'Quick log', 'Sıradaki görüşmen': 'Your next session',
    'Diyetisyeninden son mesaj': 'Latest message from your dietitian', 'Kilo gidişatın': 'Your weight trend', 'Saatler': 'Times',
    'Hedef yolculuğun': 'Your goal journey', 'saatinde': 'at meal time'
  });
  C.kalip([
    ['1 okunmamış mesajın bekliyor', '1 unread message waiting'], ['{#} okunmamış mesajın bekliyor', '{} unread messages waiting'],
    ['Sıradaki öğünün: {}', 'Your next meal: {}'], ['{} · plana uydun mu?', '{} · did you stick to the plan?'],
    ['Son ölçümün {} tarihli', 'Your last measurement was on {}'],
    // Zaman çizelgesi metni: durum + isteğe bağlı pencere ("Hatırlatma **08.00** Pencere 07.30–09.00.")
    [/^(.+) Pencere (\S+)–(\S+)\.$/u, (m, Y) => { const a = Y.cevir(m[1]); return a ? `${a} Window ${Y.sayi(m[2])}–${Y.sayi(m[3])}.` : null; }],
    ['Pencere {}–{}.', 'Window {}–{}.'],
    [/^\*\*Yedin\*\*( · .+)?$/u, (m, Y) => `**You ate it**${m[1] ? Y.sayi(m[1]) : ''}`],
    ['Hatırlatma **{}**', 'Reminder **{}**'],
    ['{} yeme penceren {}–{}', '{} eating window {}–{}'],
    ['Kahvaltı {} saatine göre kuruldu', 'Set from breakfast at {}'],
    ['hatırlatma 1 dk önce, bildirimle', 'reminder 1 min before, by notification'], ['hatırlatma {#} dk önce, bildirimle', 'reminder {} min before, by notification'],
    ['{} ml içtin', 'You drank {} ml'],
    ['{} ile yeni bir görüşme ayarla', 'Book a new session with {}'],
    [/^([\d.,]+) (kg|cm) azaldı$/u, (m, Y) => `${Y.sayi(m[1])} ${m[2]} down`], [/^([\d.,]+) (kg|cm) arttı$/u, (m, Y) => `${Y.sayi(m[1])} ${m[2]} up`],
    [/^([\d.,]+) % azaldı$/u, (m, Y) => `${Y.sayi(m[1])}% down`], [/^([\d.,]+) % arttı$/u, (m, Y) => `${Y.sayi(m[1])}% up`],
    ['Son **{#} ölçüm** · {} – {}', 'Last **{} measurements** · {} – {}'],
    ['Hatırlatıcı açık · {}', 'Reminder on · {}'],
    ['{#}. gün · {#} günlük program', 'Day {} · {}-day program'],
    ['{#} / 3 tamamlandı', '{} / 3 done'],
    ['Su kaydın eklendi: **{} / {} ml**', 'Water logged: **{} / {} ml**']
  ]);
})();

// ---------------------------------------------------------------- program-bul, program-detay, programlar, programlarim
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    // program-bul
    'balık ve deniz ürünü': 'fish and seafood', 'süt ürünü': 'dairy', 'Pratiklik: Çok önemli': 'Practicality: Very important',
    'Glütensiz tercihin': 'Your gluten-free preference', 'Laktozsuz tercihin': 'Your lactose-free preference',
    'programın her günü 3 ana + 2 ara öğün': 'every program day has 3 main meals + 2 snacks',
    'Programları gör': 'See programs', 'En yakın menü': 'Closest menu', 'Programı incele': 'View program', 'Tüm programları gör': 'See all programs',
    'Sana özel plan': 'A plan just for you', 'Bir diyetisyen seçimlerine göre **sana özel bir plan** hazırlayabilir.': 'A dietitian can prepare **a plan just for you** based on your choices.',
    'Yanıtları değiştir': 'Change answers', 'Eşleşme hesaplanıyor': 'Finding your matches', 'program Başlangıç zorlukta': 'the program is Beginner level',
    // program-detay
    'Bu gün boş': 'This day is empty', 'Bu gün için **öğün eklenmemiş**. Diğer günlere bakabilirsin.': '**No meals added** for this day. You can check the other days.',
    'Öğünler yüklenemedi': 'Couldn’t load meals', 'Bağlantını kontrol edip **yeniden dene**.': 'Check your connection and **try again**.',
    'Menü hazırlanıyor': 'Menu in progress', 'Bu programın **gün gün menüsü** henüz eklenmedi.': 'This program’s **day-by-day menu** hasn’t been added yet.',
    'Bu kalemin **besin değeri** menüde yer almıyor. Besin aramasından benzerine bakabilirsin.': 'The menu doesn’t list **nutrition values** for this item. You can look up a similar one in food search.',
    'Günlük hedefin **bu aralığın içinde**.': 'Your daily goal is **within this range**.', 'Program günleri **hedefinin üstünde** kalıyor.': 'Program days come in **above your goal**.',
    'Program günleri **hedefinin altında** kalıyor.': 'Program days come in **below your goal**.',
    'Son gün': 'Last day', 'Menü nasıl kuruldu': 'How the menu is built', 'Uygun olmayabilir': 'May not suit', 'Diyetisyenine sor': 'Ask your dietitian',
    'Programı başlamadan önce **diyetisyeninle** konuşabilirsin.': 'You can talk to **your dietitian** before you start the program.',
    'Yaşam biçimi': 'Lifestyle', 'Toplam öğün': 'Total meals', 'Bu program burada değil': 'This program isn’t here',
    'Bağlantı eskimiş olabilir. **Programlara dönüp** sana uygun olanı seçebilirsin.': 'The link may be out of date. **Go back to programs** and pick one that suits you.',
    'Programlara dön': 'Back to programs', 'Programdasın': 'You’re on this program', 'Hedefine uygun': 'Fits your goal', 'Zorluk': 'Difficulty', 'Günler': 'Days',
    'Benzer programlar': 'Similar programs', 'Programa başla': 'Start program', '**bugün** başlıyor': 'starts **today**', 'Programı bırak': 'Leave program',
    'Program bırakıldı': 'Program left', 'Öğün düzeni yüklenemedi': 'Couldn’t load the meal schedule',
    'Programa başlamak ve günlerini takip etmek için üye ol.': 'Sign up to start the program and track your days.',
    // programlar
    'Yaşam': 'Lifestyle', 'İhtiyaç': 'Need', 'Sana göre': 'For you', 'En kısa süre': 'Shortest', 'En uzun süre': 'Longest', 'Enerjiye göre': 'By energy',
    'Filtre türü': 'Filter type', 'Beş soruda sana uygun üç program': 'Three programs for you in five questions',
    'Bu seçimlere uyan program yok. **Seçimlerini temizleyip** yeniden keşfet ya da Program Bul’a sor.': 'No programs match these choices. **Clear your choices** and explore again, or ask Program Finder.',
    'Seçimlerine uyan program yok. **Program Bul** ile sana uyanı birlikte seçelim.': 'No programs match your choices. Let’s pick one together with **Program Finder**.',
    'Program ara': 'Search programs', 'Programları filtrele': 'Filter programs',
    // programlarim
    'Uyum': 'Adherence', 'Kalan gün': 'Days left', 'Duraklat': 'Pause', 'Öğünlerim': 'My meals', 'Beş soruda sana uygun menü': 'A menu for you in five questions',
    'Kaydettiğin programlar': 'Programs you saved', 'Başlatıldı': 'Started', 'Bırakıldı': 'Left', 'Planlandı': 'Planned', 'Devam ettirildi': 'Resumed',
    'Program geçmişin': 'Your program history', 'Programı duraklat': 'Pause program', 'Program **duraklatıldı**': 'Program **paused**',
    'Programa **devam ediyorsun**': 'You’re **back on the program**', 'Henüz programın yok': 'No programs yet',
    'Başladığın ve kaydettiğin programlar **burada** görünür.': 'Programs you start and save show up **here**.', 'Programlara göz at': 'Browse programs',
    'Henüz başlattığın program yok': 'You haven’t started a program yet',
    'Sana uygun programı **Program Bul** ile seçebilirsin; öğünlerin hemen Bugün’e düşer.': 'You can pick a program that suits you with **Program Finder**; your meals land on Today right away.',
    'Devam eden': 'Ongoing', 'Tamamladıkların': 'Completed', 'Bir programı sonuna kadar götürdüğünde **uyum oranınla** burada saklanır.': 'When you finish a program, it’s kept here **with your adherence rate**.',
    'Bıraktıkların': 'Left', 'Programlar **eğitim amaçlıdır**; kişiye özel plan için diyetisyenine danış.': 'Programs are **for educational purposes**; ask your dietitian for a personal plan.',
    'Tamamlanan': 'Completed', 'Bırakılan': 'Left'
  });
  C.kalip([
    // program-bul eşleşme nedenleri ("**cevap:** olgu")
    ['Hedefin {}', 'Your goal: {}'],
    ['program “{}” hedefiyle kurulu', 'the program is built for the “{}” goal'], ['program “{}” yaşam düzenine göre kurulu', 'the program is built for a “{}” lifestyle'],
    ['program “{}” etiketli', 'the program is tagged “{}”'], ['program “{}” ihtiyacına göre kurulu', 'the program is built for the “{}” need'],
    ['{} istedin', 'You asked for {}'], ['program 1 günlük', 'the program is 1 day'], ['program {#} günlük', 'the program is {} days'],
    ['programın öğünlerinde {} yok', 'the program’s meals have no {}'], ['{} tercihin', 'Your {} preference'], ['{} hazırlık', '{} prep'],
    ['program {} zorlukta', 'the program is {} level'],
    ['Bu menü **{}** hedefiyle kurulmadı', 'This menu isn’t built for the **{}** goal'],
    [/^\*\*(.+?)\*\* program menülerinde denetlenmiyor; menüyü kendin kontrol et ya da bir diyetisyene danış\.$/u, (m, Y) => {
      const l = m[1].split(', ').map(x => Y.cevir(x)); return l.every(Boolean) ? `Program menus aren’t checked for **${l.join(', ')}**; check the menu yourself or ask a dietitian.` : null;
    }],
    ['{} içermeyen', 'without {}'],
    ['Şu anda “**{}**” seçimine uyan yayında bir program yok.', 'There’s no published program that matches “**{}**” right now.'],
    [/^Sana (uygun|en yakın) (\d+) program$/u, m => (m[1] === 'uygun' ? `${m[2]} ${m[2] === '1' ? 'program suits' : 'programs suit'} you` : `${m[2]} closest ${m[2] === '1' ? 'program' : 'programs'} for you`)],
    ['Yanıtlarını **{} programla** karşılaştırıyoruz.', 'Comparing your answers with **{} programs**.'],
    // program-detay
    ['{#}. gün menüsü', 'Day {} menu'],
    ['Bu menünün en düşük ve en yüksek günü **{} kcal**. {}', 'This menu’s lowest and highest days are **{} kcal**. {}'],
    ['Program **günde {#} öğün** üzerine kurulu. Aşağıdaki düzen **{#}. güne** aittir.', 'The program is built on **{} meals a day**. The schedule below is for **day {}**.'],
    ['Bu program **{}** tarihinde başlıyor.', 'This program starts on **{}**.'],
    ['{#} günlük menü', '{}-day menu'],
    ['**{#} günlük** bu menü günde **{#} öğün** ve **{} kcal** aralığında kuruldu.', 'This **{}-day** menu is built on **{} meals** a day in the **{} kcal** range.'],
    ['Günde **{#} öğün**, program boyunca toplam **{} öğün**.', '**{} meals** a day, **{} meals** in total over the program.'],
    ['Günlük **{} kcal**. Hedefin **{} kcal**.', '**{} kcal** a day. Your goal is **{} kcal**.'],
    ['**{}** tarihinde başlıyor', 'starts on **{}**'],
    [/^\*\*(.+?)\*\* (\*\*bugün\*\* başlıyor|\*\*.+?\*\* tarihinde başlıyor) ve \*\*(.+?)\*\* tarihinde bitiyor\.(?: Şu anki programın \*\*(.+?)\*\* burada sona erer\.)?$/u, (m, Y) => {
      const a = Y.cevir(m[1]), b = Y.cevir(m[2]), c = Y.cevir(m[3]), d = m[4] ? Y.cevir(m[4]) : ''; if (!a || !b || !c || d == null) return null;
      return `**${a}** ${b} and ends on **${c}**.${m[4] ? ` Your current program **${d}** ends here.` : ''}`;
    }],
    ['Şu anki programın **{}** burada sona erer.', 'Your current program **{}** ends here.'],
    ['**{}** başladı', '**{}** started'], ['**{}** {} tarihinde başlıyor', '**{}** starts on {}'],
    ['**{}** programında **{#}. gündesin**. Bırakırsan öğünleri Bugün ekranından kalkar; **kayıtların silinmez**.', 'You’re on **day {2}** of **{1}**. If you leave, its meals come off Today; **your entries aren’t deleted**.'],
    ['**{}** henüz başlamadı. Bırakırsan öğünleri Bugün ekranından kalkar; **kayıtların silinmez**.', '**{}** hasn’t started yet. If you leave, its meals come off Today; **your entries aren’t deleted**.'],
    // programlar
    ['{} başlıyor', 'Starts {}'],
    [/^“\*\*(.+?)\*\*” için program bulamadık\. Daha kısa yazmayı ya da \*\*seçimlerini temizlemeyi\*\* dene\.$/u, m => `We couldn’t find a program for “**${m[1]}**”. Try a shorter search or **clearing your choices**.`],
    ['**1 programın** tamamını gördün.', 'You have seen **the only program**.'], ['**{} programın** tamamını gördün.', 'You have seen all **{} programs**.'],
    ['1 programı gör', 'See 1 program'], ['{} programı gör', 'See {} programs'],
    ['**{#}** Program', '**{}** programs'], ['**{#}** Hedef', '**{}** goals'], ['**{#}** Öğün', '**{}** meals'],
    // programlarim
    ['**{}** {} tarihinde başlıyor.', '**{}** starts on {}.'],
    ['Program **{}** tarihinden beri duraklatıldı. Devam ettiğinde kalan günler **bugünden** sayılır.', 'The program has been paused since **{}**. When you resume, the remaining days count **from today**.'],
    ['**{#} öğünün {#} tanesinde** plana uydun. Uyum, işaretlediğin öğünlerin planlanan öğünlere oranıdır.', 'You stuck to the plan **in {2} of {1} meals**. Adherence is the share of planned meals you checked off.'],
    ['{} – {} · uyum', '{} – {} · adherence'], ['{#}. günde bırakıldı', 'Left on day {}'],
    ['**{}** duraklatılırsa kalan günler ileri kayar. Tamamladığın günler ve **uyum oranın korunur**.', 'If you pause **{}**, the remaining days shift forward. Completed days and **your adherence rate are kept**.']
  ]);
  // Program detayı özet şeridi ve Program Bul zorluk değeri: "Başlangıç" = düzey (çekirdekte tek başına Start).
  C.baglam('[data-ekran="program-detay"] .dd-facts, [data-ekran="program-detay"] .dd-kunye', {'Başlangıç': 'Beginner'});
})();

// ---------------------------------------------------------------- rehber, ritim
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    // rehber
    'İçerik ailesi': 'Content family', 'Bu seçimlere uyan rehber yok. **Seçimlerini temizleyip** yeniden bak.': 'No guides match these choices. **Clear your choices** and look again.',
    'Rehber bulunamadı': 'Guide not found', 'Rehber ara': 'Search guides', 'Rehberleri filtrele': 'Filter guides', 'Bu rehberde': 'In this guide',
    'Tamamını dadadiet.com’da oku': 'Read it all on dadadiet.com', 'Bu rehber burada değil': 'This guide isn’t here',
    'Bağlantı eskimiş olabilir. **Beslenme Rehberi**’nden aynı konudaki yazıları bulabilirsin.': 'The link may be out of date. You can find articles on the same topic in the **Nutrition Guide**.',
    'Rehberlere dön': 'Back to guides', 'Bu konuda henüz rehber yok. **Diğer rehberlere** göz at.': 'No guides on this topic yet. Browse **other guides**.', 'Tüm rehberler': 'All guides',
    // ritim
    'herkese uygun değildir': 'not suitable for everyone', 'Olağan': 'Normal', 'Kısıtlı': 'Restricted', 'Yeme': 'Eating', 'Pencere': 'Window',
    'Bu plan **uzman desteğiyle** daha güvenli ilerler. Başlamadan diyetisyeninle konuş.': 'This plan is safer **with expert support**. Talk to your dietitian before you start.',
    'Oruç takibi kapalı': 'Fasting tracking is off',
    'Paylaştığın sağlık bilgilerine göre **oruç sana önerilmiyor**. Öğün düzenini diyetisyeninle birlikte planlayabilirsin.': 'Based on the health information you shared, **fasting isn’t recommended for you**. You can plan your meal schedule with your dietitian.',
    'Bir plan seç': 'Pick a plan',
    'Öğünlerin **olağan düzeninde** ilerliyor. Denemek istersen bir plan seç; istediğin an değiştirir ya da bırakırsın.': 'Your meals are on **their usual schedule**. Pick a plan if you want to try one; you can change or stop it anytime.',
    'Başlamadan önce': 'Before you start', 'Oruçta saat saat ne olur': 'What happens hour by hour while fasting', 'Kısa okuma': 'Quick read', 'Herkese uygun değil': 'Not for everyone',
    'Bu sürede **su ve şekersiz içecekler** serbest.': '**Water and sugar-free drinks** are fine during this time.', 'Bugünkü öğünlerin tamam.': 'Today’s meals are done.',
    'Oruç başladı': 'Fast started', 'Pencere açıldı': 'Window open', 'Pencere kapanır': 'Window closes', 'Planı değiştir': 'Change plan', 'Başlat': 'Start',
    'Geçen süre haftana kaydedilir, yeme penceren açılır.': 'The elapsed time is saved to your week and your eating window opens.', 'Bitir': 'Finish',
    'Basılı tutmadan onayla': 'Confirm without holding', 'Bugün kendine iyi baktın.': 'You took good care of yourself today.',
    'Orucu açan öğünü ekle': 'Add the meal that breaks your fast', 'Pencereye dön': 'Back to the window',
    'Kısıtlı iki günün': 'Your two restricted days', 'Kısıtlı günler': 'Restricted days', 'Hedefte': 'On target', 'Kısa sürdü': 'Ended early',
    'Bu gün için **oruç kaydı** yok.': 'No **fasting entry** for this day.', 'Üst üste': 'In a row',
    'İlk orucunu bitirdiğinde **haftalık ritmin** burada görünür.': 'When you finish your first fast, **your weekly rhythm** shows up here.',
    'Oruç saatlerinde tahmini aşamalar': 'Estimated stages during fasting hours', 'Bu aralıklar **genel bilgidir**, herkeste aynı saatte yaşanmaz.': 'These ranges are **general information**; they don’t happen at the same hour for everyone.',
    'Bütün fazlar': 'All phases', 'Planını seç': 'Choose your plan', 'Planı kaydet': 'Save plan', 'Oruç başlangıcı': 'Fast start', 'Pencere başlangıcı': 'Window start',
    'Saati kaydet': 'Save time', 'Aralıklı oruç **herkese uygun değil**. Sana uyan varsa işaretle.': 'Intermittent fasting **isn’t for everyone**. Check any that apply to you.',
    'Orucun başladı': 'Your fast has started', 'Orucun tamamlandı': 'Your fast is complete', 'Pencere yeniden açıldı': 'Window reopened',
    'Su aralığı': 'Water interval', 'Yeme penceren açıldığında bildirim almak için hesabını bağla': 'Connect your account to get notified when your eating window opens',
    'Öğün düzenin': 'Your meal schedule', 'Haftalık plan': 'Weekly plan', 'Sıradakiler': 'Up next', 'Oruçta neler olur?': 'What happens while fasting?',
    '**İki gün** seçebilirsin': 'You can pick **two days**', 'Haftada **iki gün** seç': 'Pick **two days** a week'
  });
  const SEV = {'Başlangıç': 'Beginner', 'Kolay': 'Easy', 'Orta': 'Medium', 'İleri': 'Advanced'};
  C.kalip([
    // rehber
    [/^“\*\*(.+?)\*\*” için rehber bulamadık\. Daha kısa yazmayı ya da \*\*seçimlerini temizlemeyi\*\* dene\.$/u, m => `We couldn’t find a guide for “**${m[1]}**”. Try a shorter search or **clearing your choices**.`],
    ['**{} rehberden {} tanesi** gösteriliyor.', 'Showing **{2} of {1} guides**.'],
    ['1 rehberi gör', 'See 1 guide'], ['{} rehberi gör', 'See {} guides'],
    // Kubbe sayaçları (rakam koyu, etiket ardından): çoğul.
    ['**1** bölüm', '**1** section'], ['**{#}** bölüm', '**{}** sections'], ['**1** soru', '**1** question'], ['**{#}** soru', '**{}** questions'],
    ['**{}** okunma', '**{}** reads'], ['**{}** okuma', '**{}** read'],
    ['**1** Rehber', '**1** guide'], ['**{#}** Rehber', '**{}** guides'], ['**{#}** Makro rehberi', '**{}** macro guides'], ['**{#}** İçerik ailesi', '**{}** content families'],
    // ritim
    ['Kalan {}', '{} left'], ['Kapanmasına {}', 'Closes in {}'],
    [/^(.+) Düzey: \*\*(.+?)\*\*(, en çok seçilen plan)?\.$/u, (m, Y) => { const a = Y.cevir(m[1]), s = SEV[m[2]] || Y.cevir(m[2]); return a && s ? `${a} Level: **${s}**${m[3] ? ', the most popular plan' : ''}.` : null; }],
    ['{} planını başlat', 'Start the {} plan'],
    [/^Haftalık · (.+)$/u, (m, Y) => { const s = SEV[m[1]] || Y.cevir(m[1]); return s ? `Weekly · ${s}` : null; }],
    [/^Tek öğün · (.+)$/u, (m, Y) => { const s = SEV[m[1]] || Y.cevir(m[1]); return s ? `One meal a day · ${s}` : null; }],
    [/^(.+) · Popüler$/u, (m, Y) => { const s = SEV[m[1]] || Y.cevir(m[1]); return s ? `${s} · Popular` : null; }],
    ['Planım {}', 'My plan {}'], ['{} planın hazır', 'Your {} plan is ready'],
    ['Sıradaki oruç **{} saat**. Hazır olduğunda başlat; sayaç o andan itibaren işler.', 'Next fast: **{} hours**. Start when you’re ready; the timer runs from that moment.'],
    ['Planlı öğünün **{}, {}**.', 'Your planned meal: **{}, {}**.'],
    [/^(\d+) saatlik orucun şimdi başlar\.(?: (.+) (\S+) için planlı\.)?$/u, (m, Y) => { const o = m[2] ? Y.cevir(m[2]) : ''; if (o == null) return null; return `Your ${m[1]}-hour fast starts now.${m[2] ? ` ${o} is planned for ${Y.sayi(m[3])}.` : ''}`; }],
    ['{} {} için planlı.', '{} is planned for {}.'],
    ['{#} saatlik oruç', '{}-hour fast'], ['{#} saati tamamladın', 'You completed {} hours'],
    ['{} - {} · hedef {} saat', '{} - {} · goal {} h'],
    ['Son {#} orucunun **{#} tanesi** hedef süreye ulaştı.', 'Of your last {1} fasts, **{2}** reached the goal length.'],
    ['Tahmini aşama · {}', 'Estimated stage · {}'], ['Planın artık **{}**', 'Your plan is now **{}**'],
    ['Başlangıç **şu andan sonra** olamaz. Şimdi saat {}.', 'The start can’t be **later than now**. It’s {} now.'],
    ['Başlangıç **{}** oldu', 'Start set to **{}**'], ['**{}** kaydedildi, pencere açıldı', '**{}** saved, window open'],
    ['Saat başı · sıradaki {}', 'Every hour · next at {}'], ['{#} saat oruç, {#} saat pencere', '{} h fast, {} h window']
  ]);
  // Plan seviyesi tek başına (özet şeridi, plan listesi alt satırı): çekirdekte Başlangıç = Start, İleri = Next.
  C.baglam('.dd-facts dd, [data-ekran="ritim"] .dd-secim small, [data-ekran="ritim"] small', {'Başlangıç': 'Beginner', 'İleri': 'Advanced'});
})();

// ---------------------------------------------------------------- rozetler
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Merdivenin **son basamağındasın**; rozet topladıkça puanın artmaya devam eder.': 'You’re on **the top step** of the ladder; your points keep growing as you collect badges.',
    'Takip günü': 'Tracking days', 'Ulaşılan hedef': 'Goals reached', 'Buradasın': 'You are here', 'Geçtin': 'Passed', 'Güncel seri': 'Current streak',
    'Tamamlanan program': 'Programs completed', 'Öğün kalemi': 'Meal items', 'Merdivende neredesin?': 'Where are you on the ladder?',
    'Kademe üç ölçütle atlanır: **puan, takip günü ve ulaşılan hedef**; üçünü birlikte geçtiğin en yüksek kademedesin.': 'You move up a tier with three criteria: **points, tracking days and goals reached**; you’re on the highest tier where you pass all three.',
    'Kademeyi besleyen sayılar': 'The numbers behind your tier', 'Günlük takibinden, ölçümlerinden ve programlarından **kendiliğinden** sayılır.': 'Counted **automatically** from your daily tracking, measurements and programs.',
    'İlk rozetin yakın': 'Your first badge is close',
    'Günlük takibini girdiğinde, ilk ölçümünü kaydettiğinde ya da bir program başlattığında **ilk rozetlerin** gelir.': '**Your first badges** arrive when you log your daily tracking, save your first measurement or start a program.',
    'Rozet koleksiyonun': 'Your badge collection', 'Henüz başlamadın': 'Not started yet',
    'Kazandığın rozet **geri alınmaz**; puanı toplamına eklendi.': 'A badge you earn **can’t be taken back**; its points were added to your total.',
    'Her rozet **tek bir ölçülebilir kayıttan** doğar; ilerledikçe çubuk dolar.': 'Every badge comes from **a single measurable record**; the bar fills as you progress.',
    'Meydan okumaya git': 'Go to challenge', 'Henüz kazanımın yok': 'No achievements yet',
    'İlk rozetini kazandığında **tarihi ve puanı** burada birikmeye başlar.': 'Once you earn your first badge, **its date and points** start adding up here.',
    'Kazanım defteri': 'Achievement log', 'Rozet puanına göre': 'By badge points', 'Sıralama çevreni gösterir: **üstünde beş, altında iki sıra**.': 'The ranking shows those around you: **five places above, two below**.',
    'Sen': 'You', 'Tabloda görün': 'Show me on the board', 'Adın ve puanın görünüyor': 'Your name and points are visible', 'Adın tabloda görünmüyor': 'Your name isn’t on the board',
    'Devam ediyor': 'In progress', 'Tamamladın': 'Completed', 'Süresi bitti': 'Expired', 'Bıraktın': 'You left', 'Katılmadın': 'Not joined',
    'Günün görevi': 'Today’s task', 'İşaretli gün': 'Checked days', 'Yeniden başla': 'Start again', 'Meydan okumaya katıl': 'Join challenge',
    'Su kaydına git': 'Go to water log', 'Bugünü işaretle': 'Check off today',
    'Her meydan okumanın **tek bir günlük görevi** var; sonuna kadar götürdüğünde rozetini kazanırsın.': 'Every challenge has **one daily task**; see it through to earn its badge.',
    'Koleksiyon': 'Collection', 'Kademem': 'My Tier', 'Liderlik': 'Leaderboard', 'İlk rozetin yolda': 'Your first badge is on the way',
    'Kayıt tuttukça ve hedeflerine ulaştıkça **rozetlerin** burada açılır.': '**Your badges** unlock here as you keep logging and reach your goals.',
    'Rozetlerim bölümleri': 'My Badges sections', 'Rozetler alışkanlıklarını görünür kılar; **tıbbi bir başarı ölçüsü değildir**.': 'Badges make your habits visible; **they aren’t a medical measure of success**.',
    'Adın **liderlik tablosunda** görünüyor': 'Your name is on **the leaderboard**', 'Adın tablodan **gizlendi**': 'Your name is **hidden** from the board',
    'Meydan okumaya katıldın; **bugün 1. gün**': 'You joined the challenge; **today is day 1**', 'Bugün **işaretlendi**': 'Today is **checked off**', 'İşaret geri alındı': 'Check removed',
    'Meydan okumayı bırak': 'Leave challenge', 'Meydan okumayı bıraktın': 'You left the challenge',
    'Sıradaki kademe:': 'Next tier:', 'Başlangıç kademesi': 'Beginner tier'
  });
  C.kalip([
    ['Yeni rozet: **{}** (+1 puan)', 'New badge: **{}** (+1 point)'], ['Yeni rozet: **{}** (+{} puan)', 'New badge: **{}** (+{} points)'],
    ['Sıradaki kademe: **{}**', 'Next tier: **{}**'], ['Sıradaki kademe: **Başlangıç**', 'Next tier: **Beginner**'],
    ['{} kademesi', '{} tier'], ['· Sıran #{}', '· Your rank #{}'], ['Sıran #{}', 'Your rank #{}'], ['Kademen {#} / {#}', 'Tier {} of {}'],
    ['**1 takip günü**', '**1 tracking day**'], ['**{#} takip günü**', '**{} tracking days**'], ['**1 hedef**', '**1 goal**'], ['**{#} hedef**', '**{} goals**'],
    ['1 hedef', '1 goal'], ['{#} hedef', '{} goals'],
    ['{} için {} kaldı; kademe **satın alınmaz**, sürdürdükçe yükselir.', '{2} to go for {1}; tiers **can’t be bought**, they rise as you keep going.'],
    ['Üç ölçütü de geçtin; **{}** kademesine geçiyorsun.', 'You passed all three criteria; you’re moving up to **{}**.'],
    ['Her rozet ölçülebilir bir kayıttan doğar: **{} kazanıldı**, {} yolda, {} ölçü bekliyor.', 'Every badge comes from a measurable record: **{} earned**, {} in progress, {} awaiting data.'],
    ['{} ailesi · +1 puan', '{} family · +1 point'], ['{} ailesi · +{} puan', '{} family · +{} points'],
    ['{#}/{#} rozet · {} / {} puan', '{}/{} badges · {} / {} points'], ['{#} / {#} rozet', '{} / {} badges'],
    ['Toplam {} puan', '{} points in total'],
    ['Puan ayrı bir sayaç değil: **kazandığın rozetlerin toplamı**. Açık kalan {} puan.', 'Points aren’t a separate counter: **they’re the sum of the badges you earned**. {} points still open.'],
    ['En yeni **1 kazanım**; tarih, rozetin kazanıldığı gündür.', 'Latest **1 achievement**; the date is the day the badge was earned.'],
    ['En yeni **{} kazanım**; tarih, rozetin kazanıldığı gündür.', 'Latest **{} achievements**; the date is the day the badge was earned.'],
    ['{#} gün sürer; **katıldığın gün 1. gün** sayılır.', 'Lasts {} days; **the day you join counts as day 1**.'],
    ['Gün içinde **{} ml** suya ulaşınca gün kendiliğinden işaretlenir. Bugün **{} ml**.', 'The day is checked off automatically when you reach **{} ml** of water. Today: **{} ml**.'],
    ['Kaynak: **{}**', 'Source: **{}**'],
    ['**{}** bırakılırsa işaretli günlerin kalır, **rozet kazanılmaz**. İstediğinde yeniden başlayabilirsin.', 'If you leave **{}**, your checked days stay but **no badge is earned**. You can start again whenever you like.']
  ]);
  C.baglam('[data-ekran="rozetler"]', {'Puan': 'Points', 'Başlangıç': 'Beginner', 'Başlangıç kademesi': 'Beginner tier'});
})();

// ---------------------------------------------------------------- saglik, tabak-kur, tabaklarim, tercihler, testler
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    // saglik
    'Değişmedi': 'No change', 'İkinci ölçümden sonra **eğrin** burada görünür.': '**Your curve** shows up here after your second measurement.',
    'Soluk çizgi tartın, kalın çizgi eğilimin.': 'The faint line is your weigh-ins, the bold line your trend.', 'Hedefe kalan': 'To goal', 'Değişim': 'Change',
    'Ölçüm türü': 'Measurement type', 'Henüz tahlil yok': 'No lab results yet',
    'Tahlilini taradığında değerlerin **referans aralığıyla** burada görünür.': 'When you scan your lab results, your values show up here **with their reference ranges**.',
    'Tahlil paylaşımın **kapalı**': 'Lab result sharing is **off**', 'Tahlil **diyetisyenine gönderildi**': 'Lab results **sent to your dietitian**',
    'Bu okuma bilgilendirme amaçlıdır; teşhis değildir.': 'This reading is for information; it isn’t a diagnosis.', 'Diyetisyenime gönder': 'Send to my dietitian',
    'kcal ortalama': 'kcal average', 'Kalori grafiği': 'Calorie chart', 'Bazal metabolizma hızı': 'Basal metabolic rate', 'kcal/gün': 'kcal/day',
    'Testini çöz, sonucun burada dursun': 'Take the test and keep your result here',
    'Son 14 günde hissettiklerin ve **ortalama kalorin** yan yana. Bir sonuç değil, diyetisyeninle konuşabileceğin bir ipucu.': 'How you felt over the last 14 days next to **your average calories**. It’s not a conclusion, just a clue to talk over with your dietitian.',
    'yalnız sen ve izin verdiğin diyetisyen': 'only you and the dietitian you allow',
    'Sağlık uygulaman bağlı değil': 'Your health app isn’t connected',
    'Apple Health ya da Health Connect’i bağladığında **adım, kilo ve uyku** verin burada görünür.': 'When you connect Apple Health or Health Connect, your **steps, weight and sleep** data show up here.',
    'Bağla': 'Connect', 'Sağlık uygulaması rızan kapalı': 'Health app consent is off', 'İlk eşitleme bekleniyor': 'Waiting for first sync',
    'Cihaz kayıtların silindi; **yeni eşitlemeden** sonra burada görünür.': 'Your device entries were deleted; they show up here **after the next sync**.',
    'İlk eşitlemeden sonra **son 7 günün** burada görünür.': '**Your last 7 days** show up here after the first sync.',
    'Diyetisyenim bunu görür': 'What my dietitian sees', 'Paylaşım kapalı · diyetisyenin görmez': 'Sharing off · your dietitian can’t see it',
    'Cihaz verisi türü': 'Device data type', 'Cihazdan kilo grafiği': 'Weight from device chart', 'Eğri için **en az iki tartım** gerekir.': 'The curve needs **at least two weigh-ins**.',
    'İlk tartım': 'First weigh-in', 'Son tartım': 'Last weigh-in', 'saat ortalama': 'h average', 'Uyku grafiği': 'Sleep chart', 'En kısa': 'Shortest', 'En uzun': 'Longest',
    'Dün gece': 'Last night', 'adım ortalama': 'steps average', 'Adım grafiği': 'Steps chart', 'En yüksek': 'Highest', 'Fotoğraflı öğün kayıtların': 'Your meal entries with photos',
    'Değerler **son ölçümünden** dolduruldu.': 'Values are filled in **from your last measurement**.', 'Ölçümün **dosyana eklendi**': 'Your measurement was **added to your file**',
    'Verilen': 'Lost', 'Hedefe yolculuğun': 'Your journey to goal', 'Ölçümlerin': 'Your measurements', 'Cihazdan gelen veriler': 'Data from devices',
    'Kalori trendi': 'Calorie trend', 'Kan tahlilleri': 'Blood tests', 'AI analiz geçmişi': 'AI analysis history', 'Diyetisyen notları': 'Dietitian notes',
    'Test skorları ve BMH': 'Test scores and BMR', 'Paylaşım izni': 'Sharing permission', 'Sağlık dosyan boş': 'Your health file is empty',
    'Tahlil, ölçüm ve belgelerin **burada** toplanır.': 'Your lab results, measurements and documents are collected **here**.', 'Tahlil yükle': 'Upload lab results',
    // tabak-kur
    'puanını 90 üzerine çıkarabilirsin': 'raise your score above 90', 'Tabağın **ideal aralığa** yakın.': 'Your plate is close to **the ideal range**.',
    'Bu aramada **sonuç yok**.': '**No results** for this search.',
    '**Tabağın boş.** Hazır bir tabak seç ya da aşağıdan yemeğini ara; ideal tabak böyle bölünür.': '**Your plate is empty.** Pick a ready-made plate or search for your food below; this is how an ideal plate is divided.',
    'Gramajı kendim girmek istiyorum': 'I want to enter the grams myself', 'Gramaj': 'Grams',
    'Tabağına besin ekle; **oranlar ve puan** kendiliğinden çıkar.': 'Add foods to your plate; **the proportions and score** work themselves out.',
    'Hazır tabaklar': 'Ready-made plates', 'Tabağına ekle': 'Add to your plate', 'Tür': 'Type', 'Yemekler': 'Dishes', 'Yan öğeler': 'Sides',
    'Ekmek, ceviz, yoğurt ara': 'Search bread, walnuts, yogurt', 'Karnıyarık, mercimek köftesi ara': 'Search karnıyarık, lentil patties',
    // tabaklarim
    'Bu seçimde tabak yok': 'No plates for this selection', 'Başka bir **öğün ya da tarih** seçebilirsin.': 'You can pick another **meal or date**.', 'Seçimi temizle': 'Clear selection',
    'İlk tabağını çek': 'Snap your first plate', 'Çektiğin tabaklar **gün gün** burada birikir.': 'The plates you snap collect here **day by day**.',
    'Henüz tabak yok': 'No plates yet', 'Çektiğin ya da eklediğin tabaklar **burada birikir**.': 'Plates you snap or add **collect here**.',
    // tercihler
    'Eklenmedi': 'Not added', 'Henüz tercihin yok': 'No preferences yet',
    'Hedefini ve beslenme düzenini seçtiğinde **planın** buradan düzenlenir.': 'Once you pick your goal and eating pattern, **your plan** is edited from here.', 'Hedefimi seç': 'Choose my goal',
    'Planın ve önerilerin bu cevaplardan hesaplanır. Bir değeri değiştirdiğinde **günlük hedefin** de güncellenir.': 'Your plan and suggestions are worked out from these answers. When you change a value, **your daily goal** updates too.',
    'Ölçülerin ve hareketin': 'Your measurements and activity', 'Beslenme ve öğün ritmin': 'Your eating and meal rhythm', 'Seçim yok': 'None selected',
    'Öğün saatlerini kur': 'Set meal times', 'Hassasiyetlerin': 'Your sensitivities', 'Alerjenlerim': 'My allergens', 'Sevmediklerim': 'My dislikes',
    'Açık rıza vermediğin için kullanılmıyor': 'Not used because you haven’t given explicit consent',
    'Önerilerin bu seçimlere göre **süzülür**; sevmediklerin menü önerilerinde geri planda kalır.': 'Your suggestions are **filtered** by these choices; your dislikes stay in the background in menu suggestions.',
    'Günlük hedefin': 'Your daily goal', 'Öğün, su ve oruç hatırlatmaları': 'Meal, water and fasting reminders', 'Birimler': 'Units', 'inç': 'in',
    'Başlangıç soruları': 'Starting questions', 'Soruları baştan yanıtla': 'Answer the questions again',
    'Yanıtların seçili gelir; bitirince hedefin yeniden hesaplanır': 'Your answers come preselected; your goal is recalculated when you finish',
    'Ciddi bir alerjin varsa **hekimine ve diyetisyenine** danış; etiketi her zaman kontrol et.': 'If you have a serious allergy, talk to **your doctor and dietitian**; always check the label.',
    'Alerjenlerin **kaydedildi**': 'Your allergens are **saved**', 'Sevmediğin besinler **menü** önerilerinde geri planda kalır.': 'Foods you dislike stay in the background in **menu** suggestions.',
    'Listede yok mu?': 'Not on the list?', 'Besin adı yaz': 'Type a food name', 'Önce **besin adını** yaz': 'Type **the food name** first',
    'Sevmediklerin **kaydedildi**': 'Your dislikes are **saved**', 'Sorular baştan sorulsun mu?': 'Start the questions over?',
    'Yanıtların **seçili gelir**. Son adımı bitirdiğinde günlük hedefin ve makroların **yeniden hesaplanır**; önceki hedefine geri dönemezsin. Bitirmeden çıkarsan planın değişmez.': 'Your answers **come preselected**. When you finish the last step, your daily goal and macros are **recalculated**; you can’t go back to your previous goal. If you leave before finishing, your plan doesn’t change.',
    'Baştan başla': 'Start over',
    // testler
    'Sağlık': 'Health', 'Test grupları': 'Test groups', 'Bu grupta test yok': 'No tests in this group', 'Başka bir **test grubuna** göz at.': 'Browse another **test group**.',
    'Tüm testler': 'All tests', 'Alışkanlıklarını ölç, sonucunu **Sağlık dosyanda** sakla. Testler teşhis koymaz.': 'Measure your habits and keep the result in **your health file**. Tests don’t diagnose.',
    'Sağlık dosyamda gör': 'See in my health file', 'Sonucumu Sağlık Dosyama kaydet ve uzmana ilet': 'Save my result to My Health File and send it to my expert',
    'Yeniden çöz': 'Retake', 'Bu test **bilgilendirme** amaçlıdır, teşhis koymaz.': 'This test is for **information** only; it doesn’t diagnose.',
    'Test bulunamadı': 'Test not found', 'Bu başlıkta henüz test yok. **Diğer testlere** göz at.': 'No tests under this heading yet. Browse **other tests**.'
  });
  // Sağlık: "Son bir ayda kilon **1,2 kg azaldı**." (dönem + ölçü + değişim; değişim küçük harfli)
  const DONEM = {'iki haftada': 'the last two weeks', 'bir ayda': 'the last month', 'üç ayda': 'the last three months', 'altı ayda': 'the last six months', 'bir yılda': 'the last year'};
  const OLCU = {'kilon': 'your weight', 'bel ölçün': 'your waist', 'yağ oranın': 'your body fat'};
  const degisim = (s, Y) => {
    if (s === 'değişmedi') return 'didn’t change';
    const m = s.match(/^([\d.,]+) (kg|cm|%) (azaldı|arttı)$/u);
    if (!m) return null;
    const n = Y.sayi(m[1]), b = m[2] === '%' ? `${n} points` : `${n} ${m[2]}`;
    return `${m[3] === 'azaldı' ? 'went down' : 'went up'} ${b}`;
  };
  C.kalip([
    [/^Son (iki haftada|bir ayda|üç ayda|altı ayda|bir yılda) (kilon|bel ölçün|yağ oranın) \*\*(.+?)\*\*\.( Soluk çizgi tartın, kalın çizgi eğilimin\.)?$/u, (m, Y) => {
      const d = degisim(m[3], Y); if (!d) return null;
      const o = OLCU[m[2]];
      return `Over ${DONEM[m[1]]}, ${o} **${d}**.${m[4] ? ' The faint line is your weigh-ins, the bold line your trend.' : ''}`;
    }],
    ['{} için **en az iki ölçüm** gerekir.', '{} needs **at least two measurements**.'],
    ['{} grafiği', '{} chart'], ['{#}/{#} aralıkta', '{}/{} in range'],
    ['**{#} değerin {#} tanesi** referans aralığında. Sonuçlarını diyetisyeninle ve hekiminle değerlendir.', '**{2} of {1} values** are in the reference range. Review your results with your dietitian and your doctor.'],
    ['Son **1 günde** günlük ortalaman.', 'Your daily average over the last **1 day**.'], ['Son **{#} günde** günlük ortalaman.', 'Your daily average over the last **{} days**.'],
    ['Açtığın bilgileri **{}** görebilir; hiçbiri kendiliğinden açılmaz. Tabakta “Diyetisyenim görsün” anahtarını kapattığın kayıt **paylaşılmaz**.', '**{}** can see what you turn on; nothing turns on by itself. An entry where you switch off “Let my dietitian see it” on the plate **isn’t shared**.'],
    ['{} bağlı ama **eşitleme durdu**; yeni veri okunmuyor. Rıza verirsen kaldığı yerden sürer.', '{} is connected but **syncing has stopped**; no new data is being read. Give consent and it picks up where it left off.'],
    ['Son **{#} gün**, {} üzerinden. Tartından gelen kilolar **Ölçümlerin** grafiğine de işlenir.', 'Last **{} days**, via {}. Weights from your scale are also added to the **Your measurements** chart.'],
    ['Son {#} günde tartından **1 ölçüm** geldi; bunlar Ölçümlerin grafiğinde de görünür.', 'Your scale sent **1 measurement** in the last {} days; it also shows in the Your measurements chart.'],
    ['Son {#} günde tartından **{#} ölçüm** geldi; bunlar Ölçümlerin grafiğinde de görünür.', 'Your scale sent **{2} measurements** in the last {1} days; they also show in the Your measurements chart.'],
    ['Son **{#} gecenin** ortalaması; dün gece **{}** uyudun.', 'Average of the last **{} nights**; you slept **{}** last night.'],
    ['Tamamlanan günlerin ortalaması; bugün şimdiye dek **{} adım**.', 'Average of completed days; **{} steps** so far today.'],
    ['{#} gün toplam', '{}-day total'], ['1 fotoğraflı öğün kaydı', '1 meal entry with a photo'], ['{} fotoğraflı öğün kaydı', '{} meal entries with photos'],
    ['**{}** paylaşılıyor', 'Sharing **{}**'], ['**{}** paylaşımı kapatıldı', 'Stopped sharing **{}**'],
    // tabak-kur
    ['puanını {#} civarına çıkarabilirsin', 'raise your score to about {}'],
    ['Tabağında **{} oranı** düşük kaldı. Yanına {} ekleyerek {}.', 'The **{} share** on your plate is low. Add {} to {}.'],
    ['**{} ağırlığı** yüksek. Muadilini bulup tabağı dengeleyebilirsin.', '**{}** is too heavy. Find a swap to balance your plate.'],
    ['{} çıkar', 'Remove {}'], ['**{}** tabağa eklendi', '**{}** added to your plate'],
    // tercihler
    ['pencere {}–{}', 'window {}–{}'], ['ilk öğün {}', 'first meal {}'], ['{} · hedef {}', '{} · goal {}'],
    ['**{}** ile çalıştığın için planındaki değerler esastır.', 'Since you work with **{}**, the values in your plan take priority.'],
    // testler
    ['Bu gruptaki **{#} testin {#} tanesi** burada; tamamı dadadiet.com’da.', '**{2} of the {1} tests** in this group are here; all of them are on dadadiet.com.'],
    ['Sonucun: {}', 'Your result: {}'], ['Tüm {#} testi gör', 'See all {} tests']
  ]);
})();

// ---------------------------------------------------------------- uzman-bul, uzman-profil, uzman-sohbet, uzman
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    // uzman-bul
    'Uzmanlık': 'Specialty', 'Takvimde': 'See calendar', 'Son eşleşmen': 'Your last match', 'Üç soruda en yakın eşleşme': 'Your closest match in three questions',
    'Bu seçimlere uyan uzman yok. **Seçimlerini temizleyip** yeniden bakabilirsin.': 'No experts match these choices. **Clear your choices** and look again.',
    'Uzman bulunamadı': 'No experts found', 'Süz': 'Filter', 'İstersen atla': 'Skip if you like',
    'Yanıtlarına göre **eşleşme nedenlerini** kartlarda görebilirsin.': 'Each card shows **why it matches** your answers.',
    'sana en yakın uzmanları': 'the closest matches', 'tıbbi teşhis ya da tedavi sağlamaz': 'doesn’t provide medical diagnosis or treatment',
    'Saatini bir sonraki adımda seçersin. **Bu adımda ödeme alınmaz.**': 'You’ll pick your time in the next step. **No payment is taken at this step.**', 'Saat seç': 'Pick a time',
    'Uzmanları filtrele': 'Filter experts', 'Uygun diyetisyen yok': 'No matching dietitians',
    'Seçtiğin filtrelere uyan diyetisyen bulamadık. **Filtreleri gevşetip** yeniden dene.': 'We couldn’t find a dietitian matching your filters. **Loosen the filters** and try again.',
    'Filtresiz listele': 'List without filters', 'Uzman eşleşmesi': 'Expert match', 'Uzman': 'Expert', 'Uzman ara': 'Search experts', 'Tüm diyetisyenler': 'All dietitians', 'Uzmanları gör': 'See experts',
    // uzman-profil
    'Sabah': 'Morning', 'Öğleden sonra': 'Afternoon', 'Bu gün **görüşme yok**. Başka bir gün seçebilirsin.': '**No sessions** this day. You can pick another day.',
    'Bu günün saatleri **dolu**. Başka bir gün seçebilirsin.': 'This day is **fully booked**. You can pick another day.', 'Deneyim': 'Experience', 'Seans süresi': 'Session length',
    'Kalan görüşme': 'Sessions left', 'Saati onayla': 'Confirm time', 'Randevu iste': 'Request appointment', 'Tutar': 'Amount',
    'Önceki saatin **yeni saatle değişir**. Görüşme hakkın etkilenmez.': 'Your previous time **is replaced by the new one**. Your session credit isn’t affected.',
    'Görüşme hakkından **1 görüşme** kullanılır.': '**1 session** is used from your credits.',
    'Talebin diyetisyene iletilir. **Onaylandığında** bildirim alırsın; bu adımda ödeme alınmaz.': 'Your request goes to the dietitian. You’ll get a notification **once it’s approved**; no payment is taken at this step.',
    'Görüşmeyi onayla': 'Confirm session', 'Randevu talebi': 'Appointment request', 'Sağlık dosyamı paylaş': 'Share my health file', 'İstediğin zaman kapatabilirsin': 'You can turn it off anytime',
    'Talebin **diyetisyene iletildi**': 'Your request was **sent to the dietitian**', 'Bu profil burada değil': 'This profile isn’t here',
    'Bağlantı eskimiş olabilir. **Diyetisyenlere dönüp** sana uygun olanı seçebilirsin.': 'The link may be out of date. **Go back to dietitians** and pick one that suits you.',
    'Diyetisyenlere dön': 'Back to dietitians', 'Paketin': 'Your package', 'Görüşme saatini değiştir': 'Change session time', 'Randevu saati': 'Appointment time',
    'Diyetisyeninle doğrudan iletişim kurmak için kaydol.': 'Sign up to contact your dietitian directly.',
    'Gebelik, kronik hastalık veya düzenli ilaç kullanımı varsa bir plana başlamadan önce diyetisyenine ve hekimine danış.': 'If you’re pregnant, have a chronic condition or take medication regularly, talk to your dietitian and your doctor before starting a plan.',
    // uzman-sohbet
    'Görüşmeyi öne alabilir miyiz?': 'Can we move the session earlier?', 'Su hedefim ne kadar?': 'What’s my water goal?', 'Lokantada ne seçeyim?': 'What should I pick at a restaurant?',
    'Tahlilini aldım, teşekkürler. **Görüşmemizde** birlikte bakalım.': 'Got your lab results, thanks. Let’s go over them **in our session**.',
    'Takvimime bakıp döneceğim. Uzmanım ekranından **saati kendin de** değiştirebilirsin.': 'I’ll check my calendar and get back to you. You can also **change the time yourself** from the My Expert screen.',
    'Izgara ya da buğulama bir protein, yanına salata iyi olur. **Menüyü okutup** seçimini bana yaz.': 'A grilled or steamed protein with a salad on the side is a good pick. **Scan the menu** and tell me what you chose.',
    'Teşekkürler, **ölçümlerini** dosyandan görüyorum. Görüşmemizde eğilime birlikte bakarız.': 'Thanks, I can see **your measurements** in your file. We’ll look at the trend together in our session.',
    'Not aldım. Gerekirse **haftalık menünde** küçük bir değişiklik yaparız.': 'Noted. If needed, we’ll make a small change to **your weekly menu**.',
    'Yazıyor': 'Typing', 'Henüz mesaj yok': 'No messages yet', 'Diyetisyenine sorunu yaz; yanıtı **bildirimle** haber verilir.': 'Write your question to your dietitian; you’ll get **a notification** when they reply.',
    'İlk mesajını yaz': 'Write your first message', 'Görüşmeler': 'Conversations', 'Sohbet için bir uzman seç': 'Pick an expert to chat with',
    'Diyetisyeninle **şifreli mesajlaşma** paketle birlikte açılır.': '**Encrypted messaging** with your dietitian opens with a package.', 'Uzman bul': 'Find an expert',
    'Son tahlilimi gönderiyorum.': 'Sending my latest lab results.', 'Ölçüm özeti': 'Measurement summary', 'Bugünkü öğünlerimi gönderiyorum.': 'Sending today’s meals.',
    'Son tahlilim': 'My latest lab results', 'Paylaşılmıyor · açmak için dokun': 'Not shared · tap to turn on', 'Son ölçümüm': 'My latest measurement',
    'Bugünkü öğünlerim': 'Today’s meals', 'Tabağımı fotoğrafla': 'Photograph my plate', 'Eklediğin dosyaları **yalnız sen ve diyetisyenin** görürsün.': 'Only **you and your dietitian** can see the files you add.',
    'Sesli mesaj gönderdim.': 'I sent a voice message.',
    // uzman
    'Kilo ve bel ölçünü gir': 'Enter your weight and waist', 'Sağlık dosyana eklenir': 'Added to your health file', 'Su kayıtlarına göz at': 'Look over your water log',
    'Görüşmede su hedefini konuşacaksınız': 'You’ll talk about your water goal in the session', 'Bu haftanın menüsünü oku': 'Read this week’s menu',
    'Zorlandığın öğünü not et': 'Note the meal you struggle with', 'Seansa katıl': 'Join session', 'Diyetisyenin görüşmede seni bekliyor': 'Your dietitian is waiting for you in the session',
    'Şifreli sohbet': 'Encrypted chat', 'Tabakların paylaşılmıyor': 'Your plates aren’t shared', 'Açarsan diyetisyenin burada görür': 'If you turn it on, your dietitian sees them here',
    'Diyetisyenin burada görür': 'Your dietitian sees them here', 'Onay bekliyor': 'Awaiting approval',
    'Diyetisyen **onayladığında** bildirim alırsın. Bu adımda ödeme alınmaz.': 'You’ll get a notification **when the dietitian approves**. No payment is taken at this step.',
    'Talebi geri çek': 'Withdraw request', 'Görüşmedesin': 'You’re in a session', 'Kameran ve mikrofonun **görüşme boyunca** senin kontrolünde.': 'Your camera and microphone stay in your control **for the whole session**.',
    'Mikrofon': 'Microphone', 'Görüşmeyi bitir': 'End session', 'Görüşme **tamamlandı**': 'Session **complete**', 'Saati değiştir': 'Change time', 'Görüşmeyi iptal et': 'Cancel session',
    'Görüşme iptal edildi': 'Session canceled', 'Uzmanlık ve paketler': 'Specialties and packages', 'Bekleyen talebin': 'Your pending request', 'Görüşmelerin': 'Your sessions',
    'Yaklaşan': 'Upcoming', 'Öğün geri bildirimleri': 'Meal feedback', 'Bu haftanın menüsü': 'This week’s menu', 'Paylaşıldı': 'Shared', 'Diyetisyen gördü': 'Seen by dietitian',
    'Yanında bir diyetisyen': 'A dietitian by your side', 'Görüşme, menü ve mesaj tek yerde': 'Sessions, menus and messages in one place',
    'Üç soruyla **sana uygun uzmanı** bulabilir ya da listeden kendin seçebilirsin.': 'Find **the right expert for you** with three questions, or pick one from the list yourself.',
    'Diyetisyeninle neler yaparsın': 'What you do with your dietitian', '**Haftalık menü** sana göre hazırlanır': '**A weekly menu** is prepared for you',
    '**Şifreli mesajla** sorularını sorarsın': 'You ask your questions **by encrypted message**', '**Sağlık dosyanı** izin verirsen görür': 'They see **your health file** if you allow it',
    'Geri çek': 'Withdraw', 'Talep geri çekildi': 'Request withdrawn'
  });
  C.kalip([
    // uzman-bul
    ['1 uzman sana yakın', '1 expert is a close match'], ['{#} uzman sana yakın', '{} experts are close matches'],
    [/^“\*\*(.+?)\*\*” için uzman bulamadık\. Daha kısa yazmayı ya da \*\*seçimlerini temizlemeyi\*\* dene\.$/u, m => `We couldn’t find an expert for “**${m[1]}**”. Try a shorter search or **clearing your choices**.`],
    ['**Hedefin:** {} alanında çalışıyor', '**Your goal:** works in {}'], ['**Hedefin:** {} bu uzmanın alanı değil', '**Your goal:** {} isn’t this expert’s field'],
    ['**Görüşme:** {} görüşüyor', '**Sessions:** {}'], ['**Görüşme:** yalnız {}', '**Sessions:** {} only'],
    ['**İlk uygun saat:** {}', '**First available:** {}'],
    ['Sana yakın 1 uzman', '1 expert close to you'], ['Sana yakın {#} uzman', '{} experts close to you'],
    ['1 uzmanı gör', 'See 1 expert'], ['{} uzmanı gör', 'See {} experts'],
    // uzman-profil
    ['{} paketin', 'Your {} package'],
    ['**1 görüşme hakkın** var, paketin **{}** tarihinde bitiyor.', 'You have **1 session left**; your package ends on **{}**.'],
    ['**{#} görüşme hakkın** var, paketin **{}** tarihinde bitiyor.', 'You have **{} sessions left**; your package ends on **{}**.'],
    ['Görüşmen **{} {}** için planlandı', 'Your session is set for **{} {}**'],
    ['Bu talep **{}** için bekleyen talebinin yerine geçer.', 'This request replaces your pending request with **{}**.'],
    ['Diyetisyen görüşmesi **tıbbi teşhis ya da tedavi yerine geçmez**. {}', 'A dietitian session **isn’t a substitute for medical diagnosis or treatment**. {}'],
    // uzman-sohbet
    ['Hedefin **{} litre**. Öğleden sonra masanda dolu bir şişe tutmayı sürdür.', 'Your goal is **{} liters**. Keep a full bottle on your desk in the afternoon.'],
    ['Pencereni **{}** gibi kapatman yeterli. Zorlandığın gün olursa bana yaz.', 'Closing your window around **{}** is enough. Write to me on days you struggle.'],
    ['Mesajını aldım {}. Müsait olunca **ayrıntılı dönüş** yapacağım.', 'Got your message, {}. I’ll **reply in detail** when I’m free.'],
    ['Bugünkü tartım {} kg.', 'Today’s weigh-in: {} kg.'], ['Öğün günlüğü · {}', 'Meal log · {}'],
    // uzman
    ['Görüşme günü {} itibarıyla açılır', 'Opens at {} on the session day'],
    ['**1 görüşme hakkın** duruyor. Takvimden sana uyan saati seçebilirsin.', 'You still have **1 session**. Pick a time that suits you from the calendar.'],
    ['**{#} görüşme hakkın** duruyor. Takvimden sana uyan saati seçebilirsin.', 'You still have **{} sessions**. Pick a time that suits you from the calendar.'],
    ['Bu öğün **{}** için planlandı ve **{} kcal** tutuyor.', 'This meal is planned for **{}** and comes to **{} kcal**.'],
    ['{#} yeni', '{} new'],
    ['Diyetisyenin 1 tabağına not bıraktı', 'Your dietitian left a note on 1 plate'], ['Diyetisyenin {#} tabağına not bıraktı', 'Your dietitian left notes on {} plates'],
    ['Son not {}', 'Last note {}'], ['Bu görüşmede **{}** konuşulacak.', 'This session will cover **{}**.'],
    ['**{} {}** görüşmen iptal edilecek. Görüşme hakkın **paketinde kalır**.', 'Your **{} {}** session will be canceled. The session credit **stays in your package**.'],
    ['**{}** için gönderdiğin talep kaldırılacak.', 'Your request to **{}** will be removed.']
  ]);
})();

// ---------------------------------------------------------------- veri-izinleri
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'paylaşıma açıldı': 'shared', 'paylaşımı kapatıldı': 'sharing turned off', 'Sağlık uygulaman': 'Your health app', 'değişmedi': 'no change',
    'ilk eşitleme bekleniyor': 'waiting for first sync', 'Cihaz verisi silindi': 'Device data deleted', 'Okunanlar': 'Read', 'Sağlık uygulamana yazılanlar': 'Written to your health app',
    'Dada Diet kayıtların': 'Your Dada Diet entries', 'Cihaz verisi paylaşımı kapatıldı': 'Device data sharing turned off',
    'Sağlık verilerin **özel nitelikli kişisel veridir**; Dada Diet bunları yalnız açık rızanla işler. Diyetisyenle paylaşım ayrı bir izindir.': 'Your health data is **special category personal data**; Dada Diet only processes it with your explicit consent. Sharing with a dietitian is a separate permission.',
    'Sağlık verisi açık rızası': 'Health data explicit consent', 'Verildi': 'Given', 'Verilmedi · veriler yalnız bu cihazda': 'Not given · data stays on this device only',
    'Boy, kilo ve ölçümlerin': 'Your height, weight and measurements', 'Kalori ve öğün planı için': 'For calorie and meal planning', 'Önerileri süzmek için': 'To filter suggestions',
    'Su, duygu, öğün ve tabak fotoğrafların': 'Your water, mood, meal and plate photos', 'Günlüğün ve Sağlık dosyan için': 'For your log and health file',
    'Sağlık uygulamalarından gelen veri': 'Data from health apps', 'Bu rızaya bağlı ayrı kapsam; aşağıda ayrıca onaylarsın': 'A separate scope under this consent; you approve it separately below',
    'Rıza metni': 'Consent text', 'Verilmedi · genel rızanla birlikte istenir': 'Not given · requested with your general consent', 'Verilmedi · cihaz verisi okunmaz': 'Not given · device data isn’t read',
    'Apple Health ya da Health Connect’ten okunan veri de **sağlık verisidir**. Okunması için bu kapsama ayrıca rıza verirsin; genel açık rızanı geri alırsan bu kapsam da durur.': 'Data read from Apple Health or Health Connect is **health data** too. You give separate consent to this scope for it to be read; if you withdraw your general explicit consent, this scope stops as well.',
    'Bağlı sağlık uygulaman yok': 'No health app connected', 'Bağlı · eşitleme durdu, rıza gerekli': 'Connected · sync stopped, consent needed',
    'Sağlık uygulaması rıza metni': 'Health app consent text', 'Amaçlar, paylaşım ve hakların': 'Purposes, sharing and your rights',
    'Önce sağlık uygulaması rızası gerekir': 'Health app consent is needed first', 'Paylaşmak istediğin türü aç': 'Turn on the types you want to share',
    'Kapalı · diyetisyenin görmez': 'Off · your dietitian can’t see it', 'Cihaz verimi paylaş': 'Share my device data',
    'Önce **sağlık uygulaması rızanı** ver; sonra neyi paylaşacağını tek tek seçersin.': 'Give **your health app consent** first; then you choose what to share, one by one.',
    'Karar senin; onaylamazsan diyetisyenin **bu veriyi göremez**.': 'It’s your call; if you don’t approve, your dietitian **can’t see this data**.', 'Reddet': 'Decline',
    'Bir diyetisyenle çalışmaya başladığında **neyi paylaşacağını** buradan seçersin.': 'When you start working with a dietitian, you choose **what to share** here.',
    'Danışan özetindeki görünümün': 'How you appear in the client summary', 'Şu an hiçbir verini görmüyor': 'Can’t see any of your data right now',
    'Diyetisyenimle paylaş': 'Share with my dietitian', 'Hiçbir veri paylaşılmıyor': 'No data shared', 'Süreli izin ver': 'Grant for a set time', 'Bütün izinleri geri çek': 'Revoke all permissions',
    'İzin hareketlerin': 'Your permission history', 'Henüz **izin hareketin** yok.': 'No **permission activity** yet.', 'Henüz **erişim kaydı** yok.': 'No **access records** yet.',
    'Cihaz verin': 'Your device data', 'Cihaz verimi dışa aktar': 'Export my device data', 'Adım, kilo ve uyku kayıtların tek dosyada': 'Your step, weight and sleep entries in one file',
    'Cihaz verimi sil': 'Delete my device data', 'Erişim kaydın dahil tek arşivde': 'In one archive, access log included', 'Verilerimin silinmesini iste': 'Request deletion of my data',
    'Kimliğin doğrulandıktan sonra işlenir': 'Processed after your identity is verified', 'Açık rıza': 'Explicit consent', 'Sağlık uygulamaları': 'Health apps',
    'Bekleyen istekler': 'Pending requests', 'Diyetisyenle paylaşım': 'Sharing with your dietitian', 'Cihaz verisi paylaşımı': 'Device data sharing', 'Hakların': 'Your rights',
    'Paylaşılacak veriler': 'Data to share', 'İzin süresi': 'Permission length', 'İzni ver': 'Grant permission', 'En az **bir veri türü** seç.': 'Pick at least **one data type**.',
    'geri çekene kadar': 'until you revoke it', 'Sağlık uygulaması verisi': 'Health app data', 'genel açık rızaya': 'general explicit consent',
    'Sağlık verilerimin işlenmesine açık rıza veriyorum': 'I give explicit consent to the processing of my health data',
    'Sağlık uygulaması verisi için açık rıza verildi': 'Explicit consent given for health app data', '**Açık rızan** kaydedildi': '**Your explicit consent** is saved',
    'Cihazdan': 'From device', 'Henüz hiçbir veriyi paylaşmıyorsun': 'You’re not sharing any data yet',
    'Bir diyetisyenle çalışmaya başladığında **neyi paylaşacağını** tek tek seçersin.': 'When you start working with a dietitian, you choose **what to share**, one by one.',
    'Paylaşacaklarını seç': 'Choose what to share', 'Paylaşılacak **cihaz kaydın** yok.': 'You have no **device entries** to share.', 'Elle girdiklerin': 'Entered manually',
    'Ayrıca gördükleri': 'They also see', 'Görmedikleri': 'They don’t see', 'Paylaşım kapalı': 'Sharing off',
    'Bir türü kapattığında diyetisyenin **o veriyi artık görmez**.': 'When you turn a type off, your dietitian **no longer sees that data**.',
    'Cihaz verini dışa aktar': 'Export your device data',
    'Sağlık uygulamandan gelen kayıtların **makine okunur dosya** olarak hazırlanır; indirme bağlantısı e-postana gelir.': 'Entries from your health app are prepared as a **machine-readable file**; the download link goes to your email.',
    'Veri türleri': 'Data types', 'Dosya biçimi': 'File format', 'Dosyayı hazırla': 'Prepare file', 'Cihaz verisi dışa aktarıldı': 'Device data exported',
    'Cihaz verin silinsin mi?': 'Delete your device data?', 'sağlık uygulaman': 'your health app', 'Cihaz verin **silindi**': 'Your device data is **deleted**',
    'Rızanı geri al': 'Withdraw consent', ', sağlık uygulamandan veri okunmaz': ', no data is read from your health app',
    'Sağlık verisi açık rızası geri alındı': 'Health data explicit consent withdrawn', '**Açık rızanı** geri aldın': 'You withdrew **your explicit consent**',
    'Bütün izinler geri çekilsin mi?': 'Revoke all permissions?', 'Diyetisyenin **hiçbir sağlık verini** göremez. İstediğin zaman yeniden açabilirsin.': 'Your dietitian **can’t see any of your health data**. You can turn it back on anytime.',
    'Bütün erişimler **durdu**': 'All access **stopped**', 'İzin isteği **reddedildi**': 'Permission request **declined**',
    'Sağlık uygulaması rızanı geri al': 'Withdraw health app consent',
    'Sağlık uygulamandan **yeni veri okunmaz**, bağlantın duraklar ve cihaz verisi paylaşımın kapanır. Mevcut cihaz kayıtların sen silmedikçe saklanır.': '**No new data is read** from your health app, your connection pauses and device data sharing turns off. Your existing device entries are kept unless you delete them.',
    'Sağlık uygulaması verisi rızası geri alındı': 'Health app data consent withdrawn', 'Sağlık uygulaması **rızanı geri aldın**': 'You **withdrew your health app consent**',
    'Paylaşmak istediğin **türü tek tek aç**': '**Turn on each type** you want to share', 'Cihaz verisi paylaşımı **kapatıldı**': 'Device data sharing **turned off**',
    'ölçüm kayıtların': 'your measurements', 'tahlil kayıtların': 'your lab results', 'ölçüm ve tahlil kayıtların': 'your measurements and lab results'
  });
  C.kalip([
    ['{} paylaşıma açıldı', '{} shared'], ['{} paylaşımı kapatıldı', '{} sharing turned off'],
    ['{} cihaz paylaşımı açıldı', '{} device sharing turned on'], ['{} cihaz paylaşımı kapatıldı', '{} device sharing turned off'],
    ['son eşitleme {}', 'last sync {}'], ['{} verisi silindi', '{} data deleted'], ['Verildi · {}', 'Given · {}'],
    ['1 veri türü açık', '1 data type on'], ['{#} veri türü açık', '{} data types on'],
    ['Cihaz verin ölçümlerinden **ayrı bir izindir**; kapalıyken {} bu veriyi görmez.', 'Your device data is **a separate permission** from your measurements; while it’s off, {} can’t see it.'],
    ['{} Onaylarsan **{}** paylaşılır.', '{} If you approve, **{}** will be shared.'],
    ['Hiçbir veri türü kendiliğinden açılmaz; **{}** yalnız senin açtığın türleri görür. Değişiklik anında kaydedilir ve diyetisyen paneline yansır.', 'No data type turns on by itself; **{}** only sees the types you turn on. Changes save instantly and show up in the dietitian panel.'],
    ['{} · {} · görüntüleme', '{} · {} · viewed'], ['{} tarihinde silindi', 'Deleted on {}'],
    ['Son dosya {} · {}', 'Last file {} · {}'],
    ['1 günlük kayıt · elle girdiklerin kalır', '1 day of entries · manual entries stay'], ['{#} günlük kayıt · elle girdiklerin kalır', '{} days of entries · manual entries stay'],
    ['**{}** seçtiğin verileri seçtiğin süre boyunca görür; istediğin an geri çekebilirsin.', '**{}** sees the data you pick for the time you pick; you can revoke it anytime.'],
    ['{} tarihine kadar', 'until {}'],
    ['**{}** için {} izin verildi', 'Permission granted for **{}**: {}'], ['**{#} veri türü** için izin verildi', 'Permission granted for **{} data types**'],
    ['**{}** şu an sağlık verilerinden hiçbirini görmüyor. Neyi paylaşacağını tek tek seçersin; seçmediğin tür kapalı kalır.', '**{}** can’t see any of your health data right now. You choose what to share one by one; any type you don’t pick stays off.'],
    ['Günlük ort. · bugün {}', 'Daily avg. · today {}'], ['Gece ort. · dün gece {}', 'Nightly avg. · last night {}'],
    ['{} (cihaz)', '{} (device)'],
    ['**{}** danışan özetinde seni böyle görür. Sağlık uygulamandan gelenler **Cihazdan**, elle girdiklerin **Elle** etiketiyle ayrı gösterilir.', 'This is how **{}** sees you in the client summary. Data from your health app is labeled **From device**, and what you enter manually is labeled **Manual**.'],
    ['Danışan özeti · son {#} gün', 'Client summary · last {} days'],
    ['1 günlük kayıt', '1 day of entries'], ['{#} günlük kayıt', '{} days of entries'],
    ['Dosyan hazır; bağlantı **{}** adresine gönderildi', 'Your file is ready; the link was sent to **{}**'],
    ['Sağlık uygulamandan gelen **{#} günlük adım, kilo ve uyku kaydın** Dada Diet’ten silinir. Elle girdiğin ölçümler kalır, {} içindeki verine dokunulmaz. Bu işlem geri alınamaz.', '**{} days of step, weight and sleep entries** from your health app are deleted from Dada Diet. Measurements you entered manually stay, and your data in {} isn’t touched. This can’t be undone.'],
    [/^Yeni sağlık kaydın \*\*hesabına aktarılmaz\*\*, hassasiyetlerin önerilerde kullanılmaz(, sağlık uygulamandan veri okunmaz)?\. Mevcut kayıtların sen silmedikçe saklanır\.$/u, m => `New health entries **aren’t added to your account**, your sensitivities aren’t used in suggestions${m[1] ? ', no data is read from your health app' : ''}. Your existing entries are kept unless you delete them.`],
    ['**{}** izni verildi; diyetisyenin artık görebilir', '**{}** permission granted; your dietitian can see it now'],
    ['{} isteği reddedildi', 'Request for {} declined']
  ]);
  // Kilo trendi alt satırı: "3 tartım · 30 günde 1,2 kg azaldı".
  C.kalip([[/^(\d+) tartım · (\d+) günde (.+)$/u, (m, Y) => { const f = Y.cevir(m[3]); return f ? `${m[1]} ${m[1] === '1' ? 'weigh-in' : 'weigh-ins'} · ${f} in ${m[2]} days` : null; }]]);
})();

// ---------------------------------------------------------------- yasal, yetki-yok
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Eşleşen metin yok': 'No matching text', 'Aramayı temizle': 'Clear search', 'Metin ara': 'Search texts', 'Bu metni bulamadık': 'We couldn’t find this text',
    'Adres değişmiş ya da bağlantı eskimiş olabilir. **Bütün metinler** Yasal Metinler sayfasında.': 'The address may have changed or the link may be out of date. **All texts** are on the Legal Texts page.',
    'Metin henüz yayımlanmadı': 'Text not published yet',
    'Metin yayımlandığında burada okunabilecek. **Yayımlanan bütün metinler** Yasal Metinler sayfasında.': 'You’ll be able to read it here once it’s published. **All published texts** are on the Legal Texts page.',
    'Önceki metin': 'Previous text', 'Sonraki metin': 'Next text',
    // yetki-yok
    'E-posta doğrulama bağlantısını açtın ama şu an **farklı bir hesapla** giriş yapmış durumdasın. Doğrulama bu yüzden tamamlanmadı.': 'You opened an email verification link, but you’re signed in with **a different account** right now. So the verification wasn’t completed.',
    'Şifre sıfırlama bağlantısını açtın ama şu an **farklı bir hesapla** giriş yapmış durumdasın. Yeni şifre ekranı bu yüzden açılmadı.': 'You opened a password reset link, but you’re signed in with **a different account** right now. So the new password screen didn’t open.',
    'Hesap silme onay bağlantısını açtın ama şu an **farklı bir hesapla** giriş yapmış durumdasın. Açık olan hesabında hiçbir şey değişmedi.': 'You opened an account deletion confirmation link, but you’re signed in with **a different account** right now. Nothing changed in the account you’re signed in to.',
    'Bu cihazdaki hesap': 'Account on this device', 'Bu bağlantı başka bir hesaba ait': 'This link belongs to another account', 'Hesaplar': 'Accounts',
    'Şu an açık olan hesap': 'Account signed in now', 'Bağlantının ait olduğu hesap': 'Account the link belongs to', 'E-postandaki hesap': 'Account in your email',
    'Bu hesapta kal': 'Stay in this account', 'Bu bölüm sana kapalı': 'This section isn’t available to you',
    'Bu içerik **açık olan hesabına** tanımlı değil. Yanlış hesapla girmiş olabilirsin.': 'This content isn’t assigned to **the account you’re signed in to**. You may have signed in with the wrong account.',
    'Olası sebepler': 'Possible reasons', 'Farklı bir hesap': 'A different account', 'Doğru hesapla giriş yaptığında bu bölüm açılır.': 'This section opens when you sign in with the right account.',
    'Başkasının bağlantısı': 'Someone else’s link', 'Bağlantı sana başka bir hesaptan gönderilmiş olabilir.': 'The link may have been sent to you from another account.',
    'Çıkıştan sonra bağlantıyı **doğru hesapla** yeniden açabilirsin.': 'After signing out, you can open the link again **with the right account**.',
    'Çıkıştan sonra **bağlantının sayfası** açılır.': '**The link’s page** opens after you sign out.'
  });
  C.kalip([
    ['Sürüm {}', 'Version {}'], ['Son güncelleme {}', 'Last updated {}'], ['1 başlık', '1 heading'], ['{#} başlık', '{} headings'],
    ['Bölüm: {}', 'Section: {}'],
    [/^\*\*(.+?)\*\* için bir metin bulamadık\. Başka bir kelimeyle dene ya da aramayı temizle\.$/u, m => `We couldn’t find a text for **${m[1]}**. Try another word or clear the search.`],
    ['1 metin bulundu', '1 text found'], ['{#} metin bulundu', '{} texts found'],
    ['{} henüz yayımlanmadı', '{} hasn’t been published yet'],
    [/^Yürürlük tarihi: ([^.]+)\.(?: (.+))?$/u, (m, Y) => { const t = Y.cevir(m[1]), a = m[2] ? Y.cevir(m[2]) : ''; return t && a != null ? `Effective date: ${t}.${m[2] ? ` ${a}` : ''}` : null; }],
    ['Bu cihazdaki **kayıtların ve tercihlerin** silinir. {}', '**Your entries and preferences** on this device are deleted. {}']
  ]);
})();

// ---------------------------------------------------------------- Bu grubun ekranlarında başka sözlük/kalıptan yanlış ya da yarım çıkan metinler
// Tam metin sözlükte kalıptan önce gelir; burada yalnız bu ekranlarda görünen anahtarlar düzeltilir (bkz. rapor-ekranlar-3.md "LEAD İÇİN").
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Kademen, rozetlerin ve puanın': 'Your tier, badges and points', 'Sık sorulanlar ve destek taleplerin': 'FAQ and your support requests',
    'Hassasiyet ve kronik durum': 'Sensitivities and chronic conditions', 'Hassasiyet ve alerjenler': 'Sensitivities and allergens', 'Hassasiyet ve kronik durumun': 'Your sensitivities and chronic conditions',
    '**açık rıza veriyorum**': '**I give explicit consent**', '**dilediğin an geri alabilirsin**': '**you can withdraw it any time**',
    'Apple Health ya da Health Connect’i bağla': 'Connect Apple Health or Health Connect', 'Dosya ekle': 'Add a file', 'Kimler için': 'Who it’s for',
    'kuruyemiş': 'nuts', 'Profili düzenle': 'Edit profile', 'Saatleri düzenle': 'Edit times', 'Tarih seçimini kaldır': 'Clear date selection',
    'Yüklediğin tahlil sonuçları': 'Lab results you uploaded',
    'Seçtiğin alerjenleri içeren besinler önerilerde **uyarıyla** görünür.': 'Foods containing the allergens you choose show up in suggestions **with a warning**.'
  });
  C.ayni(['karnıyarık', 'Karnıyarık']);
  // Uzman profili saat grupları: "Akşam" burada akşam saatleri (çekirdekte öğün adı Dinner).
  C.baglam('[data-ekran="uzman-profil"]', {'Akşam': 'Evening'});
})();

// ---------------------------------------------------------------- EN turunda bu grubun ekranlarında kalan birleşik metinler
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Pencere açıldı: Düzenle': 'Window open: Edit', 'Pencere kapanır: Planı değiştir': 'Window closes: Change plan',
    'Oruç başladı: Düzenle': 'Fast started: Edit', 'Hedef bitiş · ilk öğün: Planı değiştir': 'Goal end · first meal: Change plan',
    'Görüşme detayı': 'Session details', 'Görüşme planla': 'Plan a session',
    // uzman.js gün sekmesinin erişilebilirlik etiketi (DD.gunSekme ad'ı etiket olarak yazıyor)
    'menu-gun': 'Menu days'
  });
  const OGUN = ['Kahvaltı', 'Öğle Yemeği', 'Öğle', 'Ara Öğün', 'Ara öğün', 'Akşam Yemeği', 'Akşam', 'İkindi', 'Gece'];
  C.kalip([
    ['1 Sağlık Testi', '1 Health Test'], ['{#} Sağlık Testi', '{} Health Tests'],
    // Öğün saatleri satırı: "Kahvaltı 12.00 · Öğle Yemeği 16.00 · …" (parçalar ayraçla bölünür)
    [new RegExp(`^(${OGUN.join('|')}) (\\d{1,2}\\.\\d{2})$`, 'u'), (m, Y) => { const a = Y.cevir(m[1]); return a ? `${a} ${Y.sayi(m[2])}` : null; }]
  ]);
})();

// ---------------------------------------------------------------- telefon (widget kataloğu ve sistem yüzeyleri)
// iOS/Android sistem öğeleri gerçek İngilizce adlarıyla: Home Screen, Lock Screen, StandBy, Night Mode, Live Activity, Dynamic Island,
// Control Center, Quick Settings, Shortcuts, Customize, Add Widget, Done; Android asistanı Gemini. "Ritim" ekranı = Fasting (Oruç & Saatler).
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Dada Diet’e bir bardak su ekle': 'Add a glass of water to Dada Diet', 'Dada Diet’e öğle yemeğimi kaydet': 'Log my lunch in Dada Diet',
    'Oruç sana önerilmiyor': 'Fasting isn’t recommended for you', 'Sağlık bilgilerine göre sayaç kapalı': 'Timer off based on your health info',
    'Ritim’den bir plan seç': 'Pick a plan in Fasting', 'Haftalık planda günlük sayaç yok': 'Weekly plans have no daily timer', 'Oruç başlamadı': 'Fast not started',
    'Görüşme saati geldi': 'It’s time for your session', 'Orucun başladı. Sayaç Ritim’de ve kilit ekranında.': 'Your fast has started. The timer is in Fasting and on the Lock Screen.',
    'Widget durumu': 'Widget state', 'İlk gün': 'First day', 'Giriş yok': 'Signed out', 'Çevrimdışı': 'Offline', 'Pro’ya özel': 'Pro only',
    'Bugün’deki gerçek verin.': 'Your real data from Today.', 'Kayıt yokken: hedefler ve planlı öğünler durur, değerler sıfırdan başlar.': 'With no entries: goals and planned meals stay, values start from zero.',
    'Oturum yokken widget yalnız giriş ister.': 'When signed out, the widget only asks you to sign in.',
    'Diyetisyen sohbeti': 'Dietitian chat', 'Giriş': 'Sign in', 'Ne Yedim? kamerası': 'What Did I Eat? camera', 'Sesle kayıt': 'Voice log',
    'Geri dön': 'Go back', 'Uygulamada aç': 'Open in app',
    'Kalanın, alınan ve hedef bir bakışta; orta boyda makrolar, büyük boyda günün öğünleri ve su. Büyük boyda **Yedim** ve **+1 bardak** uygulamayı açmadan kaydeder.': 'What’s left, eaten and your goal at a glance; macros in the medium size, the day’s meals and water in the large size. In the large size, **I ate it** and **+1 glass** log without opening the app.',
    '**+1 bardak** düğmesi uygulamayı açmadan Bugün’deki su kaydına 200 ml ekler; widget’ın kendisine dokununca Bugün açılır.': 'The **+1 glass** button adds 200 ml to your water log in Today without opening the app; tapping the widget itself opens Today.',
    'Sıradaki öğün ve besinleri. **Yedim** planlı öğünü kaydeder; besin eklemek ya da fotoğraf çekmek uygulamada açılır (widget’ta yazı girilmez).': 'Your next meal and its foods. **I ate it** logs the planned meal; adding foods or taking a photo opens in the app (you can’t type in a widget).',
    'Oruç başlamadıysa hedef süren ve **Orucu başlat** düğmesi; başladıysa geçen süre, ilerleme ve **Orucu bitir**. Ritim ile aynı kayıt.': 'Before a fast: your goal length and a **Start fast** button; during one: elapsed time, progress and **End fast**. Same record as Fasting.',
    'Diyetisyeninden son mesaj ve sıradaki görüşme. **Yanıtla** sohbeti açar. Kilitliyken mesaj metni gizlenir.': 'Your dietitian’s latest message and your next session. **Reply** opens the chat. The message text is hidden while locked.',
    'Ana ekranda boş bir yere **basılı tut**.': '**Touch and hold** an empty area of the Home Screen.',
    'Sol üstteki **Düzenle**’ye, sonra **Widget Ekle**’ye dokun.': 'Tap **Edit** in the top left, then **Add Widget**.',
    '**Widget Ekle**’ye dokun, istediğin yere sürükle.': 'Tap **Add Widget** and drag it where you want.',
    '**Widget’lar**’a dokun, listede **Dada Diet**’i bul.': 'Tap **Widgets** and find **Dada Diet** in the list.',
    'Boyunu değiştirmek için widget’a basılı tut, **kenarlarından** çek; içerik boya göre değişir.': 'To resize, touch and hold the widget and drag **its edges**; the content adapts to the size.',
    'Widget': 'Widget', 'Nasıl eklenir': 'How to add', 'Günün burada': 'Your day here', 'Ritim’de başlat': 'Start in Fasting',
    'Android kilit ekranı: başlamış oruç yok': 'Android Lock Screen: no fast started',
    'Android’de oruç sayacı kilit ekranında **kalıcı bildirim** olarak durur: geçen süre akar, kalan süre ve ilerleme görünür; bildirimden orucu bitirebilirsin. Oruç başlamadıysa kilit ekranında Dada Diet’ten bir şey görünmez.': 'On Android, the fasting timer stays on the Lock Screen as an **ongoing notification**: elapsed time runs, time left and progress are shown, and you can end the fast from the notification. If no fast has started, nothing from Dada Diet shows on the Lock Screen.',
    'Nasıl açılır': 'How to turn it on', 'Dada Diet’e **bildirim izni** ver.': 'Give Dada Diet **notification permission**.',
    '**Ritim**’de orucu başlat; sayaç bildirim alanına ve kilit ekranına gelir.': 'Start a fast in **Fasting**; the timer appears in the notification shade and on the Lock Screen.',
    'Kilit ekranında görünmüyorsa telefonun **Ayarlar > Bildirimler** bölümünden kilit ekranı bildirimlerini aç.': 'If it doesn’t show on the Lock Screen, turn on lock screen notifications in your phone’s **Settings > Notifications**.',
    'Kilit ekranı': 'Lock Screen', 'StandBy ışığı': 'StandBy lighting', 'Gündüz': 'Day', 'Gece': 'Night',
    'iPhone şarjdayken yan duruyorsa ve kilitliyse **StandBy** açılır; widget’lar büyür, arka planları kalkar. Karanlık odada **gece görünümü** her şeyi kırmızı tona çeker. **+1 bardak** ve **Orucu başlat/bitir** burada da çalışır.': 'When your iPhone is charging, on its side and locked, **StandBy** turns on; widgets get bigger and lose their backgrounds. In a dark room, **Night Mode** turns everything red. **+1 glass** and **Start/End fast** work here too.',
    'iPhone’u **şarja tak**, yan çevir ve kilitli bırak (iOS 17 ve sonrası).': '**Put your iPhone on charge**, turn it on its side and leave it locked (iOS 17 and later).',
    'Widget’lardan birine **basılı tut**, kilidi aç, sol üstteki **+**’ya dokun.': '**Touch and hold** one of the widgets, unlock, and tap **+** in the top left.',
    'Listeden **Dada Diet**’i seç ve widget’ı ekle; iki yığının her biri ayrı düzenlenir.': 'Choose **Dada Diet** from the list and add the widget; each of the two stacks is edited separately.',
    'Gece görünümü için **Ayarlar > StandBy > Gece Modu**.': 'For Night Mode: **Settings > StandBy > Night Mode**.',
    'Kilit ekranında üç biçim: tarih satırında **satır içi** (sıradaki görüşme), saatin altında **daire** (kalan kalori, su) ve **dikdörtgen** (oruç). Telefonun yazı rengine uyar, tek renktir; dokununca uygulama ilgili ekranda açılır. Oruç başlamadıysa ilerleme gösterilmez.': 'Three shapes on the Lock Screen: **inline** on the date line (next session), and under the clock a **circular** one (calories left, water) and a **rectangular** one (fasting). They follow your phone’s text color in a single tint; tapping opens the app on the matching screen. If no fast has started, no progress is shown.',
    'Oruç **dikdörtgen widget’ında** baştan sona sürer; 16 saatlik oruçta da sayaç burada kalır. Canlı Etkinlik kartı en çok 8 saat güncellenir, sonra kilit ekranında en çok 4 saat daha durur.': 'Your fast runs from start to finish **in the rectangular widget**; even in a 16-hour fast the timer stays here. The Live Activity card updates for up to 8 hours, then stays on the Lock Screen for up to 4 more hours.',
    'Kilit ekranına **basılı tut**, **Özelleştir**’e ve **Kilit Ekranı**’na dokun.': '**Touch and hold** the Lock Screen, then tap **Customize** and **Lock Screen**.',
    'Saatin altındaki alana dokun, listeden **Dada Diet**’i seç; daire ya da dikdörtgen widget’ı ekle.': 'Tap the area under the clock, choose **Dada Diet** from the list and add a circular or rectangular widget.',
    'Satır içi widget için **tarihe** dokun ve Dada Diet’i seç.': 'For the inline widget, tap **the date** and choose Dada Diet.', '**Bitti**’ye dokun.': 'Tap **Done**.',
    'Paylaştığın sağlık bilgilerine göre **oruç sana önerilmiyor**; sayaç çıkmaz.': 'Based on the health information you shared, **fasting isn’t recommended for you**; no timer appears.',
    'Ritim’de bir plan seçip orucu başlattığında sayaç burada görünür.': 'When you pick a plan in Fasting and start a fast, the timer shows up here.',
    'Henüz başlamış bir orucun yok': 'You haven’t started a fast yet', 'Etkinlik': 'Activity',
    'Oruç başlayınca sayaç **kilit ekranına** ve **Dinamik Ada’ya** gelir; oruç yokken burada bir şey görünmez. Canlı Etkinlik en çok 8 saat güncellenir; uzun oruçta sayaç kilit ekranı widget’ında sürer.': 'When a fast starts, the timer appears on **the Lock Screen** and in **the Dynamic Island**; with no fast, nothing shows here. A Live Activity updates for up to 8 hours; in a long fast the timer continues in the Lock Screen widget.',
    'Oruç başlayınca sayaç **canlı bildirim** olarak bildirim alanına ve durum çubuğuna gelir; oruç yokken görünmez.': 'When a fast starts, the timer appears as a **live notification** in the notification shade and status bar; with no fast, it doesn’t show.',
    'Telefon açıkken: Dinamik Ada': 'Phone unlocked: Dynamic Island',
    'Kısa hali hep görünür; basılı tutunca genişler. Başka bir etkinlik de sürerken ikisi de minimal olur (Görüşme bölümünde).': 'The compact view is always visible; touch and hold to expand it. When another activity is also running, both go minimal (see the Session section).',
    'Telefon açıkken: durum çubuğu': 'Phone unlocked: status bar',
    'Sayaç saatin yanında çip olarak durur (Android 16 ve sonrası); aşağı çekince bildirimin tamamı açılır.': 'The timer sits as a chip next to the clock (Android 16 and later); pull down to open the full notification.',
    'Canlı Etkinlik en çok 8 saat': 'Live Activity: up to 8 hours',
    'iPhone bir Canlı Etkinliği en çok **8 saat** günceller; sonra Dinamik Ada’dan kalkar, kilit ekranında en çok **4 saat** daha durur. 16 saatlik oruçta sayaç **kilit ekranı widget’ında** ve Ritim’de baştan sona sürer.': 'iPhone updates a Live Activity for up to **8 hours**; then it leaves the Dynamic Island and stays on the Lock Screen for up to **4 more hours**. In a 16-hour fast, the timer runs start to finish **in the Lock Screen widget** and in Fasting.',
    'Sayaç Ritim’deki kaydınla saniye saniye akar; **Bitir** düğmesi uygulamayı açmadan orucu bitirir, kart da kalkar.': 'The timer runs second by second with your Fasting record; the **End** button ends the fast without opening the app, and the card goes away.',
    'Sayaç Ritim’deki kaydınla akar; bildirimden **Orucu bitir**, bildirime dokununca uygulama açılır. Android’de bu bildirim için süre sınırı yok.': 'The timer runs with your Fasting record; use **End fast** in the notification, or tap the notification to open the app. Android has no time limit for this notification.',
    '**Ritim**’de ya da widget’tan orucu başlat.': 'Start a fast in **Fasting** or from the widget.',
    'Canlı Etkinlik kilit ekranına ve Dinamik Ada’sı olan iPhone’larda adaya gelir; en çok 8 saat güncellenir.': 'The Live Activity appears on the Lock Screen and, on iPhones with a Dynamic Island, in the island; it updates for up to 8 hours.',
    'Orucun tamamı için kilit ekranına **Oruç** widget’ını ekle (Kilit ve StandBy bölümü).': 'For the whole fast, add the **Fasting** widget to your Lock Screen (Lock Screen & StandBy section).',
    'Kapatmak istersen: **Ayarlar > Dada Diet > Canlı Etkinlikler**.': 'To turn it off: **Settings > Dada Diet > Live Activities**.',
    'Durum çubuğu çipi Android 16 ve sonrasında görünür; eski sürümlerde sayaç bildirim alanında kalır.': 'The status bar chip shows on Android 16 and later; on older versions the timer stays in the notification shade.',
    'Görüşme planladığında, saati yaklaşınca geri sayım **kilit ekranına** gelir.': 'Once you plan a session, a countdown appears on **the Lock Screen** as the time gets close.',
    'Kilit ekranı: planlı görüşme yok': 'Lock Screen: no session planned', 'Diyetisyen görüşmesi': 'Dietitian session', 'Görüşmeye katıl': 'Join session',
    'Kısa halde kalan süre; basılı tutunca katılım düğmesi. Oruç da sürerken ikisi de minimal olur.': 'The compact view shows the time left; touch and hold for the join button. If a fast is also running, both go minimal.',
    'Dinamik Ada kısa hali: görüşmeye kalan süre': 'Dynamic Island compact view: time until session',
    'Dinamik Ada geniş hali: görüşme ve katıl düğmesi': 'Dynamic Island expanded view: session and join button',
    'Dinamik Ada, iki etkinlik: ikisi de minimal; görüşmenin kalan dakikası adaya bitişik, oruç halkası ayrı dairede': 'Dynamic Island, two activities: both minimal; the session’s minutes left attached to the island, the fasting ring in a separate circle',
    'Kalan süre saatin yanında çip olarak durur (Android 16 ve sonrası).': 'The time left sits as a chip next to the clock (Android 16 and later).',
    'Durum çubuğunda görüşmeye kalan süre': 'Time until session in the status bar',
    'Uzmanım’da görüşmen planlı olsun; kurulum gerekmez.': 'Have a session planned in My Expert; no setup needed.',
    'Katılım açılınca geri sayım **kilit ekranına** ve **Dinamik Ada’ya** gelir.': 'When joining opens, the countdown appears on **the Lock Screen** and in **the Dynamic Island**.',
    'Katılım açılınca geri sayım bildirim alanına gelir; Android 16 ve sonrasında durum çubuğunda çip olarak da durur.': 'When joining opens, the countdown appears in the notification shade; on Android 16 and later it also sits as a chip in the status bar.',
    // 16 saatlik oruç akışı
    '0. saat': 'Hour 0', '4. saat': 'Hour 4', '8. saat': 'Hour 8', '12. saat': 'Hour 12', '16. saat': 'Hour 16', 'Canlı Etkinlik': 'Live Activity',
    'Widget’a devir': 'Hand-off to widget', 'Widget’ta sayaç': 'Timer in widget',
    '**0. saat · Başlangıç.** Orucu başlattığında Canlı Etkinlik kilit ekranına ve Dinamik Ada’ya gelir; sayaç saniye saniye akar.': '**Hour 0 · Start.** When you start a fast, the Live Activity appears on the Lock Screen and in the Dynamic Island; the timer runs second by second.',
    '**4. saat.** Sayaç Canlı Etkinlik’te ve Ada’da akmaya devam eder; ilerleme çubuğu dolar.': '**Hour 4.** The timer keeps running in the Live Activity and the island; the progress bar fills.',
    '**8. saat · Devir.** iPhone bir Canlı Etkinliği en çok 8 saat günceller. Etkinlik “Orucun devam ediyor · Kalan süre widget’ta” son durumuyla biter; kart kilit ekranında kısa süre kalır, Ada’dan kalkar. Kalan süre kilit ekranı ve ana ekran widget’ında akar.': '**Hour 8 · Hand-off.** iPhone updates a Live Activity for up to 8 hours. The activity ends with a final state of “Your fast continues · Time left in widget”; the card stays briefly on the Lock Screen and leaves the island. The time left keeps running in the Lock Screen and Home Screen widgets.',
    '**8–16. saat.** Kalan süre kilit ekranı ve ana ekran widget’ında **sistem sayacıyla** akar: widget yeniden çizilmeden saniye saniye ilerler.': '**Hours 8–16.** The time left runs in the Lock Screen and Home Screen widgets **with the system timer**: it ticks second by second without the widget redrawing.',
    '**16. saat · Hedef.** Sayaç hedefe ulaşır; widget “Hedefine ulaştın” der. **Orucu bitir** ile yeme penceresi açılır.': '**Hour 16 · Goal.** The timer reaches the goal; the widget says “You reached your goal”. **End fast** opens your eating window.',
    'Ritim’de bitir': 'End in Fasting', 'kısa': 'compact', 'geniş': 'expanded', 'Orucun devam ediyor': 'Your fast continues', 'Kalan süre widget’ta': 'Time left in widget',
    'Android’de süre sınırı yok': 'No time limit on Android',
    'Canlı bildirim 16 saat boyunca bildirimde ve durum çubuğu çipinde akar; widget’a devir gerekmez. Ana ekran widget’ındaki sayaç da Chronometer ile kendiliğinden akar.': 'The live notification runs for all 16 hours in the notification and the status bar chip; no hand-off to the widget is needed. The Home Screen widget timer also runs on its own with Chronometer.',
    'Bildirim “Hedefine ulaştın” der; **Orucu bitir** ile pencere açılır.': 'The notification says “You reached your goal”; **End fast** opens the window.',
    'Sayaç bildirimde akar; kalan süre ve ilerleme görünür.': 'The timer runs in the notification; time left and progress are shown.', 'Akışın tamamı': 'The full flow',
    '16 saatlik oruç': '16-hour fast',
    // Denetim Merkezi / Hızlı Ayarlar
    'Giriş gerekli': 'Sign-in required', 'Uçak modu': 'Airplane Mode', 'Hücresel': 'Cellular', 'Rahatsız Etme': 'Do Not Disturb', 'El feneri': 'Flashlight',
    'Mobil veri': 'Mobile data', 'Rahatsız etmeyin': 'Do Not Disturb', 'Otomatik döndür': 'Auto-rotate', 'Konum': 'Location',
    'iPhone Denetim Merkezi': 'iPhone Control Center', 'Android Hızlı Ayarlar': 'Android Quick Settings', 'kullanılamaz, giriş gerekli': 'unavailable, sign-in required',
    'Kutucuk durumu': 'Tile state', 'Kullanılamaz': 'Unavailable',
    'Oturum yokken kutucuk kullanılamaz: soluk durur, dokunulmaz; alt satır “Giriş gerekli”.': 'When signed out, the tile is unavailable: it’s dimmed and can’t be tapped; the subtitle reads “Sign-in required”.',
    'Hazırken kutucuk pasiftir; dokununca kısa süre aktif görünür, 200 ml eklenir ve alt satır güncellenir.': 'When ready, the tile is inactive; tapping makes it look active for a moment, adds 200 ml and updates the subtitle.',
    '**Su ekle** denetimi Denetim Merkezi’nde, kilit ekranının alt köşelerinde ya da Eylem düğmesinde çalışır (iOS 18 ve sonrası); uygulama açılmadan bir bardak ekler.': 'The **Add water** control works in Control Center, in the bottom corners of the Lock Screen or on the Action button (iOS 18 and later); it adds a glass without opening the app.',
    '**Su ekle** kutucuğu Hızlı Ayarlar’da durur. Açılıp kapanan bir ayar olmadığı için hazırken **pasif** görünür; dokununca uygulama açılmadan bir bardak ekler, kısa süre **aktif** olur, alt satırda bugünkü toplam görünür. Oturum yokken **kullanılamaz**.': 'The **Add water** tile lives in Quick Settings. Since it isn’t an on/off setting, it looks **inactive** when ready; tapping adds a glass without opening the app, it turns **active** for a moment, and today’s total shows in the subtitle. When signed out it’s **unavailable**.',
    'Sağ üst köşeden aşağı kaydırıp **Denetim Merkezi**’ni aç.': 'Swipe down from the top-right corner to open **Control Center**.',
    'Boş bir yere basılı tut, **Denetim Ekle**’ye dokun.': 'Touch and hold an empty area, then tap **Add a Control**.',
    'Listeden **Dada Diet > Su ekle**’yi seç; boyutunu köşesinden çekerek büyütebilirsin.': 'Choose **Dada Diet > Add water** from the list; drag its corner to make it bigger.',
    'Ekranın üstünden **iki kez aşağı kaydır**.': '**Swipe down twice** from the top of the screen.', 'Kalem simgesine (**Düzenle**) dokun.': 'Tap the pencil icon (**Edit**).',
    '**Su ekle** kutucuğunu basılı tutup üstteki kutucukların arasına **sürükle**.': 'Touch and hold the **Add water** tile and **drag** it among the tiles at the top.',
    // Siri / Gemini
    'Su eklendi': 'Water added', 'Bugünkü **su hedefine** ulaştın': 'You reached today’s **water goal**',
    'Öğle yemeğin henüz boş': 'Your lunch is still empty', 'Planında bu öğün için besin yok': 'Your plan has no foods for this meal', '**Dada Diet’te aç**, ne yediğini ekle': '**Open Dada Diet** and add what you ate',
    'Siri': 'Siri', 'Gemini': 'Gemini', 'Dada Diet yüklüyken komutlar **hazırdır**; kurulum gerekmez.': 'With Dada Diet installed, the commands are **ready**; no setup needed.',
    'Tümünü **Kestirmeler** uygulamasında Dada Diet altında bulursun; dilersen birini ana ekrana ekle.': 'You’ll find them all under Dada Diet in the **Shortcuts** app; add one to your Home Screen if you like.',
    '**Gemini**’yi aç: güç düğmesine basılı tut ya da “Hey Google” de.': 'Open **Gemini**: press and hold the power button or say “Hey Google”.',
    'Bu özellik Android 16 ve sonrasında, Gemini’nin uygulama işlevlerini desteklediği telefonlarda çalışır. Desteklemiyorsa aynı kayıt, Dada Diet simgesine **basılı tutunca** açılan **Su ekle** kısayolundadır.': 'This works on Android 16 and later, on phones where Gemini supports app functions. If not, the same action is in the **Add water** shortcut that opens when you **touch and hold** the Dada Diet icon.',
    'Komutu yeniden söyle': 'Say the command again',
    'Her söyleyiş gerçek bir kayıttır: su Bugün’e eklenir, öğün kaydedilir; bildirimden geri alabilirsin.': 'Every command is a real entry: water is added to Today, the meal is logged; you can undo it from the notification.',
    'Komut': 'Command', 'Öğle yemeğimi kaydet': 'Log my lunch', 'Siri ile nasıl kullanılır': 'How to use with Siri', 'Gemini ile nasıl kullanılır': 'How to use with Gemini',
    // Bölüm sekmeleri ve seçiciler
    'Ana ekran': 'Home Screen', 'Kilit ve StandBy': 'Lock Screen & StandBy', 'Canlı bildirim': 'Live notification', 'Denetim Merkezi': 'Control Center', 'Hızlı Ayarlar': 'Quick Settings',
    'Koyu': 'Dark', 'Telefon özellikleri': 'Phone features',
    'Canlı Etkinlik 8. saatte bitti': 'Live Activity ended at hour 8', 'Oruç · kalan': 'Fasting · left', 'Oruç · kalan,': 'Fasting · left,',
    'Bir bardak su ekle': 'Add a glass of water',
    // "Akışın tamamı" listesi: kalın başlıktan sonraki cümleler ayrı anahtar ("**4. saat · Canlı Etkinlik.** …")
    'Orucu başlattığında Canlı Etkinlik kilit ekranına ve Dinamik Ada’ya gelir; sayaç saniye saniye akar.': 'When you start a fast, the Live Activity appears on the Lock Screen and in the Dynamic Island; the timer runs second by second.',
    'Sayaç Canlı Etkinlik’te ve Ada’da akmaya devam eder; ilerleme çubuğu dolar.': 'The timer keeps running in the Live Activity and the island; the progress bar fills.',
    'iPhone bir Canlı Etkinliği en çok 8 saat günceller. Etkinlik “Orucun devam ediyor · Kalan süre widget’ta” son durumuyla biter; kart kilit ekranında kısa süre kalır, Ada’dan kalkar. Kalan süre kilit ekranı ve ana ekran widget’ında akar.': 'iPhone updates a Live Activity for up to 8 hours. The activity ends with a final state of “Your fast continues · Time left in widget”; the card stays briefly on the Lock Screen and leaves the island. The time left keeps running in the Lock Screen and Home Screen widgets.',
    'Kalan süre kilit ekranı ve ana ekran widget’ında **sistem sayacıyla** akar: widget yeniden çizilmeden saniye saniye ilerler.': 'The time left runs in the Lock Screen and Home Screen widgets **with the system timer**: it ticks second by second without the widget redrawing.',
    'Sayaç hedefe ulaşır; widget “Hedefine ulaştın” der. **Orucu bitir** ile yeme penceresi açılır.': 'The timer reaches the goal; the widget says “You reached your goal”. **End fast** opens your eating window.',
    'Orucun sürüyor; kalan süre **kilit ekranı widget’ında** ve Ritim’de akar. Bitiş kartı kilit ekranında en çok 4 saat kalır, Ada’dan kalkmıştır.': 'Your fast continues; the time left runs **in the Lock Screen widget** and in Fasting. The final card stays on the Lock Screen for up to 4 hours and has left the island.'
  });
  C.kalip([
    ['Ritim · {}', 'Fasting · {}'], ['{} planı', '{} plan'], ['{} oruç hedefin', 'Your {} fasting goal'], ['Pencere kapanışı {}', 'Window closes {}'],
    ['Su eklendi: **{} / {} ml**. Bugün’de de görünür.', 'Water added: **{} / {} ml**. It shows in Today too.'],
    ['**{}** kaydedildi. Bugün’de de görünür.', '**{}** logged. It shows in Today too.'],
    ['Bağlantı yokken son veri kalır; başlıkta son güncelleme saati ({}).', 'With no connection, the last data stays; the header shows the last update time ({}).'],
    ['Dada Diet {} ekranıyla açıldı', 'Dada Diet opened on {}'], ['Widget’a dokununca Dada Diet **{}** ekranıyla açılır.', 'Tapping the widget opens Dada Diet on **{}**.'],
    ['{} ana ekranı: {} widget’ı, {} boy', '{} Home Screen: {} widget, {} size'],
    ['Listeden **Dada Diet**’i seç, **{}** widget’ını bul; boyları görmek için yana kaydır.', 'Choose **Dada Diet** from the list, find the **{}** widget and swipe sideways to see the sizes.'],
    ['**{}** widget’ına basılı tutup ana ekrana **sürükle**.', 'Touch and hold the **{}** widget and **drag** it to the Home Screen.'],
    ['Kalori: {} kcal kaldı', 'Calories: {} kcal left'], ['Su: {} / {} ml', 'Water: {} / {} ml'], ['{#} sa hedef', '{} h goal'],
    [/^(Pzt|Sal|Çar|Per|Cum|Cmt|Paz) (\S+) görüşme$/u, (m, Y) => `${Y.cevir(m[1])} ${Y.sayi(m[2])} session`],
    ['Diyetisyen görüşmesi {} {}', 'Dietitian session {} {}'],
    ['iPhone kilit ekranı: {}, Canlı Etkinlik 8 saatte bitti, kalan süre widget’ta', 'iPhone Lock Screen: {}, Live Activity ended at 8 hours, time left in widget'],
    ['Android kilit ekranı: {}, {}', 'Android Lock Screen: {}, {}'],
    [/^StandBy(, gece görünümü)?: Kalori ve (Oruç|Su) widget’ları$/u, m => `StandBy${m[1] ? ', Night Mode' : ''}: Calories and ${m[2] === 'Oruç' ? 'Fasting' : 'Water'} widgets`],
    [/^iPhone kilit ekranı: Dada Diet kilit ekranı widget’ları(?:, oruç sayacı (.+))?$/u, (m, Y) => { const k = m[1] ? Y.cevir(m[1]) : ''; return k == null ? null : `iPhone Lock Screen: Dada Diet Lock Screen widgets${m[1] ? `, fasting timer ${k}` : ''}`; }],
    ['{} planın hazır. Orucu başlattığında sayaç **kilit ekranına** gelir.', 'Your {} plan is ready. When you start a fast, the timer appears on **the Lock Screen**.'],
    ['planın hazır. Orucu başlattığında sayaç **kilit ekranına** gelir.', 'Your plan is ready. When you start a fast, the timer appears on **the Lock Screen**.'],
    ['{} kilit ekranı: başlamış oruç yok, canlı etkinlik yok', '{} Lock Screen: no fast started, no Live Activity'],
    ['{} kilit ekranı: {}, {}, {} dakika kaldı', '{} Lock Screen: {}, {}, {} minutes left'],
    ['{} kilit ekranı: {}, {}', '{} Lock Screen: {}, {}'],
    ['Dinamik Ada kısa hali: {}', 'Dynamic Island compact view: {}'], ['Dinamik Ada geniş hali: {}, {}', 'Dynamic Island expanded view: {}, {}'],
    ['Durum çubuğunda oruç sayacı: {}', 'Fasting timer in the status bar: {}'],
    ['**{}** görüşmen için katılım {#} dakika önce açılır; o an geri sayım kilit ekranına gelir ve **Görüşmeye katıl** seni doğrudan görüşmeye alır. Görüşme bitince kalkar.', 'Joining your **{}** session opens {} minutes before; at that moment the countdown appears on the Lock Screen and **Join session** takes you straight into the session. It goes away when the session ends.'],
    ['{#} sa tamam', '{} h done'], ['Bitiş {}', 'Ends {}'],
    ['{}: {} kilit ekranı, {}', '{}: {} Lock Screen, {}'], ['{}: ana ekranda Oruç widget’ı, {}', '{}: Fasting widget on the Home Screen, {}'],
    [/^(.+): Dinamik Ada (kısa|geniş) hali$/u, (m, Y) => { const a = Y.cevir(m[1]); return a ? `${a}: Dynamic Island ${m[2] === 'kısa' ? 'compact' : 'expanded'} view` : null; }],
    [/^(\d+)\. saat · (.+)$/u, (m, Y) => { const a = Y.cevir(m[2]); return a ? `Hour ${m[1]} · ${a}` : null; }],
    [/^\*\*(\d+)\. saat · (.+?)\.\*\* (.+)$/u, (m, Y) => { const a = Y.cevir(m[2]), b = Y.cevir(m[3]); return a && b ? `**Hour ${m[1]} · ${a}.** ${b}` : null; }],
    [/^\*\*(\d+)\. saat\.\*\* (.+)$/u, (m, Y) => { const b = Y.cevir(m[2]); return b ? `**Hour ${m[1]}.** ${b}` : null; }],
    [/^(iPhone Denetim Merkezi|Android Hızlı Ayarlar): Su ekle (kullanılamaz, giriş gerekli|etkin, (.+) ml)$/u, (m, Y) => `${m[1].startsWith('iPhone') ? 'iPhone Control Center' : 'Android Quick Settings'}: Add water ${m[3] ? `active, ${Y.sayi(m[3])} ml` : 'unavailable, sign-in required'}`],
    ['Hedefe **{} ml** kaldı', '**{} ml** to your goal'],
    ['{} zaten kayıtlı', '{} is already logged'], ['{} kaydedildi', '{} logged'], ['+1 besin daha', '+1 more food'], ['+{} besin daha', '+{} more foods'],
    ['Bugün kalan **{} kcal**', '**{} kcal** left today'],
    // Komut sahnesinin erişilebilirlik etiketi: sonuç kartının düz metni (parçalar boşlukla birleşmiş). Bilinen sonuç cümleleri sırayla çevrilir.
    [/^(Siri|Gemini) komutu: (.+?)\. Sonuç: (.+)$/u, (m, Y) => {
      const a = Y.cevir(m[2]); if (!a) return null;
      let b = Y.cevir(m[3]);
      if (!b) {
        b = m[3]
          .replace(/^Dada Diet /u, 'Dada Diet ').replace(/Su eklendi/u, 'Water added').replace(/1 su bardağı/u, '1 cup')
          .replace(/Hedefe (\S+) ml kaldı/u, (x, n) => `${n} ml to your goal`).replace(/Bugünkü su hedefine ulaştın/u, 'You reached today’s water goal')
          .replace(/Bugün kalan (\S+) kcal/u, (x, n) => `${n} kcal left today`).replace(/(\d+) besin/gu, (x, n) => `${n} ${n === '1' ? 'food' : 'foods'}`)
          .replace(/\+(\d+) foods? daha/u, (x, n) => `+${n} more`).replace(/^(.+?) zaten kayıtlı/u, (x, o) => `${Y.cevir(o) || o} is already logged`)
          .replace(/Öğle yemeğin henüz boş/u, 'Your lunch is still empty').replace(/Planında bu öğün için besin yok/u, 'Your plan has no foods for this meal')
          .replace(/Dada Diet’te aç, ne yediğini ekle/u, 'Open Dada Diet and add what you ate');
        b = Y.sayi(b);
        if (/[çğıöşüÇĞİÖŞÜ]/u.test(b)) return null;
      }
      return `${m[1]} command: ${a}. Result: ${b}`;
    }],
    ['{} ana ekranı: komut bekleniyor', '{} Home Screen: waiting for a command'],
    ['Siri’ye söyle, Dada Diet açılmadan **kaydı yapsın** ve sonucu göstersin. Komutta uygulamanın adı geçer: “{}”.', 'Tell Siri, and Dada Diet **logs it** and shows the result without opening. The command includes the app’s name: “{}”.'],
    ['Gemini’ye söyle; telefonun Gemini’nin uygulama işlevlerini çağırmasını destekliyorsa Dada Diet **kaydı yapar** ve sonucu kartta gösterir. Komutta uygulamanın adı geçer: “{}”.', 'Tell Gemini; if your phone lets Gemini call app functions, Dada Diet **logs it** and shows the result in a card. The command includes the app’s name: “{}”.'],
    ['**Siri**’yi çağır ve komutu söyle: “{}” ya da “{}”.', 'Call **Siri** and say the command: “{}” or “{}”.'],
    ['Komutu söyle: “{}” ya da “{}”.', 'Say the command: “{}” or “{}”.'],
    ['Siri’ye söyle', 'Tell Siri'], ['Gemini’ye söyle', 'Tell Gemini']
  ]);
  // Widget boyutu: "Boy" segmenti boyut (vücut boyu Height değil); "Görünüm" tema seçicisi = Appearance.
  C.baglam('[data-ad="telefon-boy"], .dd-alan:has([data-ad="telefon-boy"])', {'Boy': 'Size'});
  C.baglam('[data-ad="telefon-tema"], .dd-alan:has([data-ad="telefon-tema"])', {'Görünüm': 'Appearance', 'Açık': 'Light', 'Koyu': 'Dark'});
  C.baglam('[data-ad="telefon-gor"], .dd-alan:has([data-ad="telefon-gor"])', {'Görünüm': 'View'});
  C.baglam('[data-ad="telefon-durum"], .dd-alan:has([data-ad="telefon-durum"])', {'Güncel': 'Current'});
  C.ayni(['StandBy', 'Chronometer', 'iPhone', 'Android']);
})();

// ---------------------------------------------------------------- kanon/dd-cihaz.js (widget, Canlı Etkinlik, sağlık izin sayfaları, Touch ID)
(() => {
  const C = window.DD && DD.ceviri;
  if (!C) return;
  C.ekle({
    'Ritim': 'Fasting', 'Günün burada görünsün': 'See your day here', 'Pro ile açılacak': 'Unlocks with Pro', 'Yendi': 'Eaten',
    'Kalori widget’ı: hedef yok, uygulamada aç': 'Calorie widget: no goal, open in app', 'Hedefini belirle, kalanın burada görünsün': 'Set your goal to see what’s left here',
    'Bugünkü hedef tamam': 'Today’s goal done', 'yeme penceresi': 'eating window', 'Öğün widget’ı: bugünün öğünleri tamam. Uygulamada aç': 'Meal widget: today’s meals done. Open in app',
    'Bugünün öğünleri tamam': 'Today’s meals done', 'Yarının planı sabah burada': 'Tomorrow’s plan shows here in the morning', 'Fotoğrafla': 'Photo',
    'Tabağını fotoğrafla': 'Photograph your plate', 'Henüz besin eklenmedi': 'No foods added yet',
    'Diyetisyen widget’ı: diyetisyenin yok. Diyetisyen bul': 'Dietitian widget: no dietitian yet. Find a dietitian', 'Mesajların ve görüşmen burada görünür': 'Your messages and session show up here',
    'Görüşmen': 'Your session', 'Diyetisyenine yanıt yaz': 'Reply to your dietitian', 'Dinliyor…': 'Listening…', 'İlk eşitlemede gelenler': 'Arriving with the first sync',
    // Apple Health izin sayfası (iOS) ve Health Connect (Android): sistemin İngilizce metinleri
    'Sağlık Erişimi': 'Health Access', 'Tümünü Aç': 'Turn On All', 'Tümünü Kapat': 'Turn Off All', 'Uygulama açıklaması': 'App Explanation',
    'Bu uygulama verilerini neden kullanıyor?': 'Why does this app use your data?',
    // Touch ID / parmak izi
    'Parmağını Ana ekran düğmesine koy': 'Place your finger on the Home button', 'Parmak izi': 'Fingerprint', 'Parmak izi sensörüne dokun': 'Touch the fingerprint sensor',
    'Dada Diet’i açmak için': 'To open Dada Diet', '**“Dada Diet” için Touch ID**': '**Touch ID for “Dada Diet”**', '“Dada Diet” için Touch ID': 'Touch ID for “Dada Diet”', 'Şifre kullan': 'Use password'
  });
  // Android BiometricPrompt başlığı: "Dada Diet’i aç" = uygulamayı aç (çekirdekte açma/kapama anlamında Turn on).
  C.baglam('.dd-bistem', {'Dada Diet’i aç': 'Open Dada Diet'});
  C.kalip([
    ['Başlangıç {}', 'Starts {}'], ['bitiş {}', 'ends {}'], ['Geçen', 'Elapsed'],
    ['{} widget’ı: giriş yap', '{} widget: sign in'], ['{} widget’ı: Dada Diet Pro ile açılacak, {}', '{} widget: unlocks with Dada Diet Pro, {}'],
    ['{}: yedim', '{}: I ate it'], ['{}: besin ekle', '{}: add food'], ['{} kcal fazla', '{} kcal over'],
    ['Kalori widget’ı: {} / {} kcal, {}. Uygulamada aç', 'Calorie widget: {} / {} kcal, {}. Open in app'],
    ['Su widget’ı: {} / {} ml. Uygulamada aç', 'Water widget: {} / {} ml. Open in app'],
    ['Oruç widget’ı: {}, %{}, {}. Uygulamada aç', 'Fasting widget: {}, {}%, {}. Open in app'],
    ['Oruç widget’ı: {}, {}. Uygulamada aç', 'Fasting widget: {}, {}. Open in app'], ['Oruç widget’ı: {}. Uygulamada aç', 'Fasting widget: {}. Open in app'],
    ['Bugün tabağım widget’ı: {} / {} öğün. Uygulamada aç', 'My plate today widget: {} / {} meals. Open in app'],
    ['Sıradaki öğün widget’ı: {}, {}. Uygulamada aç', 'Next meal widget: {}, {}. Open in app'],
    ['Diyetisyen widget’ı: görüşme {}, {}. Uygulamada aç', 'Dietitian widget: session {}, {}. Open in app'],
    [/^Diyetisyen widget’ı: (.+?)(?:, (\d+) yeni mesaj)?(?:: (.+?))?(?:\. Görüşme (.+?))?\. Uygulamada aç$/u, (m, Y) => {
      const a = Y.cevir(m[1]), msj = m[3] ? Y.cevir(m[3]) : '', g = m[4] ? Y.cevir(m[4]) : '';
      if (!a || msj == null || g == null) return null;
      return `Dietitian widget: ${a}${m[2] ? `, ${m[2]} new ${m[2] === '1' ? 'message' : 'messages'}` : ''}${m[3] ? `: ${msj}` : ''}${m[4] ? `. Session ${g}` : ''}. Open in app`;
    }],
    ['“{}”, {} verilerine erişmek ve onları güncellemek istiyor.', '“{}” would like to access and update your {} data.'],
    ['“{}” uygulamasının veri yazmasına izin ver:', 'Allow “{}” to write data:'], ['“{}” uygulamasının veri okumasına izin ver:', 'Allow “{}” to read data:'],
    ['{} uygulamasının {} verilerine erişmesine izin verilsin mi?', 'Allow {} to access {} data?'],
    ['{} uygulamasının yazmasına izin ver', 'Allow {} to write'], ['{} uygulamasının okumasına izin ver', 'Allow {} to read'],
    ['{} uygulamasının okuyup yazabileceği verileri seç.', 'Choose the data you want {} to read and write.'],
    ['İzinleri istediğin an {} bölümünden değiştirebilirsin.', 'You can change permissions anytime in {}.'],
    ['{} izni', '{} permission']
  ]);
})();
