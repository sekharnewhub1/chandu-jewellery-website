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
  document.title = name + ' | Chandu Jewellery';
  document.querySelector('meta[name="description"]').content = 'Enquire about ' + name + ' at Chandu Jewellery, Vizianagaram.';
  document.getElementById('name').textContent = name;
  document.getElementById('category').textContent = set.title;
  const photo = document.getElementById('photo');
  photo.src = 'assets/' + image; photo.alt = name;
  document.getElementById('back').href = 'catalogue.html?category=' + encodeURIComponent(category);
  document.getElementById('enquire').href = data.whatsapp(data.enquiry(category, [name]));
  document.getElementById('detail').hidden = false;
})();
