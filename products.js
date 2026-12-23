/* Shared catalogue data. Product URLs remain stable within each category. */
window.ChanduProducts = (() => {
  const categories = {
    chains: {title:'Chains & Lockets', te:'చెయిన్లు & లాకెట్లు', items:[['Classic Silver Chain','classic-chain-final.webp','క్లాసిక్ వెండి చైన్'],['Silver Pendant Locket','locket.webp','వెండి పెండెంట్ లాకెట్'],['Silver Heart Locket','heart-locket.webp','వెండి హార్ట్ లాకెట్']]},
    anklets: {title:'Silver Anklets', te:'వెండి పట్టీలు', items:[['Traditional Silver Anklets','commons-anklets.webp','సాంప్రదాయ వెండి పట్టీలు'],['Designer Payal','gallery-anklets.webp','డిజైనర్ పాయల్'],['Bell Anklets','gallery-ornament-3.avif','గంటల పట్టీలు']]},
    gifts: {title:'Silver Gifts', te:'వెండి బహుమతులు', items:[['Silver Bowl Gift','baby-bowl.webp','వెండి గిన్నె బహుమతి'],['Silver Glass Gift','baby-glass.webp','వెండి గ్లాసు బహుమతి'],['Silver Kundulu Gift','kundulu.webp','వెండి కుండ బహుమతి']]},
    women: {title:'Women’s Jewellery', te:'మహిళల ఆభరణాలు', items:[['Daily Wear Silver Chain','gallery-chain.webp','రోజువారీ వెండి చైన్'],['Women’s Silver Locket','locket.webp','మహిళల వెండి లాకెట్'],['Traditional Silver Anklet','gallery-anklets.webp','సాంప్రదాయ వెండి పట్టీ']]},
    wedding: {title:'Wedding Gifts', te:'వివాహ బహుమతులు', items:[['Wedding Silver Gift Set','kundulu.webp','వివాహ వెండి బహుమతి సెట్'],['Silver Couple Rings','couple-rings.webp','వెండి జంట ఉంగరాలు'],['Traditional Wedding Silver Bowl','baby-bowl.webp','సాంప్రదాయ వివాహ వెండి గిన్నె']]},
    baby: {title:'Baby Gifts', te:'బేబీ బహుమతులు', items:[['Baby Silver Bowl','baby-bowl.webp','బేబీ వెండి గిన్నె'],['Baby Silver Glass','baby-glass.webp','బేబీ వెండి గ్లాసు'],['Baby Function Gift','kundulu.webp','బేబీ ఫంక్షన్ బహుమతి']]},
    articles: {title:'Silver Articles', te:'వెండి వస్తువులు', items:[['Silver Bowl','baby-bowl.webp','వెండి గిన్నె'],['Silver Glass','baby-glass.webp','వెండి గ్లాసు'],['Silver Kundulu','kundulu.webp','వెండి కుండ']]},
    orders: {title:'Special Orders', te:'ప్రత్యేక ఆర్డర్లు', items:[['Wedding Silver Gift Set','couple-rings.webp','వివాహ వెండి బహుమతి సెట్'],['Baby Silver Gift Set','baby-bowl.webp','బేబీ వెండి బహుమతి సెట్'],['Pooja Silver Kundulu','kundulu.webp','పూజ వెండి కుండ']]}
  };
  const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  // Fill these only from the shop's verified inventory. Null means unconfirmed.
  const inventory = window.CHANDU_INVENTORY || {};
  const details = (category, name) => ({
    code: category.toUpperCase() + '-' + slug(name).toUpperCase(),
    weight: null, purity: null, stock: null, photos: [],
    ...inventory[category + '/' + slug(name)]
  });
  const link = (category, name) => {
    const url = new URL('product.html', document.baseURI);
    url.searchParams.set('category', category);
    url.searchParams.set('product', slug(name));
    return url.href;
  };
  const whatsapp = message => 'https://wa.me/918328634845?text=' + encodeURIComponent(message);
  const enquiry = (category, names) => 'Hello Chandu Jewellery, I want to enquire about:\n\n' + names.map(name => '• ' + name + '\nProduct link: ' + link(category, name)).join('\n\n') + '\n\nPlease share current price, weight and availability.';
  return {categories, slug, link, whatsapp, enquiry, details};
})();
