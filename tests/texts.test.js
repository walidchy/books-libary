import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { en } from '../src/translations/en.js';
import { ar } from '../src/translations/ar.js';
import { toCsv } from '../src/utils/csv.js';

const flat = (part, path = '') => Object.entries(part).flatMap(([key, value]) =>
  (typeof value === 'object' ? flat(value, path + key + '.') : [[path + key, value]]));

test('English and Arabic have the same texts and the same blanks to fill', () => {
  const texts = Object.fromEntries(flat(ar));
  for (const [key, value] of flat(en)) {
    assert.ok(texts[key], key);
    assert.deepEqual(texts[key].match(/{{\w+}}/g), value.match(/{{\w+}}/g), key);
  }
  assert.equal(flat(en).length, flat(ar).length);
});

test('every text the interface asks for by name exists', () => {
  const known = new Set(flat(en).map(([key]) => key));
  for (const folder of ['components', 'pages', 'hooks', '.']) {
    for (const file of readdirSync('src/' + folder).filter(name => /\.jsx?$/.test(name))) {
      for (const [, key] of readFileSync(`src/${folder}/${file}`, 'utf8').matchAll(/\bt\('([\w.]+[a-zA-Z])'[,)]/g)) assert.ok(known.has(key), `${file}: ${key}`);
    }
  }
});

test('a downloaded list keeps quotes and Arabic, and cannot run a formula', () => {
  const csv = toCsv([{ title: 'He said "yes", twice', authors: ['A', 'ب'], firstPublishYear: 1999, infoLink: 'https://openlibrary.org/works/OL1W' }, { title: '=1+1', authors: [] }]);
  assert.ok(csv.startsWith('\ufeffTitle,Authors'));
  assert.ok(csv.includes('"He said ""yes"", twice","A, ب","1999"'));
  assert.ok(csv.includes('"\'=1+1"'));
});
