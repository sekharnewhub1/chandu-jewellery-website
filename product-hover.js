document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#grid .product').forEach((card, index) => {
    const image = card.querySelector('img');
    const name = card.querySelector('h2')?.textContent.trim();
    const description = card.querySelector('.body > p')?.textContent.trim();
    const checkbox = card.querySelector('.select input[type="checkbox"]');
    if (!image || !name || !checkbox) return;

    const details = document.createElement('section');
    details.className = 'product-hover-details';
    details.id = `product-hover-details-${index}`;
    details.setAttribute('aria-label', `${name} details`);

    const title = document.createElement('h3');
    title.textContent = name;
    const summary = document.createElement('p');
    summary.textContent = description || 'Ask us for current product details.';
    const meta = document.createElement('div');
    meta.className = 'product-hover-meta';
    meta.innerHTML = '<span>Price: Call or WhatsApp</span><span>Rating: Not available yet</span>';
    const select = document.createElement('button');
    select.type = 'button';
    select.className = 'product-hover-select';
    select.textContent = 'Select this product';
    select.addEventListener('click', () => {
      checkbox.checked = !checkbox.checked;
      checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    });
    details.append(title, summary, meta, select);
    card.appendChild(details);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'product-details-toggle';
    toggle.textContent = 'Quick details';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', details.id);
    toggle.addEventListener('click', () => {
      const open = card.classList.toggle('details-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Hide details' : 'Quick details';
    });
    card.querySelector('.body')?.appendChild(toggle);
  });
});
