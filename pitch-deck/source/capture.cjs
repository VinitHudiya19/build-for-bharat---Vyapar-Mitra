const { chromium } = require(process.env.VYAPAR_PLAYWRIGHT || 'playwright');
const { spawn } = require('node:child_process');
const { mkdtemp, rm, writeFile } = require('node:fs/promises');
const { join, resolve } = require('node:path');
const assert = require('node:assert/strict');

const root = resolve(__dirname, '../..');
const assets = resolve(__dirname, '../assets');
const url = 'http://127.0.0.1:8022';

async function main() {
  const scratch = await mkdtemp(join(root, 'pitch-deck', '.capture-'));
  const server = spawn(process.env.VYAPAR_PYTHON || 'python',
    ['-m', 'uvicorn', 'app:app', '--host', '127.0.0.1', '--port', '8022'],
    { cwd: root, stdio: 'ignore', env: { ...process.env, DATABASE_PATH: join(scratch, 'sample.sqlite3'),
      SARVAM_API_KEY: '', GROQ_API_KEY: '' } });
  let browser;
  try {
    for (let i = 0; i < 60; i++) {
      if (server.exitCode !== null) throw Error('Demo server exited during startup.');
      if (await fetch(url + '/healthz').then(r => r.ok).catch(() => false)) break;
      if (i === 59) throw Error('Demo server did not become healthy.');
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    assert.deepEqual(await fetch(url + '/api/config').then(r => r.json()), {sarvam:false,groq:false});
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const desktop = await browser.newPage({ viewport: { width: 1360, height: 920 }, deviceScaleFactor: 1.3 });
    const mobile = await browser.newPage({ viewport: { width: 405, height: 790 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const ready = page => page.getByText('Fictional sample shop', {exact:true}).waitFor();
    const screen = (page, name, clip) => page.screenshot({
      path: join(assets, name + '.jpg'), quality: 92, type: 'jpeg', animations: 'disabled', clip
    });
    await desktop.goto(url);
    await desktop.getByRole('button', {name:'Load sample data'}).click();
    await ready(desktop);
    const before = await desktop.request.get(url + '/api/state').then(r => r.json());
    assert.equal(before.transactions.length, 48);
    await screen(desktop, 'dashboard');
    await mobile.goto(url + '/#voice');
    await ready(mobile);
    await mobile.locator('#mic').waitFor();
    await screen(mobile, 'voice-mobile');
    await mobile.locator('#ui-language').click();
    await mobile.getByText('बोलकर हिसाब लिखें', {exact:true}).waitFor();
    await screen(mobile, 'voice-hindi');
    await desktop.locator('a[data-page=voice]').click();
    await desktop.locator('#command').fill('Ramesh ko 5 packet biscuit 100 rupaye mein udhaar diya.');
    await desktop.locator('#analyze').click();
    await desktop.locator('#confirm-dialog').waitFor();
    const preview = await desktop.locator('#confirm-items').innerText();
    assert.match(preview,/₹100\.00/);
    assert.match(preview,/ramesh · Biscuit · 5 units/i);
    await screen(desktop, 'review', await desktop.locator('#confirm-dialog').boundingBox());
    await desktop.locator('#commit').click();
    await desktop.getByText('Transaction saved.', {exact:true}).first().waitFor();
    const after = await desktop.request.get(url + '/api/state').then(r => r.json());
    const biscuit = state => state.products.find(p => p.name === 'Biscuit').stock;
    const khata = state => state.customers.find(p => p.name === 'Ramesh').balance;
    assert.equal(after.sales - before.sales, 10000);
    assert.equal(khata(after) - khata(before), 10000);
    assert.equal(biscuit(after) - biscuit(before), -5);
    assert.equal(after.cash - before.cash, 0);
    const records = {
      day: before.day,
      before: { sales: before.sales, ramesh: khata(before), biscuit: biscuit(before), cash: before.cash },
      after: { sales: after.sales, ramesh: khata(after), biscuit: biscuit(after), cash: after.cash },
      forecast: { balance: after.cash + after.upi, expected: after.expected, due: after.due, net: after.forecast }
    };
    await writeFile(join(assets,'demo-evidence.json'), JSON.stringify(records,null,2) + '\n');
    for (const [route, name, selector] of [
      ['people','khata','#content .card.section-gap'],
      ['inventory','inventory','#content table'],
      ['insights','insights','#content .card']
    ]) {
      await desktop.locator('a[data-page='+ route +']').click();
      await desktop.locator(selector).first().waitFor();
      const clip = name === 'khata' ? await desktop.locator('#content section.card').first().boundingBox()
        : name === 'inventory' ? await desktop.locator('#content section.card').first().boundingBox()
        : await desktop.locator('#content .two-col').first().boundingBox();
      await screen(desktop,name,clip);
    }
    console.log(JSON.stringify(records));
  } finally {
    await browser?.close();
    if (server.exitCode === null) {
      const exited = new Promise(resolve => server.once('exit',resolve));
      server.kill();
      await exited;
    }
    await rm(join(scratch,'sample.sqlite3'),{force:true});
    await require('node:fs/promises').rmdir(scratch);
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
