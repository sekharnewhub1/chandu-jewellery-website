// Set the store's GA4 Measurement ID after configuring consent requirements.
window.CHANDU_GA_ID = 'G-23NP0VM28G';
window.CHANDU_MAPS_URL = ''; // Paste the verified Google Maps share link.
window.CHANDU_REVIEWS_URL = ''; // Paste the shop's Google review link.
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const productName = document.querySelector('#name');
    if (productName && productName.textContent.trim() === 'Silver Kundulu Gift') {
      const details = document.querySelector('#detail');
      const list = details?.querySelector('ul');
      if (list && !details.querySelector('.live-price-box')) {
        const box = document.createElement('li');
        box.className = 'live-price-box';
        box.innerHTML = '<strong>Offer: 10% discount · Stock: Available</strong><br><label>Choose weight: <select class="weight-choice">' + [15,20,25,30,35,40,45,50].map(w => '<option value="' + w + '">' + w + ' grams</option>').join('') + '</select></label><br><span class="price-result"></span>';
        list.appendChild(box);
        const select = box.querySelector('.weight-choice'), result = box.querySelector('.price-result');
        const update = () => { const weight = Number(select.value), total = weight * 157 + 100, offer = total * .9; result.textContent = '₹157/g × ' + weight + 'g + ₹100 making = ₹' + total.toFixed(0) + ' · Offer price: ₹' + offer.toFixed(0); };
        select.addEventListener('change', update); update();
      }
    }
    if (window.CHANDU_MAPS_URL) document.querySelectorAll('a[href*="google.com/maps"]').forEach(a => { a.href = window.CHANDU_MAPS_URL; });
    if (window.CHANDU_REVIEWS_URL) document.querySelectorAll('#reviews a').forEach(a => { a.href = window.CHANDU_REVIEWS_URL; });
    const category = new URLSearchParams(location.search).get('category') || 'chains';
    document.querySelectorAll('#grid .product').forEach(card => {
      const name = card.querySelector('h2')?.textContent.trim();
      if (!name || !window.ChanduProducts) return;
      const info = ChanduProducts.details(category, name);
      const badge = card.querySelector('.product-badge');
      if (badge) badge.textContent = info.stock || 'Confirm availability';
    });
    document.querySelectorAll('#new-arrivals .status').forEach(badge => { badge.textContent = 'Design reference'; });
  });
  const id = window.CHANDU_GA_ID;
  if (/^G-[A-Z0-9]+$/.test(id)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', id, {send_page_view:true});
    const script = document.createElement('script');
    script.async = true; script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  window.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (a && /wa\.me\//.test(a.href)) window.gtag?.('event', 'enquiry_click', {channel:'whatsapp'});
    if (a && /product\.html/.test(a.href)) window.gtag?.('event', 'view_product_link', {product:new URL(a.href).searchParams.get('product') || ''});
    if (event.target.closest('#send')) window.gtag?.('event', 'enquiry_click', {channel:'catalogue'});
  }, true);
  document.addEventListener('submit', event => {
    if (event.target.matches('#enquiry-form, .form')) window.gtag?.('event', 'enquiry_submit', {channel:'form'});
  });
})();
