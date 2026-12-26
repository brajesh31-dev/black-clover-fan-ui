'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = 'd1acb908ebf080dd3dfb9159ae6761a9051e56f6';
const TESTS_SHA256 = '0550eb7bc39d436b0f2aeef71ab7f380ccae41241be25f61995ddbc5b80407b6';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/black-clover-fan-ui';
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.CLOVER_SOURCE
  ? path.resolve(process.env.CLOVER_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.CLOVER_AUDIT
  ? path.resolve(process.env.CLOVER_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  // The baseline's byte-for-byte hash makes this a deliberate extraction of
  // reviewed local test functions, not arbitrary evaluation of a changed file.
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review extraction and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[') && array.endsWith(']'));
  // Static, reviewed snapshot of the original test array. No dynamic code
  // evaluation; the exact baseline file and array hashes enforce review.
  assert.equal(sha256(Buffer.from(array)), "95d67543cffb400c1400f9644e28ec79b80a54fcf1433faed8d296f47815bcb5");
  const tests = [
{name:"guild-job-board",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Sort books'}).click();assert.equal(await page.locator('.col').nth(1).getByRole('button',{name:'Sort books'}).count(),1);await page.getByRole('button',{name:'Sort books'}).click();assert.equal(await page.locator('#summary').textContent(),'2/4 COMPLETE');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1/4 COMPLETE');}},
{name:"guild-calendar",run:async(page,downloadFile)=>{assert.match(await page.locator('#result').textContent(),/Ends 10:15 · Library/);await page.locator('#duration').fill('120');assert.match(await page.locator('#result').textContent(),/Library, Garden/);await page.locator('#start').fill('23:45');assert.match(await page.locator('#result').textContent(),/01:45 \+1 day/);}},
{name:"guild-ticket-queue",run:async(page,downloadFile)=>{await page.locator('#priority').selectOption('1');await page.locator('#issue').click();assert.equal(await page.locator('#next').textContent(),'NEXT · Garden visitor');await page.locator('#call').click();assert.equal(await page.locator('#next').textContent(),'NEXT · Reader');await page.locator('#undo').click();assert.equal(await page.locator('#next').textContent(),'NEXT · Garden visitor');}},
{name:"letter-route",run:async(page,downloadFile)=>{assert.match(await page.locator('#path').textContent(),/2 hops/);await page.locator('#closed').check();assert.match(await page.locator('#path').textContent(),/3 hops/);await page.locator('#to').selectOption('Gate');assert.match(await page.locator('#path').textContent(),/0 hops/);}},
{name:"merit-rank",run:async(page,downloadFile)=>{assert.equal(await page.locator('#badge').textContent(),'Reader');await page.locator('#points').fill('49');await page.locator('#add').click();assert.equal(await page.locator('#badge').textContent(),'Archivist');await page.locator('#sub').click();assert.equal(await page.locator('#badge').textContent(),'Reader');}},
{name:"shelf-transfer",run:async(page,downloadFile)=>{await page.locator('#right').click();assert.match(await page.locator('#shelves h3').last().textContent(),/5\/6/);await page.locator('#right').click();assert.match(await page.locator('#status').textContent(),/capacity/);await page.locator('#undo').click();assert.match(await page.locator('#shelves h3').first().textContent(),/5\/6/);}},
{name:"supply-batches",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),'3 full · 2 remainder');await page.locator('#capacity').fill('5');assert.equal(await page.locator('[data-full=true]').count(),5);assert.equal(await page.locator('#result').textContent(),'5 full · 1 remainder');}},
{name:"report-editor",run:async(page,downloadFile)=>{await page.locator('#body').fill('Three little words');assert.equal(await page.locator('#count').textContent(),'3 words · 18/240 characters');assert.match(await downloadFile('Download report','guild-report.txt'),/Three little words/);await page.locator('#clear').click();assert.equal(await page.locator('#count').textContent(),'0 words · 0/240 characters');}},
{name:"rosette-geometry",run:async(page,downloadFile)=>{await page.locator('#n').fill('9');await page.locator('#gap').fill('30');assert.equal(await page.locator('#petals ellipse').count(),9);assert.equal(await page.locator('#center').getAttribute('r'),'30');assert.match(await downloadFile('Export rosette','rosette.svg'),/ellipse/);}},
{name:"ink-gradient",run:async(page,downloadFile)=>{await page.locator('#a').fill('#000000');await page.locator('#b').fill('#ffffff');await page.locator('#n').fill('3');assert.equal(await page.locator('#swatches rect').nth(1).getAttribute('fill'),'#808080');await page.locator('#swap').click();assert.equal(await page.locator('#swatches rect').first().getAttribute('fill'),'#ffffff');assert.match(await downloadFile('Export gradient','gradient.svg'),/#808080/);}},
{name:"diamond-tiles",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1 Emerald'}).click();await page.getByRole('button',{name:'Tile 2 Gold'}).click();assert.equal(await page.getByRole('button',{name:'Tile 1 Gold'}).count(),1);assert.match(await page.locator('#counts').textContent(),/Emerald 3/);await page.locator('#undo').click();assert.equal(await page.getByRole('button',{name:'Tile 1 Emerald'}).count(),1);}},
{name:"knot-lattice",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'A–B'}).click();assert.equal(await page.locator('#odd').textContent(),'Odd degree: A, B');await page.getByRole('button',{name:'A–C'}).click();assert.equal(await page.locator('#odd').textContent(),'Odd degree: B, C');await page.locator('#reset').click();assert.equal(await page.locator('#odd').textContent(),'All vertices even');}},
{name:"spiral-page",run:async(page,downloadFile)=>{let old=await page.locator('#curve').getAttribute('d');await page.locator('#turns').fill('5');assert.notEqual(await page.locator('#curve').getAttribute('d'),old);assert.equal(await page.locator('#summary').textContent(),'5 TURNS');assert.match(await downloadFile('Export spiral','spiral.svg'),/id="curve"/);}},
{name:"reading-estimate",run:async(page,downloadFile)=>{assert.match(await page.locator('#estimate').textContent(),/3.00 model hours left/);await page.locator('#done').fill('60');assert.equal(await page.locator('#summary').textContent(),'50% READ');await page.locator('#rate').fill('60');assert.match(await page.locator('#estimate').textContent(),/1.00 model hours left/);}},
{name:"scroll-catalog",run:async(page,downloadFile)=>{await page.locator('#shelf').selectOption('East');await page.locator('#order').selectOption('pages');assert.deepEqual(await page.locator('#scrolls button').allTextContents(),['Ink studies','Garden record','Paper patterns']);await page.getByRole('button',{name:'Garden record'}).click();assert.match(await page.locator('#detail').textContent(),/21 pages/);}},
{name:"page-margins",run:async(page,downloadFile)=>{await page.locator('#width').fill('200');await page.locator('#ratio').selectOption('1');await page.locator('#margin').fill('15');assert.equal(await page.locator('#area').textContent(),'170.0 × 170.0 · 28900.0 model square units');assert.ok(Number(await page.locator('#inner').getAttribute('width'))<Number(await page.locator('#outer').getAttribute('width')));}},
{name:"bookmark-print",run:async(page,downloadFile)=>{await page.locator('#name').fill('YN');await page.locator('#shape').selectOption('Circle');assert.equal(await page.locator('#motif circle').count(),3);assert.match(await downloadFile('Download bookmark','bookmark.svg'),/>YN</);}},
{name:"friendly-cipher",run:async(page,downloadFile)=>{assert.equal(await page.locator('#output').textContent(),'Phhw dw wkh oleudub.');await page.locator('#reverse').click();assert.equal(await page.locator('#output').textContent(),'Meet at the library.');assert.equal(await downloadFile('Download note','toy-note.txt'),'Meet at the library.');}},
{name:"sliding-table",run:async(page,downloadFile)=>{assert.ok(await page.getByRole('button',{name:'Tile 1',exact:true}).isDisabled());await page.getByRole('button',{name:'Tile 7',exact:true}).click();await page.getByRole('button',{name:'Tile 8',exact:true}).click();assert.equal(await page.locator('#result').textContent(),'Solved!');await page.locator('#undo').click();assert.equal(await page.locator('#result').textContent(),'Slide an adjacent tile');}},
{name:"constellation-sequence",run:async(page,downloadFile)=>{await page.locator('#start').click();await page.getByRole('button',{name:'Leaf',exact:true}).click();assert.match(await page.locator('#result').textContent(),/Mismatch/);await page.locator('#reset').click();await page.locator('#start').click();for(let n of ['Moon','Leaf','Star','Moon'])await page.getByRole('button',{name:n,exact:true}).click();assert.equal(await page.locator('#result').textContent(),'Sequence complete!');}},
{name:"dice-distribution",run:async(page,downloadFile)=>{assert.equal(await page.locator('#total').textContent(),'36 equally likely model combinations');await page.locator('#a').fill('3');await page.locator('#b').fill('4');assert.equal(await page.locator('#total').textContent(),'12 equally likely model combinations');assert.equal(JSON.parse(await downloadFile('Export combinations','distribution.json'))['4'],3);}},
{name:"hourglass-clock",run:async(page,downloadFile)=>{await page.locator('#duration').selectOption('20');assert.equal(await page.locator('#clock').textContent(),'20.0 s');await page.locator('#start').click();assert.equal(await page.locator('#summary').textContent(),'RUNNING');await page.locator('#pause').click();assert.match(await page.locator('#summary').textContent(),/PAUSED/);await page.locator('#reset').click();assert.equal(await page.locator('#clock').textContent(),'20.0 s');}},
{name:"garden-fountain",run:async(page,downloadFile)=>{await page.locator('#pairs').fill('5');assert.equal(await page.locator('#arcs path').count(),10);let old=await page.locator('#arcs path').first().getAttribute('d');await page.locator('#height').fill('130');assert.notEqual(await page.locator('#arcs path').first().getAttribute('d'),old);assert.match(await downloadFile('Export fountain','decorative-fountain.svg'),/Q/);}}
];
  assert.ok(Array.isArray(tests));
  assert.equal(tests.length, catalog.components.length-2);
  assert.deepEqual(tests.map(t => t.name), catalog.components.map(c => c.slug).filter(slug => !['team-capacity','registration-ledger'].includes(slug)), 'Reviewed tests and eligible catalog disagree');
  for (const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)), ['name','run']);
    assert.equal(typeof t.run, 'function');
  }
  return new Map(tests.map(t => [t.name, t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), catalog = readJSON(path.join(root, 'catalog.json'));
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.1');
  assert.equal(audit.umbrellaBaseName, 'black-clover-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), ['registration-ledger', 'team-capacity']);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style, c.slug + '/types/component.d.ts'];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'clover-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-clover-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.ok(src.endsWith('/types/component.d.ts'), 'Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.CLOVER_MODE, archiveRoot = process.env.CLOVER_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set CLOVER_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set CLOVER_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'clover-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);
            assert.equal(dl.suggestedFilename(),filename);
            assert.equal(await dl.failure(),null,'Actual local download failed');
            const saved=await dl.path();
            assert.ok(saved,'Download bytes missing');
            return fsp.readFile(saved,'utf8');
          };
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*3,'exact installed JS/CSS/type matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

