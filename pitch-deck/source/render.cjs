const { chromium } = require(process.env.VYAPAR_PLAYWRIGHT || 'playwright');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

(async () => {
  const browser = await chromium.launch({ channel:'chrome', headless:true });
  try {
    const page = await browser.newPage({viewport:{width:1440,height:810}});
    await page.goto(pathToFileURL(resolve(__dirname,'deck.html')).href);
    await page.emulateMedia({media:'print'});
    await page.evaluate(() => document.fonts.ready);
    const review = await page.evaluate(() => ({
      total: document.querySelectorAll('.slide').length,
      fonts: [...document.fonts].map(font => [font.family, font.status]),
      broken: [...document.images].filter(img => !img.naturalWidth).map(img => img.src),
      overflow: [...document.querySelectorAll('.slide')].flatMap((slide,i) => {
        const bounds = slide.getBoundingClientRect();
        const footer = slide.querySelector('footer').getBoundingClientRect();
        return [...slide.children].filter(el => el.tagName !== 'FOOTER').flatMap(el => {
          const r = el.getBoundingClientRect();
          return r.left < bounds.left || r.right > bounds.right || r.bottom > footer.top - 5
            ? [{page:i+1, element:el.className.toString() || el.tagName, bottom:Math.round(r.bottom-bounds.top), footer:Math.round(footer.top-bounds.top)}]
            : [];
        });
      })
    }));
    console.log(JSON.stringify(review));
    assert.equal(review.total,14);
    assert.deepEqual(review.broken,[]);
    assert.deepEqual(review.overflow,[]);
    assert(review.fonts.every(([,status]) => status==='loaded'));
    await page.pdf({path:resolve(__dirname,'../Vyapar_Mitra_AI_Pitch_Deck.pdf'),
      preferCSSPageSize:true, printBackground:true, tagged:true});
    execFileSync(process.env.VYAPAR_PYTHON || 'python',[resolve(__dirname,'set_page_size.py')],{stdio:'inherit'});
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
