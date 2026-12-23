(() => {
  const data = window.ChanduProducts;
  const params = new URLSearchParams(location.search);
  const category = params.get('category') || 'chains';
  const set = data.categories[category];
  const item = set && set.items.find(([name]) => data.slug(name) === params.get('product'));
  if (!item) {
    document.getElementById('missing').hidden = false;
    return;
  }
  const [name, image] = item;
  const info = data.details(category, name);
  const list = document.querySelector('#detail ul');
  list.replaceChildren(...[
    'Product code: ' + info.code,
    'Weight: ' + (info.weight || 'Confirm with store'),
    'Purity: ' + (info.purity || 'Confirm with store'),
    'Stock: ' + (info.stock || 'Confirm with store')
  ].map(value => { const li = document.createElement('li'); li.textContent = value; return li; }));
  document.title = name + ' | Chandu Jewellery';
  document.querySelector('meta[name="description"]').content = 'Enquire about ' + name + ' at Chandu Jewellery, Vizianagaram.';
  document.getElementById('name').textContent = name;
  document.getElementById('category').textContent = set.title;
  const photo = document.getElementById('photo');
  photo.src = 'assets/' + image; photo.alt = name;
  if (info.photos?.length) {
    const gallery = document.createElement('div');
    gallery.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    [image, ...info.photos].forEach((file, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = 'Photo ' + (index + 1);
      button.style.cssText = 'padding:8px 12px;border:1px solid #d8a66f;border-radius:12px;background:#21151c;color:#fff';
      button.onclick = () => { photo.src = 'assets/' + file; };
      gallery.appendChild(button);
    });
    const frame = document.createElement('div');
    photo.before(frame); frame.append(photo, gallery);
  }
  document.getElementById('back').href = 'catalogue.html?category=' + encodeURIComponent(category);
  document.getElementById('enquire').href = data.whatsapp(data.enquiry(category, [name]));
  document.getElementById('detail').hidden = false;
})();
