(() => {
  const header = document.querySelector('.site-header');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const menu = document.querySelector('.header-menu');
  if (menu) {
    menu.querySelectorAll('[data-close-menu]').forEach((item) => item.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') menu.open = false; });
  }

  document.querySelectorAll('.shop-look-track').forEach((track) => {
    track.addEventListener('pointerenter', () => track.classList.add('is-paused'));
    track.addEventListener('pointerleave', () => track.classList.remove('is-paused'));
    track.addEventListener('focusin', () => track.classList.add('is-paused'));
    track.addEventListener('focusout', () => track.classList.remove('is-paused'));
    window.addEventListener('pageshow', () => track.classList.remove('is-paused'));
  });

  const reelVideos = [...document.querySelectorAll('.shop-look-video')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }), { threshold: 0.15 });
    reelVideos.forEach((video) => observer.observe(video));
  } else reelVideos.forEach((video) => video.play().catch(() => {}));

  document.querySelectorAll('[data-variant-select]').forEach((select) => {
    const price = document.querySelector(select.dataset.priceTarget);
    const comparePrice = document.querySelector(select.dataset.compareTarget);
    const addButton = document.querySelector(select.dataset.buttonTarget);
    const checkout = select.dataset.checkoutTarget ? document.querySelector(select.dataset.checkoutTarget) : null;
    const update = () => {
      const selected = select.options[select.selectedIndex];
      if (!selected) return;
      if (price) price.textContent = selected.dataset.priceLabel || price.textContent;
      if (comparePrice) {
        const compareLabel = selected.dataset.comparePriceLabel || '';
        comparePrice.textContent = compareLabel;
        comparePrice.hidden = !compareLabel;
      }
      const available = selected.dataset.available === 'true';
      if (addButton) {
        addButton.disabled = !available;
        addButton.textContent = available ? addButton.dataset.addLabel : addButton.dataset.soldLabel;
      }
      if (checkout) checkout.hidden = !available;
    };
    select.addEventListener('change', update);
    update();
  });

  document.querySelectorAll('[data-product-section]').forEach((section) => {
    const variantSelect = section.querySelector('[data-variant-select]');
    const optionGroups = [...section.querySelectorAll('[data-option-group]')];
    if (!variantSelect || !optionGroups.length) return;

    const variantOptions = [...variantSelect.options].map((option) => ({
      element: option,
      values: [option.dataset.option1, option.dataset.option2, option.dataset.option3].filter((value) => value !== ''),
      available: option.dataset.available === 'true',
    }));
    const colorGroup = optionGroups.find((group) => group.dataset.optionName?.trim().toLowerCase() === 'color');
    const sizeGroup = optionGroups.find((group) => group.dataset.optionName?.trim().toLowerCase() === 'size');

    const updateSelectedVariant = () => {
      const selectedColor = colorGroup?.querySelector('[data-option-input]:checked')?.value;

      // Limit size choices to available variants in the selected color.
      if (colorGroup && sizeGroup && selectedColor) {
        const colorIndex = Number(colorGroup.dataset.optionIndex);
        const sizeIndex = Number(sizeGroup.dataset.optionIndex);
        const availableSizes = new Set(variantOptions
          .filter((variant) => variant.available && variant.values[colorIndex] === selectedColor)
          .map((variant) => variant.values[sizeIndex]));
        const sizeInputs = [...sizeGroup.querySelectorAll('[data-option-input]')];

        sizeInputs.forEach((input) => {
          const available = availableSizes.has(input.value);
          const label = sizeGroup.querySelector('label[for="' + CSS.escape(input.id) + '"]');
          input.disabled = !available;
          if (label) {
            label.hidden = !available;
            label.style.display = available ? '' : 'none';
            label.classList.toggle('is-unavailable', !available);
            label.setAttribute('aria-disabled', String(!available));
          }
          if (!available) input.checked = false;
        });

        if (!sizeInputs.some((input) => input.checked && !input.disabled)) {
          const firstAvailableSize = sizeInputs.find((input) => !input.disabled);
          if (firstAvailableSize) firstAvailableSize.checked = true;
        }
      }

      const selectedValues = optionGroups.map((group) => group.querySelector('[data-option-input]:checked')?.value);
      if (selectedValues.some((value) => value === undefined)) return;

      const match = variantOptions.find((variant) => variant.values.length === selectedValues.length && variant.values.every((value, index) => value === selectedValues[index]))?.element;

      const addButton = variantSelect.dataset.buttonTarget ? document.querySelector(variantSelect.dataset.buttonTarget) : null;
      if (!match) {
        if (addButton) {
          addButton.disabled = true;
          addButton.textContent = 'Unavailable';
        }
        return;
      }

      variantSelect.value = match.value;
      variantSelect.dispatchEvent(new Event('change', { bubbles: true }));

      const gallery = section.querySelector('.product-page__gallery');
      const mediaItems = gallery ? [...gallery.querySelectorAll('[data-product-media]')] : [];
      if (mediaItems.length) {
        const mediaId = match.dataset.mediaId;
        const hasVariantMedia = mediaId && mediaItems.some((item) => item.dataset.productMedia === mediaId);
        if (hasVariantMedia) {
          mediaItems.forEach((item) => { item.hidden = item.dataset.productMedia !== mediaId; });
        } else {
          const colorGroup = optionGroups.find((group) => group.dataset.optionName?.trim().toLowerCase() === 'color');
          const selectedColor = colorGroup?.querySelector('[data-option-input]:checked')?.value?.trim().toLowerCase();
          const colorMatches = selectedColor
            ? mediaItems.filter((item) => (item.querySelector('img')?.alt || '').toLowerCase().includes(selectedColor))
            : [];
          const visibleMedia = colorMatches.length ? colorMatches : mediaItems;
          mediaItems.forEach((item) => { item.hidden = !visibleMedia.includes(item); });
        }
      }
    };

    optionGroups.forEach((group) => group.addEventListener('change', updateSelectedVariant));
    updateSelectedVariant();
  });
  document.querySelectorAll('a[href="#product-reviews"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const reviews = document.getElementById('product-reviews');
      if (!reviews) return;
      event.preventDefault();
      history.replaceState(null, '', '#product-reviews');
      reviews.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      reviews.focus({ preventScroll: true });
    });
  });
})();

