(() => {
  const photos = '.product-preview > img, .premium-gallery-card > img, #photo, .product-card img, .wish-card img';
  const surfaces = '.hero-art, .image-zoom-frame, .product-preview, .premium-gallery-card, .photo-stage';
  let viewer;
  let returnFocus;

  function focusAt(surface, event) {
    const rect = surface.getBoundingClientRect();
    const fraction = (value, size) => Math.min(100, Math.max(0, value / size * 100)) + '%';
    surface.style.setProperty('--zoom-x', fraction(event.clientX - rect.left, rect.width));
    surface.style.setProperty('--zoom-y', fraction(event.clientY - rect.top, rect.height));
  }

  function createViewer() {
    const dialog = document.createElement('dialog');
    dialog.className = 'photo-viewer';
    dialog.setAttribute('aria-labelledby', 'viewer-title');
    dialog.innerHTML = `<div class="photo-toolbar">
      <strong id="viewer-title"></strong>
      <button type="button" class="zoom-level" aria-label="2× zoom" aria-pressed="true">2×</button>
      <button type="button" class="close-photo" autofocus>Close</button>
    </div><div class="photo-stage"><img alt="" draggable="false"></div>`;
    const stage = dialog.querySelector('.photo-stage');
    const photo = stage.querySelector('img');
    photo.onload = () => stage.style.setProperty('--ratio', photo.naturalWidth / photo.naturalHeight);
    const level = dialog.querySelector('.zoom-level');
    level.onclick = () => level.setAttribute('aria-pressed', String(stage.classList.toggle('magnified')));
    stage.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' && stage.classList.contains('magnified')) {
        stage.setPointerCapture(event.pointerId);
        focusAt(stage, event);
      }
    });
    dialog.querySelector('.close-photo').onclick = () => dialog.close();
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => returnFocus?.focus({preventScroll: true}));
    document.body.appendChild(dialog);
    return dialog;
  }

  function showPhoto(trigger) {
    viewer ??= createViewer();
    if (viewer.open) return;
    returnFocus = trigger;
    const stage = viewer.querySelector('.photo-stage');
    const photo = stage.querySelector('img');
    const name = trigger.alt || 'Silver chain';
    viewer.querySelector('#viewer-title').textContent = name;
    viewer.querySelector('.close-photo').textContent = document.documentElement.lang === 'te' ? 'మూసేయండి' : 'Close';
    stage.style.removeProperty('--zoom-x');
    stage.style.removeProperty('--zoom-y');
    stage.style.setProperty('--ratio', trigger.naturalHeight ? trigger.naturalWidth / trigger.naturalHeight : 1);
    stage.classList.add('magnified');
    viewer.querySelector('.zoom-level').setAttribute('aria-pressed', 'true');
    photo.alt = name;
    photo.src = trigger.dataset.zoomSrc || trigger.currentSrc || trigger.src;
    viewer.showModal();
  }

  function frameImage(image) {
    if (image.parentElement?.classList.contains('image-zoom-frame')) return;
    const frame = document.createElement('div');
    frame.className = 'image-zoom-frame';
    if (image.classList.contains('collection-photo')) frame.classList.add('collection-frame');
    image.before(frame);
    frame.appendChild(image);
  }

  function prepare(root) {
    const selector = 'img.collection-photo, .product-card > img, img#photo, .wish-card > img';
    if (root.nodeType !== 1 && root !== document) return;
    if (root.matches?.(selector)) frameImage(root);
    root.querySelectorAll?.(selector).forEach(frameImage);
    function enable(image) {
      image.classList.add('zoom-trigger');
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', 'Enlarge ' + (image.alt || 'product photo'));
    }
    if (root.matches?.(photos)) enable(root);
    root.querySelectorAll(photos).forEach(enable);
  }

  document.addEventListener('DOMContentLoaded', () => {
    prepare(document);
    document.addEventListener('pointermove', event => {
      const surface = event.target.closest?.(surfaces);
      if (surface && (event.pointerType !== 'touch' || surface.classList.contains('magnified'))) {
        focusAt(surface, event);
      }
    }, {passive: true});
    document.addEventListener('click', event => {
      const trigger = event.target.closest('.zoom-trigger, [data-zoom-src]');
      if (trigger) showPhoto(trigger);
    });
    document.addEventListener('keydown', event => {
      if (event.target.matches('.zoom-trigger') && ['Enter', ' '].includes(event.key)) {
        event.preventDefault();
        showPhoto(event.target);
      }
    });
    // Collection and catalogue cards can be added after the page loads.
    new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(prepare));
    }).observe(document.body, {childList: true, subtree: true});
  });
})();
