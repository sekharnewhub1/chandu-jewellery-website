document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('grid');
  const send = document.getElementById('send');
  if (!grid || !send) return;
  const data = window.ChanduProducts;
  const requested = new URLSearchParams(location.search).get('category') || 'chains';
  const category = data.categories[requested] ? requested : 'chains';
  grid.querySelectorAll('.product').forEach(card => {
    const heading = card.querySelector('h2');
    if (!heading) return;
    const link = document.createElement('a');
    link.href = data.link(category, heading.textContent);
    link.textContent = heading.textContent;
    link.className = 'product-detail-link';
    heading.replaceChildren(link);
    const details = document.createElement('a');
    details.href = link.href;
    details.className = 'product-details-link';
    details.textContent = 'View product details';
    card.querySelector('.body').appendChild(details);
  });
  // Handle the enquiry before older catalogue handlers can discard the links.
  document.addEventListener('click', event => {
    if (!event.target.closest('#send')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const names = [...grid.querySelectorAll('input:checked')].map(input => input.dataset.name);
    if (names.length) location.href = data.whatsapp(data.enquiry(category, names));
  }, true);
});
