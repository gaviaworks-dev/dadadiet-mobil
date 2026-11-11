const pw = require('/Users/gaviaworks/Developer/Revenge Projects/DadaMentor/DadaDiet/node_modules/playwright');
const OUT = '/Users/gaviaworks/Developer/Revenge Projects/DadaMentor/dadadiet-mobil/docs/screenshots/ceviri/veri-yasal/';
const BASE = 'http://localhost:8763/';
const L = [['yasal', '#/yasal'], ['kvkk', '#/yasal/kvkk?icindekiler=acik'], ['kvkk-bolum4', '#/yasal/kvkk?bolum=4'], ['saglik-verisi-bolum3', '#/yasal/saglik-verisi?bolum=3'],
  ['gizlilik-bolum7', '#/yasal/gizlilik?bolum=7'], ['kullanim-kosullari-bolum5', '#/yasal/kullanim-kosullari?bolum=5'], ['cerez-bolum2', '#/yasal/cerez?bolum=2'], ['kunye', '#/kunye?bolum=2'], ['hakkimizda', '#/hakkimizda'], ['diyetisyen-ol-tamam', '#/diyetisyen-ol?hal=tamam']];
(async () => {
  const b = await pw.chromium.launch();
  const ctx = await b.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-US'});
  const p = await ctx.newPage();
  await p.goto(BASE + 'index.html?dil=en#/splash');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('dd-oturum', JSON.stringify({yol: 'giris'})); localStorage.setItem('dada-dil', 'en'); });
  let i = 0;
  for (const [ad, h] of L) {
    await p.goto(`${BASE}index.html?dil=en&_=${++i}${h}`);
    await p.waitForTimeout(1200);
    // tam içerik: kaydırma kabının yüksekliği kadar uzat
    const H = await p.evaluate(() => { const k = document.querySelector('.dd-kaydir'); return k ? Math.min(6000, k.scrollHeight + 160) : 844; });
    await p.setViewportSize({width: 390, height: H});
    await p.waitForTimeout(400);
    await p.screenshot({path: OUT + ad + '.png'});
    await p.setViewportSize({width: 390, height: 844});
    console.log(ad, H, await p.evaluate(() => [...(window.__ddEksik || [])].slice(0, 8)));
  }
  await b.close();
})();
