// 자료/목록.json 을 읽어 첫 화면 카드를 만들고, 키워드로 거른다.
const grid = document.getElementById('grid');
const soon = document.getElementById('soon');
const input = document.getElementById('q');
const msg = document.getElementById('msg');
const norm = s => s.normalize('NFC').toLowerCase().replace(/[\s「」'"‘’“”]/g, '');

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}
function img(src, cls) {
  const e = el('img', cls);
  e.src = src;
  e.alt = '';
  return e;
}

function card(it) {
  const a = el('a', 'item');
  a.href = `/자료/${it.키워드}/`;
  a.dataset.search = norm(it.키워드 + it.제목 + it.분류);
  const thumb = el('div', 'thumb');
  if (it.표지) {
    thumb.append(img(it.표지, 'cover'));
  } else {
    const duo = el('div', 'duo');
    duo.append(img(`/assets/img/boss-${it.대표}.webp`), img(`/assets/img/blue-${it.블루}.png`, 'px'));
    thumb.append(el('b', '', it.키워드), duo);
  }
  const [, m, d] = it.확인.split('-').map(Number);
  const meta = el('p');
  meta.append(el('span', 'chip', it.분류), `${m}월 ${d}일 확인`);
  const body = el('div', 'item-body');
  body.append(el('h3', '', it.제목), meta);
  a.append(thumb, body);
  return a;
}

function filter() {
  const q = norm(input.value);
  let hits = 0;
  for (const a of grid.querySelectorAll('a.item')) {
    a.hidden = !a.dataset.search.includes(q);
    if (!a.hidden) hits++;
  }
  soon.hidden = q !== '';
  msg.textContent = hits ? '' : `「${input.value.trim()}」 자료는 아직 없어요. 키워드를 다시 확인해 주세요.`;
}

fetch('/자료/목록.json', { cache: 'no-cache' }) // 새 자료가 바로 보이게 매번 새로 확인
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(list => {
    soon.before(...list.map(card));
    input.addEventListener('input', filter);
    if (input.value) filter(); // 뒤로 가기로 돌아오면 검색어가 남아 있다
  })
  .catch(() => { msg.textContent = '자료 목록을 불러오지 못했어요. 새로고침해 주세요.'; });
