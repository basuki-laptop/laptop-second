(() => {
  const THEME_KEY = 'laptop-second-theme';
  const WA_NUMBER = '6281957028868';
  const root = document.documentElement;

  const SUN_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
  const MOON_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  const CLOSE_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>';


  function formatRupiah(value) {
    return 'Rp ' + Math.round(value).toLocaleString('id-ID');
  }

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', resolved);
    try {
      localStorage.setItem(THEME_KEY, resolved);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      const isLight = resolved === 'light';
      const label = isLight ? 'Ubah ke mode gelap' : 'Ubah ke mode terang';
      toggle.setAttribute('aria-pressed', String(isLight));
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
      toggle.innerHTML = isLight ? MOON_ICON : SUN_ICON;
    }
  }

  function initTheme() {
    let savedTheme = 'dark';
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      savedTheme = 'dark';
    }
    applyTheme(savedTheme);

    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'light' ? 'dark' : 'light');
      });
    }
  }

  function initHeaderAndMobileSlider() {
    const header = document.querySelector('.site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const desktopNav = document.getElementById('primary-nav-links');

    if (header) {
      const syncScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      syncScroll();
      window.addEventListener('scroll', syncScroll, { passive: true });
    }

    if (!menuToggle || !desktopNav) return;

    const sourceLinks = Array.from(desktopNav.querySelectorAll('a'));
    if (!sourceLinks.length) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.id = 'nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const drawer = document.createElement('aside');
    drawer.className = 'mobile-drawer';
    drawer.id = 'mobile-nav-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Menu navigasi utama');
    drawer.setAttribute('aria-hidden', 'true');

    const drawerHeader = document.createElement('div');
    drawerHeader.className = 'drawer-header';

    const drawerLabel = document.createElement('span');
    drawerLabel.className = 'micro-label micro-label-gold';
    drawerLabel.textContent = 'Laptop Second Menu';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'drawer-close';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Tutup menu navigasi');
    closeBtn.innerHTML = CLOSE_ICON;

    drawerHeader.append(drawerLabel, closeBtn);

    const mobileNav = document.createElement('nav');
    mobileNav.className = 'mobile-drawer-nav';
    mobileNav.setAttribute('aria-label', 'Navigasi mobile');

    sourceLinks.forEach((link, idx) => {
      const item = document.createElement('a');
      item.className = 'drawer-link';
      item.href = link.getAttribute('href') || '#';
      if (link.getAttribute('aria-current') === 'page') {
        item.setAttribute('aria-current', 'page');
      }

      const leftGroup = document.createElement('span');
      leftGroup.className = 'drawer-link-left';

      const indexSpan = document.createElement('span');
      indexSpan.className = 'drawer-link-index';
      indexSpan.textContent = String(idx + 1).padStart(2, '0');

      const labelSpan = document.createElement('span');
      labelSpan.className = 'drawer-link-label';
      labelSpan.textContent = link.textContent.trim();

      leftGroup.append(indexSpan, labelSpan);

      const arrowSpan = document.createElement('span');
      arrowSpan.className = 'drawer-link-arrow';
      arrowSpan.setAttribute('aria-hidden', 'true');
      arrowSpan.textContent = '→';

      item.append(leftGroup, arrowSpan);
      item.addEventListener('click', () => setDrawerState(false, false));
      mobileNav.appendChild(item);
    });

    const drawerFooter = document.createElement('div');
    drawerFooter.className = 'drawer-footer';

    drawer.append(drawerHeader, mobileNav, drawerFooter);
    document.body.append(backdrop, drawer);

    menuToggle.setAttribute('aria-controls', 'mobile-nav-drawer');
    menuToggle.setAttribute('aria-expanded', 'false');

    function setDrawerState(open, restoreFocus = false) {
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      root.classList.toggle('nav-locked', open);
      document.body.classList.toggle('nav-locked', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));

      if (open) {
        requestAnimationFrame(() => {
          closeBtn.focus();
        });
      } else if (restoreFocus) {
        menuToggle.focus();
      }
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      setDrawerState(!isOpen, isOpen);
    });

    closeBtn.addEventListener('click', () => {
      setDrawerState(false, true);
    });

    backdrop.addEventListener('click', () => {
      setDrawerState(false, true);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && drawer.classList.contains('is-open')) {
        setDrawerState(false, false);
      }
    });
  }

  function renderPagination(container, totalPages, currentPage, onPageSelect) {
    if (!container) return;
    container.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '← Sebelumnya';
    prevBtn.disabled = currentPage <= 1;
    prevBtn.addEventListener('click', () => onPageSelect(currentPage - 1));
    container.appendChild(prevBtn);

    for (let page = 1; page <= totalPages; page += 1) {
      const pageBtn = document.createElement('button');
      pageBtn.type = 'button';
      pageBtn.className = 'page-btn tnum';
      pageBtn.textContent = String(page).padStart(2, '0');
      pageBtn.setAttribute('aria-label', `Halaman ${page}`);
      if (page === currentPage) {
        pageBtn.setAttribute('aria-current', 'page');
      }
      pageBtn.addEventListener('click', () => onPageSelect(page));
      container.appendChild(pageBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Berikutnya →';
    nextBtn.disabled = currentPage >= totalPages;
    nextBtn.addEventListener('click', () => onPageSelect(currentPage + 1));
    container.appendChild(nextBtn);
  }

  function initCatalogFilterAndPagination() {
    const buttons = document.querySelectorAll('[data-filter-btn]');
    const cards = Array.from(document.querySelectorAll('#catalog-grid [data-category]'));
    const countEl = document.getElementById('filter-count');
    const paginationWrap = document.getElementById('catalog-pagination');
    const paginationStatus = document.getElementById('catalog-page-status');

    if (!buttons.length || !cards.length) return;

    const PER_PAGE = 3;
    let activeCategory = 'all';
    let currentPage = 1;

    function updateView(scrollTop = false) {
      const matched = cards.filter(
        (card) => activeCategory === 'all' || card.dataset.category === activeCategory
      );
      const totalPages = Math.max(1, Math.ceil(matched.length / PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;

      const startIndex = (currentPage - 1) * PER_PAGE;
      const endIndex = startIndex + PER_PAGE;

      cards.forEach((card) => {
        card.hidden = true;
      });

      matched.slice(startIndex, endIndex).forEach((card) => {
        card.hidden = false;
      });

      buttons.forEach((btn) => {
        const active = btn.dataset.filterBtn === activeCategory;
        btn.setAttribute('aria-pressed', String(active));
      });

      if (countEl) {
        const shownEnd = Math.min(endIndex, matched.length);
        const shownStart = matched.length ? startIndex + 1 : 0;
        countEl.textContent = `Menampilkan ${shownStart}–${shownEnd} dari ${matched.length} unit terkurasi`;
      }

      if (paginationStatus) {
        paginationStatus.textContent = `Halaman ${currentPage} dari ${totalPages}`;
      }

      renderPagination(paginationWrap, totalPages, currentPage, (nextPage) => {
        currentPage = nextPage;
        updateView(true);
      });

      if (scrollTop) {
        const gridEl = document.getElementById('catalog-grid');
        if (gridEl) {
          gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.filterBtn || 'all';
        currentPage = 1;
        updateView(false);
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('kategori');
    if (initialCategory && ['all', 'macbook', 'business', 'gaming'].includes(initialCategory)) {
      activeCategory = initialCategory;
    }

    updateView(false);
  }

  function initServicesPagination() {
    const cards = Array.from(document.querySelectorAll('#services-grid .service-card'));
    const paginationWrap = document.getElementById('services-pagination');
    const paginationStatus = document.getElementById('services-page-status');

    if (!cards.length || !paginationWrap) return;

    const PER_PAGE = 4;
    const totalPages = Math.max(1, Math.ceil(cards.length / PER_PAGE));
    let currentPage = 1;

    function updateServices(scrollTop = false) {
      const startIndex = (currentPage - 1) * PER_PAGE;
      const endIndex = startIndex + PER_PAGE;

      cards.forEach((card, index) => {
        card.hidden = index < startIndex || index >= endIndex;
      });

      if (paginationStatus) {
        const shownEnd = Math.min(endIndex, cards.length);
        paginationStatus.textContent = `Menampilkan layanan ${startIndex + 1}–${shownEnd} dari ${cards.length} (Halaman ${currentPage} dari ${totalPages})`;
      }

      renderPagination(paginationWrap, totalPages, currentPage, (nextPage) => {
        currentPage = nextPage;
        updateServices(true);
      });

      if (scrollTop) {
        const gridEl = document.getElementById('services-grid');
        if (gridEl) {
          gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    updateServices(false);
  }

  function bindGalleryThumbs() {
    const mainImg = document.getElementById('gallery-main-img');
    const captionEl = document.getElementById('gallery-caption');
    const thumbs = document.querySelectorAll('[data-gallery-src]');

    if (!mainImg || !thumbs.length) return;

    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const nextSrc = thumb.dataset.gallerySrc;
        const nextAlt = thumb.dataset.galleryAlt || '';
        const nextCaption = thumb.dataset.galleryCaption || '';

        if (nextSrc) {
          mainImg.src = nextSrc;
          mainImg.alt = nextAlt;
        }
        if (captionEl && nextCaption) {
          captionEl.textContent = nextCaption;
        }

        thumbs.forEach((item) => item.classList.remove('is-active'));
        thumb.classList.add('is-active');
      });
    });
  }

  function initProductDetailDynamic() {
    // FIX: Eleventy sekarang render dari frontmatter (gallery[].image).
    // PRODUCTS gak ada di file ini, jadi jangan dipanggil - langsung bind gallery aja.
    bindGalleryThumbs();
    if (typeof PRODUCTS === 'undefined') return;
    const titleEl = document.getElementById('pdp-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('unit') || PRODUCTS[0].slug;
    const index = Math.max(0, PRODUCTS.findIndex((item) => item.slug === slug));
    const unit = PRODUCTS[index] || PRODUCTS[0];
    const prevUnit = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
    const nextUnit = PRODUCTS[(index + 1) % PRODUCTS.length];

    const breadcrumbCurrent = document.getElementById('pdp-breadcrumb-current');
    const metaLabel = document.getElementById('pdp-meta-label');
    const priceNow = document.getElementById('pdp-price-now');
    const priceOld = document.getElementById('pdp-price-old');
    const savingEl = document.getElementById('pdp-saving');
    const conditionList = document.getElementById('pdp-condition-list');
    const buyWa = document.getElementById('pdp-buy-wa');
    const vcWa = document.getElementById('pdp-vc-wa');
    const specBody = document.getElementById('pdp-spec-tbody');
    const tagsEl = document.getElementById('pdp-tags');
    const mainImg = document.getElementById('gallery-main-img');
    const captionEl = document.getElementById('gallery-caption');
    const thumbsWrap = document.getElementById('gallery-thumbs');
    const priceInput = document.getElementById('calc-price');
    const dpInput = document.getElementById('calc-dp');
    const prevLink = document.getElementById('pdp-prev-link');
    const nextLink = document.getElementById('pdp-next-link');
    const prevTitle = document.getElementById('pdp-prev-title');
    const prevMeta = document.getElementById('pdp-prev-meta');
    const nextTitle = document.getElementById('pdp-next-title');
    const nextMeta = document.getElementById('pdp-next-meta');

    if (params.has('unit')) {
      document.title = `${unit.name} — Detail Unit | LAPTOP SECOND`;
      titleEl.textContent = unit.name;
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = unit.name;
      if (metaLabel) metaLabel.textContent = `Serial ${unit.serial} · ${unit.grade}`;
      if (priceNow) priceNow.textContent = formatRupiah(unit.price);
      if (priceOld) priceOld.textContent = formatRupiah(unit.oldPrice);
      if (savingEl) savingEl.textContent = `Hemat ${unit.saving}`;

      if (conditionList) {
        const rows = [
          ['Kondisi Bodi', unit.body],
          ['Kesehatan Baterai', unit.battery],
          ['Kesehatan SSD', unit.ssd],
          ['Perawatan Lab', unit.labCare],
          ['Garansi & Retur', unit.warranty],
          ['Kelengkapan (Inbox)', unit.inbox]
        ];
        conditionList.innerHTML = rows
          .map(
            ([label, value]) =>
              `<li class="condition-row"><span>${label}</span><strong>${value}</strong></li>`
          )
          .join('');
      }

      if (buyWa) {
        buyWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Saya mau beli ${unit.name}`)}`;
      }
      if (vcWa) {
        vcWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Saya mau video call cek unit ${unit.name}`)}`;
      }

      if (specBody) {
        specBody.innerHTML = unit.specs
          .map(([key, val]) => `<tr><th scope="row">${key}</th><td>${val}</td></tr>`)
          .join('');
      }

      if (tagsEl) {
        const linksHtml = unit.tags
          .map((tag) => `<a class="tag-link" href="${tag.href}">${tag.label}</a>`)
          .join('');
        tagsEl.innerHTML = `<span class="pdp-tags-label">Tags</span>${linksHtml}`;
      }

      if (mainImg && unit.gallery[0]) {
        mainImg.src = unit.gallery[0].src || unit.gallery[0].image;
        mainImg.alt = unit.gallery[0].alt;
      }
      if (captionEl && unit.gallery[0]) {
        captionEl.textContent = unit.gallery[0].caption;
      }

      if (thumbsWrap) {
        thumbsWrap.innerHTML = unit.gallery
          .map(
            (item, idx) =>
              `<button class="thumb-btn${idx === 0 ? ' is-active' : ''}" type="button" aria-label="Tampilkan foto ${idx + 1} ${unit.name}" data-gallery-src="${item.src || item.image}" data-gallery-alt="${item.alt}" data-gallery-caption="${item.caption}"><img src="${item.src || item.image}" alt="Thumbnail ${idx + 1} ${unit.name}" referrerpolicy="no-referrer" /></button>`
          )
          .join('');
      }

      if (priceInput) {
        priceInput.value = String(unit.price);
      }
      if (dpInput) {
        dpInput.value = String(Math.round(unit.price * 0.2));
      }
    }

    if (prevLink && prevTitle && prevMeta) {
      prevLink.href = `product-detil.html?unit=${prevUnit.slug}`;
      prevTitle.textContent = prevUnit.name;
      prevMeta.textContent = `${prevUnit.grade} · ${formatRupiah(prevUnit.price)}`;
    }

    if (nextLink && nextTitle && nextMeta) {
      nextLink.href = `product-detil.html?unit=${nextUnit.slug}`;
      nextTitle.textContent = nextUnit.name;
      nextMeta.textContent = `${nextUnit.grade} · ${formatRupiah(nextUnit.price)}`;
    }

    bindGalleryThumbs();
  }

  function initInstallmentCalculator() {
    const priceInput = document.getElementById('calc-price');
    const dpInput = document.getElementById('calc-dp');
    const tenorSelect = document.getElementById('calc-tenor');
    const outputEl = document.getElementById('installment-result');

    if (!priceInput || !dpInput || !tenorSelect || !outputEl) return;

    function calculate() {
      const price = Math.max(0, Number(priceInput.value) || 0);
      const rawDp = Math.max(0, Number(dpInput.value) || 0);
      const dp = Math.min(rawDp, price);
      const tenor = Math.max(1, Number(tenorSelect.value) || 12);
      const principal = Math.max(0, price - dp);
      const monthlyRate = 0.0125;
      const totalWithMargin = principal * (1 + monthlyRate * tenor);
      const monthlyPayment = totalWithMargin / tenor;

      outputEl.innerHTML =
        `<span class="micro-label">Estimasi Cicilan</span>` +
        `<div class="calc-monthly tnum">${formatRupiah(monthlyPayment)} / bulan</div>` +
        `<p class="muted no-margin">Pokok pembiayaan ${formatRupiah(principal)} selama ${tenor} bulan (margin ringan 1,25%/bln).</p>`;
    }

    priceInput.addEventListener('input', calculate);
    dpInput.addEventListener('input', calculate);
    tenorSelect.addEventListener('change', calculate);
    calculate();
  }

  function initContactForm() {
    const form = document.getElementById('wa-contact-form');
    const feedback = document.getElementById('form-feedback');

    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nama = (document.getElementById('contact-name')?.value || '').trim();
      const minat = (document.getElementById('contact-interest')?.value || '').trim();
      const budget = (document.getElementById('contact-budget')?.value || '').trim();
      const pesan = (document.getElementById('contact-message')?.value || '').trim();

      if (!nama || !minat) {
        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = 'Mohon lengkapi nama dan pilihan minat sebelum mengirim pesan.';
        }
        return;
      }

      const lines = [
        `Halo LAPTOP SECOND, saya ${nama}.`,
        `Minat: ${minat}`,
        budget ? `Budget: ${budget}` : null,
        pesan ? `Pesan: ${pesan}` : null
      ].filter(Boolean);

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

      if (feedback) {
        feedback.hidden = false;
        feedback.innerHTML = `Pesan siap dikirim. <a href="${waUrl}" class="feedback-link" target="_blank" rel="noopener noreferrer">Klik di sini jika WhatsApp tidak terbuka otomatis</a>.`;
      }

      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    });
  }

  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length || !('IntersectionObserver' in window)) return;

    root.classList.add('js-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHeaderAndMobileSlider();
    initCatalogFilterAndPagination();
    initServicesPagination();
    initProductDetailDynamic();
    initInstallmentCalculator();
    initContactForm();
    initReveal();
    initFooterYear();
  });
})();

