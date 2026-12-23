// Supplement the existing language switch without replacing interactive elements.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.lang-toggle');
  if (!toggle) return;
  const words = {
    'How is the price calculated?':'ధర ఎలా నిర్ణయిస్తారు?',
    'Price depends on current silver rate, product weight, making charges and design. We confirm the exact details on WhatsApp or at the shop.':'ప్రస్తుత వెండి ధర, బరువు, తయారీ ఛార్జీలు మరియు డిజైన్ ఆధారంగా ధర ఉంటుంది. పూర్తి వివరాలు WhatsAppలో లేదా దుకాణంలో తెలియజేస్తాము.',
    'Do you share weight and purity details?':'బరువు, స్వచ్ఛత వివరాలు అందిస్తారా?',
    'Yes. Ask us for product weight and available purity details before confirming your purchase.':'అవును. కొనుగోలు నిర్ధారించే ముందు బరువు, స్వచ్ఛత వివరాలు అడగండి.',
    'Do you provide local delivery?':'స్థానిక డెలివరీ అందిస్తారా?',
    'Local Vizianagaram delivery may be available. Send your location on WhatsApp for confirmation.':'విజయనగరంలో స్థానిక డెలివరీ అందుబాటులో ఉండవచ్చు. నిర్ధారణ కోసం మీ ప్రాంతాన్ని WhatsAppలో పంపండి.',
    'Can I exchange an item?':'వస్తువును మార్చుకోవచ్చా?',
    'Exchange rules depend on the product and condition. Please confirm the exchange policy before purchase.':'మార్పిడి నియమాలు వస్తువు, దాని స్థితిపై ఆధారపడతాయి. కొనుగోలు ముందు విధానాన్ని నిర్ధారించండి.',
    'Your requirement':'మీ అవసరం', 'Choose a product':'ఉత్పత్తిని ఎంచుకోండి',
    'Festival & combo offers':'పండుగ & కాంబో ఆఫర్లు', 'Local delivery':'స్థానిక డెలివరీ',
    'Ask for offers':'ఆఫర్ల గురించి అడగండి', 'Check delivery':'డెలివరీ వివరాలు',
    'Product code':'ఉత్పత్తి కోడ్', 'Weight':'బరువు', 'Purity':'స్వచ్ఛత', 'Stock':'స్టాక్',
    'Confirm with store':'దుకాణంలో నిర్ధారించండి'
  };
  const originals = new Map();
  toggle.addEventListener('click', () => setTimeout(() => {
    const telugu = toggle.textContent.trim() === 'English';
    if (telugu) {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement.closest('script,style,button,.lang-toggle')) continue;
        const original = node.textContent, translated = words[original.trim()];
        if (translated) { originals.set(node, original); node.textContent = original.replace(original.trim(), translated); }
      }
      document.querySelectorAll('[placeholder]').forEach(el => {
        if (words[el.placeholder]) { el.dataset.extraPlaceholder = el.placeholder; el.placeholder = words[el.placeholder]; }
      });
    } else {
      originals.forEach((value, node) => { node.textContent = value; }); originals.clear();
      document.querySelectorAll('[data-extra-placeholder]').forEach(el => { el.placeholder = el.dataset.extraPlaceholder; delete el.dataset.extraPlaceholder; });
    }
  }, 0));
});
