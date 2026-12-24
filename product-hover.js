document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#grid .product, #new-arrivals .extra-card').forEach((card, index) => {
    const image = card.querySelector('img');
    const name = card.querySelector('h2, h3')?.textContent.trim();
    if (!image || !name) return;

    const preview = document.createElement('div');
    preview.className = 'product-preview';
    image.before(preview);
    preview.appendChild(image);

    const details = document.createElement('section');
    details.className = 'product-hover-details';
    details.id = `product-preview-details-${index}`;
    details.setAttribute('aria-label', `${name} details`);
    const title = document.createElement('h3');
    title.textContent = name;
    const description = document.createElement('p');
    description.textContent = 'Silver jewellery · Weight and availability on request';
    const meta = document.createElement('div');
    meta.className = 'product-hover-meta';
    meta.textContent = 'Price: Call or WhatsApp · Rating: Not available yet';
    details.append(title, description, meta);

    const checkbox = card.querySelector('.select input[type="checkbox"]');
    const existingLink = card.querySelector('.extra-actions a');
    if (checkbox) {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'product-hover-action';
      const update = () => { action.textContent = checkbox.checked ? 'Selected ✓' : 'Select product'; };
      action.addEventListener('click', () => { checkbox.click(); update(); });
      checkbox.addEventListener('change', update);
      update();
      details.appendChild(action);
    } else if (existingLink) {
      const action = document.createElement('a');
      action.className = 'product-hover-action';
      action.href = existingLink.href;
      action.textContent = 'WhatsApp enquiry';
      details.appendChild(action);
    }
    preview.appendChild(details);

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
    (card.querySelector('.body') || card).appendChild(toggle);
  });
});
