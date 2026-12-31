const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = path => fs.readFileSync(path, 'utf8');
const api = vm.runInNewContext(read('caption.js') +
  '\n;({ sentences, within, strangeNumbers, CAP })');

for (const [lang, first, second] of [
  ['hi', 'डॉ. सीमा ने पुस्तक पढ़ी।', 'बच्चों ने सवाल पूछे।'],
  ['mr', 'मुलांनी गोष्ट वाचली।', 'शिक्षकांनी चर्चा केली।'],
  ['en', 'Dr. Sen read aloud.', 'Children asked questions.']
]) {
  test(lang + ': split sentences and load caption labels', () => {
    assert.ok(api.CAP[lang].more[0]);
    assert.deepEqual([...api.sentences(first + ' ' + second)], [first, second]);
  });
}

test('flag unsupported figures while recognizing Devanagari digits', () => {
  const source = {head: '१,२०० books'};
  assert.deepEqual([...api.strangeNumbers('1200 books and 95 desks', source)], ['95']);
});

test('avoid duplicate summary lines and omit overflow', () => {
  assert.deepEqual([...api.within(['one', 'one', 'two', 'three'], 7)], ['one', 'two']);
});

test('service worker cache entries resolve on disk', () => {
  const {files} = vm.runInNewContext(read('sw.js').split('// Other tools')[0] + '\n;({files})');
  assert.ok(files.includes('index.html'));
  for (const file of files) assert.ok(fs.existsSync(file), file);
});

test('Chrome helper entry points exist', () => {
  const config = JSON.parse(read('manifest.json'));
  const scripts = config.content_scripts.flatMap(entry => entry.js);
  for (const file of [config.background.service_worker, ...scripts, ...Object.values(config.icons)]) {
    assert.ok(fs.statSync(file).isFile(), file);
  }
});

test('every file names the same version and new scripts are offline', () => {
  const {version, notes} = JSON.parse(read('version.json'));
  assert.ok(notes.length && notes.every(line => line.trim()));
  assert.ok(read('sw.js').includes("version='" + version + "'"));
  assert.ok(read('updates.js').includes("VERSION='" + version + "'"));
  assert.equal(JSON.parse(read('manifest.json')).version, version);
  const helper = read('helper.js'), sw = read('sw.js');
  for (const [, file, v] of read('index.html').matchAll(/(?:src|href)="([\w.-]+)\?v=([\d.]+)"/g)) {
    assert.equal(v, version, file);
    assert.ok(sw.includes("'" + file + "'") && helper.includes("'" + file + "'"), file);
  }
});
