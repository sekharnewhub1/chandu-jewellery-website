(() => {
  const labels = {
    'Back to collections':'కలెక్షన్లకు తిరిగి వెళ్లండి', 'Quick enquiry catalogue':'త్వరిత విచారణ కలెక్షన్',
    'Select the designs you like. We will confirm current price, weight and availability on WhatsApp.':'మీకు నచ్చిన డిజైన్లను ఎంచుకోండి. ప్రస్తుత ధర, బరువు మరియు లభ్యతను WhatsAppలో నిర్ధారిస్తాము.',
    'Call or WhatsApp for current price and availability.':'ప్రస్తుత ధర మరియు లభ్యత కోసం కాల్ లేదా WhatsApp చేయండి.',
    'Select this product':'ఈ ఉత్పత్తిని ఎంచుకోండి', 'Send selected enquiry on WhatsApp':'ఎంచుకున్న ఉత్పత్తుల విచారణను WhatsAppలో పంపండి',
    'Select one or more products to continue.':'కొనసాగించడానికి ఒకటి లేదా ఎక్కువ ఉత్పత్తులను ఎంచుకోండి.',
    'Search products...':'ఉత్పత్తులను వెతకండి...', 'Choose category':'వర్గాన్ని ఎంచుకోండి',
    'Product details':'ఉత్పత్తి వివరాలు', 'Weight: available on request':'బరువు అడిగినప్పుడు తెలియజేస్తాము',
    'View product details':'ఉత్పత్తి వివరాలు చూడండి',
    'NEW ARRIVAL':'కొత్త రాక', 'AVAILABLE':'అందుబాటులో ఉంది', 'You may also like':'మీకు ఇవి కూడా నచ్చవచ్చు',
    'Explore another silver collection before sending your enquiry. You can select multiple products and send them together on WhatsApp.':'విచారణ పంపే ముందు మరో వెండి కలెక్షన్ చూడండి. అనేక ఉత్పత్తులను ఎంచుకుని WhatsAppలో పంపవచ్చు.',
    'Back to home':'హోమ్‌కు తిరిగి వెళ్లండి', 'We are here to help':'మీకు సహాయం చేయడానికి',
    'Contact us for your silver story.':'మీ వెండి ఆభరణాల కోసం మమ్మల్ని సంప్రదించండి.',
    'Ask about designs, current prices, weight, purity, availability or delivery. Our team will reply on WhatsApp.':'డిజైన్లు, ధరలు, బరువు, స్వచ్ఛత, లభ్యత లేదా డెలివరీ గురించి అడగండి. మా బృందం WhatsAppలో సమాధానం ఇస్తుంది.',
    'Visit our store':'మా దుకాణాన్ని సందర్శించండి', 'Address':'చిరునామా', 'Phone':'ఫోన్', 'Hours':'పని వేళలు',
    'Open daily · 10:00 AM – 9:30 PM':'ప్రతిరోజూ · ఉదయం 10:00 – రాత్రి 9:30',
    'Call now':'ఇప్పుడే కాల్ చేయండి', 'Get directions':'దారి చూడండి', 'Send an enquiry':'విచారణ పంపండి',
    'Send enquiry on WhatsApp':'WhatsAppలో విచారణ పంపండి', 'Your name':'మీ పేరు', 'Your phone number':'మీ ఫోన్ నంబర్',
    'What are you looking for?':'మీకు ఏమి కావాలి?', 'Product not found':'ఉత్పత్తి కనబడలేదు'
  };
  document.addEventListener('DOMContentLoaded', () => {
    const data = window.ChanduProducts;
    if (data) Object.values(data.categories).forEach(category => {
      labels[category.title] = category.te;
      category.items.forEach(([name, , te]) => { labels[name] = te; });
    });
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'lang-toggle'; button.textContent = 'తెలుగు';
    document.body.appendChild(button);
    let telugu = false;
    const nodes = [];
    const selectors = 'main h1, main h2, main h3, main p, main li, main .eyebrow, main .select, main .note, main .product-badge, main .product-weight, main summary, main .related-products, .product-details-link, .back, #send, .detail b, .detail, .actions .btn, .form button, .action';
    function collect() {
      document.querySelectorAll(selectors).forEach(el => {
        // Translate text nodes separately so links and inputs keep their behavior.
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          const english = node.textContent.trim();
          if (labels[english] && !nodes.some(entry => entry.node === node)) nodes.push({node, english, original:node.textContent});
        }
      });
    }
    button.addEventListener('click', () => {
      telugu = !telugu; collect();
      nodes.forEach(({node, english, original}) => { node.textContent = telugu ? original.replace(english, labels[english]) : original; });
      document.querySelectorAll('input[type="search"]').forEach(input => {
        input.placeholder = telugu ? labels['Search products...'] : 'Search products...';
      });
      document.querySelectorAll('.form input, .form textarea').forEach(input => {
        const english = input.dataset.english || input.placeholder;
        input.dataset.english = english;
        input.placeholder = telugu ? (labels[english] || english) : english;
      });
      document.querySelectorAll('.product-controls select option').forEach(option => {
        const english = option.dataset.english || option.textContent.trim();
        option.dataset.english = english;
        option.textContent = telugu ? (labels[english] || english) : english;
      });
      document.documentElement.lang = telugu ? 'te' : 'en';
      button.textContent = telugu ? 'English' : 'తెలుగు';
      button.setAttribute('aria-pressed', String(telugu));
    });
  });
})();
