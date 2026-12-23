// Send enquiries to the private sheet through the deployed Apps Script web app.
// Apps Script redirects responses across origins, so this background request is opaque.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('enquiry-form') || document.querySelector('.form');
  if (!form) return;
  form.removeAttribute('onsubmit');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = String(fields.get('name') || '').trim();
    const phone = String(fields.get('phone') || '').trim();
    const product = String(fields.get('product') || 'Contact enquiry').trim();
    let requirement = String(fields.get('message') || fields.get('requirement') || '').trim();
    const selected = form.querySelector('select[name="product"]')?.selectedOptions[0];
    if (selected?.dataset.category && window.ChanduProducts) {
      const link = window.ChanduProducts.link(selected.dataset.category, product);
      requirement += (requirement ? '\n' : '') + 'Product link: ' + link;
    }
    const source = location.pathname.endsWith('contact.html') ? 'Contact Us' : 'Website quick enquiry';
    requirement += (requirement ? '\n' : '') + 'Source: ' + source + '\nFollow-up: New\nOrder status: Not ordered';
    const payload = new URLSearchParams({name, phone, product, requirement, source, followUp:'New', orderStatus:'Not ordered'});
    if (window.CHANDU_SHEETS_ENDPOINT) {
      fetch(window.CHANDU_SHEETS_ENDPOINT, {method:'POST', mode:'no-cors', body:payload, keepalive:true})
        .catch(error => console.error('Enquiry request could not be sent', error));
    }
    const message = 'Hello Chandu Jewellery, I have an enquiry.\nName: ' + name + '\nPhone: ' + phone + '\nProduct: ' + product + '\nRequirement: ' + requirement;
    window.open('https://wa.me/918328634845?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });
});
