const assert = require('assert'), { BOARDS, words, light } = require('../clock.js'), page = require('fs').readFileSync(__dirname + '/../index.html', 'utf8');
for (const [n, b] of Object.entries(BOARDS)) {
  assert.equal(b.s.length, +n);
  for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m += b.step) {
    const on = light(b, words(h, m)); assert(on, `${n}: ${h}:${m}`);
    assert.equal(on.map(i => b.s[i]).join(''), words(h, m).join('')); assert(on.every((x, i) => !i || x > on[i - 1]));
  }
  // 한 글자라도 빼면 보여 주지 못하는 때가 생긴다(줄 나눔은 따지지 않음)
  for (let k = 0; k < b.s.length; k++) { const c = { ...b, w: 99, s: b.s.slice(0, k) + b.s.slice(k + 1) }; let miss = 0; for (let h = 1; h < 13; h++) for (let m = 0; m < 60; m += b.step) miss += !light(c, words(h, m)); assert(miss, `${n}에서 ${b.s[k]}`); }
}
assert.equal(words(23, 23).join(' '), '열한 시 이십 삼 분'); assert.equal(words(0, 0).join(' '), '열두 시');
for (const n of Object.keys(BOARDS)) assert(page.includes(`${n}자`));
console.log('모두 맞음');
