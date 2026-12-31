// 글자판에서 켤 글자를 고른다
const H = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'], U = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'], T = ['', '십', '이십', '삼십', '사십', '오십'];
const BOARDS = {
  35: { w: 7, step: 1, tight: true, s: '열한열두다섯세여섯일곱여덟네아홉시이십삼십사십오십일이삼사오육칠팔구분' },
  29: { w: 6, step: 1, tight: false, s: '열한두세네다여섯덟일곱아홉시이삼사오십일이삼사오육칠팔구분' },
  21: { w: 7, step: 5, tight: false, s: '열한두세네다여섯덟일곱아홉시이삼사오십오분' }
};
/** h는 0~23, m은 0~59. 정각이면 분을 말하지 않는다 */
const words = (h, m) => [H[h % 12 || 12], '시', ...(m ? [T[Math.floor(m / 10)], U[m % 10], '분'] : [])].filter(Boolean);
/** 켤 자리의 번호. tight이면 낱말의 글자가 한 줄에 붙어 있어야 한다. 읽는 차례대로 고를 수 없으면 null */
function light({ s, w, tight }, list) {
  const on = []; let at = 0;
  for (const x of list) {
    if (tight) {
      let i = s.indexOf(x, at);
      while (i >= 0 && Math.floor(i / w) !== Math.floor((i + x.length - 1) / w)) i = s.indexOf(x, i + 1);
      if (i < 0) return null;
      for (let k = 0; k < x.length; k++) on.push(i + k);
      at = i + x.length;
    } else for (const c of x) { const i = s.indexOf(c, at); if (i < 0) return null; on.push(i); at = i + 1; }
  }
  return on;
}
if (typeof module !== 'undefined') module.exports = { BOARDS, words, light, H, U, T };
