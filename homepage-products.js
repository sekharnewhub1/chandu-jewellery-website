document.addEventListener('DOMContentLoaded', () => {
  const data = window.ChanduProducts;
  if (!data) return;
  const find = name => Object.entries(data.categories).find(([, set]) => set.items.some(([n]) => n === name));
  document.querySelectorAll('#new-arrivals .extra-card').forEach(card => {
    const name = card.querySelector('h3')?.textContent.trim();
    const match = find(name);
    if (!match) return;
    const [category] = match;
    const actions = card.querySelector('.extra-actions');
    if (!actions) return;
    const enquiry = actions.querySelector('a');
    if (enquiry) enquiry.href = data.whatsapp(data.enquiry(category, [name]));
    const detail = document.createElement('a');
    detail.href = data.link(category, name);
    detail.textContent = 'View product';
    actions.appendChild(detail);
  });
  const select = document.querySelector('#enquiry-form select[name="product"]');
  if (!select) return;
  const placeholder = new Option('Choose a product', '');
  placeholder.disabled = true; placeholder.selected = true;
  select.replaceChildren(placeholder);
  Object.entries(data.categories).forEach(([key, set]) => {
    const group = document.createElement('optgroup');
    group.label = set.title;
    set.items.forEach(([name]) => {
      const option = new Option(name, name);
      option.dataset.category = key;
      group.appendChild(option);
    });
    select.appendChild(group);
  });
  select.required = true;
});
