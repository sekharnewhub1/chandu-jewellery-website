(() => {
  function frameImage(image) {
    if (image.parentElement?.classList.contains('image-zoom-frame')) return;
    const frame = document.createElement('div');
    frame.className = 'image-zoom-frame';
    if (image.classList.contains('collection-photo')) frame.classList.add('collection-frame');
    image.before(frame);
    frame.appendChild(image);
  }

  function prepare(root) {
    const selector = 'img.collection-photo, .product-card > img, .detail > img.photo';
    if (root.nodeType !== 1 && root !== document) return;
    if (root.matches?.(selector)) frameImage(root);
    root.querySelectorAll?.(selector).forEach(frameImage);
  }

  document.addEventListener('DOMContentLoaded', () => {
    prepare(document);
    // Collection and catalogue cards can be added after the page loads.
    new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(prepare));
    }).observe(document.body, {childList: true, subtree: true});
  });
})();
