(() => {
  const key = 'chandu-wishlist-v1';
  const recentKey = 'chandu-recent-v1';
  const read = () => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
  const readRecent = () => { try { return JSON.parse(localStorage.getItem(recentKey) || '[]'); } catch { return []; } };
  const saveRecent = token => { try { localStorage.setItem(recentKey, JSON.stringify([token, ...readRecent().filter(x => x !== token)].slice(0, 6))); } catch {} };
  const write = items => { try { localStorage.setItem(key, JSON.stringify(items)); } catch { alert('Browser storage is unavailable.'); } };
  const id = (category, name) => category + '/' + ChanduProducts.slug(name);
  function button(category, name) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'wish-button';
    const token = id(category, name);
    const update = () => { const saved = read().includes(token); b.textContent = saved ? '♥ Saved' : '♡ Save to wishlist'; b.setAttribute('aria-pressed', String(saved)); };
    update();
    b.onclick = () => { const items = read(); write(items.includes(token) ? items.filter(x => x !== token) : [...items, token]); document.querySelectorAll('.wish-button').forEach(el => { if (el.dataset.token === token) { const saved = read().includes(token); el.textContent = saved ? '♥ Saved' : '♡ Save to wishlist'; el.setAttribute('aria-pressed', String(saved)); } }); };
    b.dataset.token = token;
    return b;
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.ChanduProducts) return;
    const style = document.createElement('style');
    style.textContent = '.wish-button,.wish-link{display:inline-block;margin:10px 6px 4px 0;padding:9px 13px;border:1px solid #d8a66f;border-radius:999px;background:#21151c;color:#f6d4a1;font:700 13px Arial,sans-serif;text-decoration:none;cursor:pointer}.wish-button[aria-pressed=true]{background:#d8a66f;color:#21151c}.wish-button:focus-visible,.wish-link:focus-visible{outline:3px solid white;outline-offset:2px}.wish-grid{grid-template-columns:repeat(auto-fit,minmax(240px,1fr));align-items:start}.wish-card{padding:14px;overflow:hidden}.wish-card img{width:100%;height:220px;aspect-ratio:auto;object-fit:cover;object-position:center;border-radius:10px}.wish-card>a{font:600 24px Georgia,serif;color:#fff8f1;text-decoration:none}.wish-card>a:hover{color:#f6d4a1}.wish-card .wish-button{margin-top:2px}.recent-products{margin:28px 0;padding:24px;border:1px solid #d8a66f55;border-radius:16px;background:#281b23}.recent-products h2{margin:0 0 14px;font:600 28px Georgia,serif}.recent-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.recent-card{display:block;color:#fff8f1;text-decoration:none;border:1px solid #d8a66f44;border-radius:12px;overflow:hidden;background:#21151c}.recent-card img{display:block;width:100%;height:120px;object-fit:cover}.recent-card span{display:block;padding:10px;font-weight:700;font-size:13px}.recent-card:hover{border-color:#d8a66f;transform:translateY(-2px)}';
    document.head.appendChild(style);
    const nav = document.querySelector('nav .navlinks, header .actions, nav');
    const link = document.createElement('a'); link.className = 'wish-link'; link.href = 'wishlist.html'; link.textContent = '♡ Wishlist';
    if (nav) nav.appendChild(link);
    document.querySelectorAll('#grid .product').forEach(card => {
      const name = card.querySelector('h2')?.textContent.trim();
      const category = new URLSearchParams(location.search).get('category') || 'chains';
      if (name && ChanduProducts.categories[category]) card.querySelector('.body')?.appendChild(button(category, name));
    });
    const category = new URLSearchParams(location.search).get('category');
    const name = document.getElementById('name')?.textContent.trim();
    if (name && ChanduProducts.categories[category]) { saveRecent(id(category, name)); document.getElementById('enquire')?.after(button(category, name)); }
    if (document.getElementById('wish-list')) render();
    if (document.getElementById('grid')) {
      renderRecent();
      document.getElementById('grid').addEventListener('click', event => {
        const card = event.target.closest('.product');
        const name = card?.querySelector('h2')?.textContent.trim();
        const category = new URLSearchParams(location.search).get('category') || 'chains';
        if (name && ChanduProducts.categories[category]) { saveRecent(id(category, name)); document.querySelector('.recent-products')?.remove(); renderRecent(); }
      });
    }
  });
  function render() {
    const list = document.getElementById('wish-list'); list.replaceChildren();
    const items = read();
    for (const [category, set] of Object.entries(ChanduProducts.categories)) for (const [name, image] of set.items) {
      if (!items.includes(id(category, name))) continue;
      const card = document.createElement('article'); card.className = 'wish-card';
      const img = document.createElement('img'); img.src = 'assets/' + image; img.alt = name;
      const a = document.createElement('a'); a.href = ChanduProducts.link(category, name); a.textContent = name;
      const remove = document.createElement('button'); remove.textContent = 'Remove'; remove.className = 'wish-button';
      remove.onclick = () => { write(read().filter(x => x !== id(category, name))); render(); };
      card.append(img, a, remove); list.appendChild(card);
    }
    if (!list.children.length) list.textContent = 'Your wishlist is empty. Save products from the catalogue.';
  }
  function renderRecent() {
    const recent = readRecent(); if (!recent.length) return;
    const section = document.createElement('section'); section.className = 'recent-products';
    section.innerHTML = '<h2>Recently viewed</h2><div class="recent-grid"></div>';
    const grid = section.querySelector('.recent-grid');
    for (const token of recent) {
      const [category, slug] = token.split('/'); const data = ChanduProducts.categories[category];
      const item = data?.items.find(x => ChanduProducts.slug(x[0]) === slug); if (!item) continue;
      const card = document.createElement('a'); card.className = 'recent-card'; card.href = ChanduProducts.link(category, item[0]);
      card.innerHTML = '<img loading="lazy" src="assets/' + item[1] + '" alt=""><span>' + item[0] + '</span>';
      grid.appendChild(card);
    }
    if (grid.children.length) document.getElementById('grid').after(section);
  }
})();
