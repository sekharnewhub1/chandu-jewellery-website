// Keep category enquiries traceable when customers use the chat assistant.
document.addEventListener('click', event => {
  const send = event.target.closest('.chatbot-send');
  if (!send || send.dataset.mode !== 'product' || !window.ChanduProducts) return;
  const key = document.querySelector('.chatbot-product')?.value;
  const category = window.ChanduProducts.categories[key];
  if (!category) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const url = new URL('catalogue.html', document.baseURI);
  url.searchParams.set('category', key);
  location.href = window.ChanduProducts.whatsapp('Hello Chandu Jewellery, I want to enquire about ' + category.title + '.\nCollection link: ' + url.href + '\nPlease share current price, weight and availability.');
}, true);
