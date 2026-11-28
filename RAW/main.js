(() => {
  const THEME_KEY = 'laptop-second-theme';
  const WA_NUMBER = '6281234567890';
  const root = document.documentElement;

  const SUN_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
  const MOON_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  const CLOSE_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>';

  const PRODUCTS = [
    {
      slug: 'macbook-pro-14-m2-pro',
      name: 'MacBook Pro 14" M2 Pro',
      category: 'macbook',
      categoryLabel: 'MacBook',
      grade: 'Grade A',
      serial: '#LS-2604-MBP14',
      price: 18900000,
      oldPrice: 32000000,
      saving: 'Rp 13.100.000',
      body: '98% (Mulus tanpa penyok)',
      battery: '91% / 212 Cycle Count',
      ssd: '99% / 512GB NVMe',
      labCare: 'Repaste & Bersih Keyboard Ultrasonik',
      warranty: '12 Bulan Tertulis + 30 Hari Retur',
      inbox: 'Unit, MagSafe 3 67W Asli, Box & Kartu QC',
      gallery: [
        {
          src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop',
          alt: 'MacBook Pro 14 inci M2 Pro tampak studio utama',
          caption: 'Foto unit asli #LS-2604-MBP14 — Tampak depan sasis Space Gray Grade A'
        },
        {
          src: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1200&auto=format&fit=crop',
          alt: 'Detail layar dan keyboard MacBook Pro 14 M2 Pro',
          caption: 'Detail panel Liquid Retina XDR 120Hz tanpa dead pixel atau bekas tekanan tombol'
        },
        {
          src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop',
          alt: 'Sudut bodi samping MacBook Pro 14 M2 Pro',
          caption: 'Inspeksi engsel, port MagSafe 3, HDMI, dan sisi sasis aluminium mulus 98%'
        }
      ],
      specs: [
        ['Prosesor', 'Apple M2 Pro (10-Core CPU, 16-Core GPU, 16-Core Neural Engine)'],
        ['Memori Terpadu', '16GB LPDDR5 Unified Memory (Lolos uji beban memori 100%)'],
        ['Penyimpanan', '512GB Apple NVMe SSD (SMART Health 99%, Read 5.2 GB/s)'],
        ['Layar', '14,2" Liquid Retina XDR 3024 × 1964, ProMotion 120Hz (Nihil dead pixel)'],
        ['Baterai', '70Wh Li-Po · Kesehatan 91% · 212 Cycle Count · Adaptor 67W asli'],
        ['Konektivitas', '3× Thunderbolt 4, HDMI, SDXC Card Slot, MagSafe 3, Jack Audio 3,5mm'],
        ['Sistem Operasi', 'macOS Sequoia bersih, iCloud & MDM 100% bebas kunci']
      ],
      tags: [
        { label: 'MacBook', href: 'product-list.html?kategori=macbook' },
        { label: 'Apple M2 Pro', href: 'product-list.html?kategori=macbook' },
        { label: 'Grade A', href: 'product-list.html' },
        { label: '16GB RAM', href: 'product-list.html' },
        { label: 'Garansi 12 Bulan', href: 'about.html' }
      ]
    },
    {
      slug: 'thinkpad-x1-carbon-gen-11',
      name: 'ThinkPad X1 Carbon Gen 11',
      category: 'business',
      categoryLabel: 'Business',
      grade: 'Grade A',
      serial: '#LS-2604-X1G11',
      price: 11450000,
      oldPrice: 24500000,
      saving: 'Rp 13.050.000',
      body: '97% (Serat karbon matte terawat)',
      battery: '92% / 148 Cycle Count',
      ssd: '99% / 512GB PCIe Gen4',
      labCare: 'Repaste PTM7950 & Kalibrasi Engsel',
      warranty: '12 Bulan Tertulis + 30 Hari Retur',
      inbox: 'Unit, Charger USB-C 65W Original & Kartu QC',
      gallery: [
        {
          src: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1200&auto=format&fit=crop',
          alt: 'ThinkPad X1 Carbon Gen 11 Grade A',
          caption: 'Foto unit asli #LS-2604-X1G11 — Sasis serat karbon ultra-ringan 1,12 kg'
        },
        {
          src: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1200&auto=format&fit=crop',
          alt: 'Detail keyboard ThinkPad X1 Carbon',
          caption: 'Keyboard legendaris ThinkPad bebas kilap dengan TrackPoint responsif'
        },
        {
          src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop',
          alt: 'Port Thunderbolt 4 ThinkPad X1 Carbon',
          caption: 'Seluruh port Thunderbolt 4, USB-A, dan HDMI lulus uji transfer daya dan data'
        }
      ],
      specs: [
        ['Prosesor', 'Intel Core i7-1355U (10-Core, 12-Thread, hingga 5.0 GHz)'],
        ['Memori', '16GB LPDDR5-6400 Dual Channel'],
        ['Penyimpanan', '512GB PCIe Gen4 NVMe SSD (SMART Health 99%)'],
        ['Layar', '14" WUXGA 1920 × 1200 IPS Anti-Glare 400 nits'],
        ['Baterai', '57Wh Li-Po · Kesehatan 92% · 148 Cycle Count'],
        ['Konektivitas', '2× Thunderbolt 4, 2× USB-A 3.2, HDMI 2.1, Audio Combo'],
        ['Sistem Operasi', 'Windows 11 Pro Original berlisensi OEM']
      ],
      tags: [
        { label: 'Business', href: 'product-list.html?kategori=business' },
        { label: 'ThinkPad X1', href: 'product-list.html?kategori=business' },
        { label: 'Grade A', href: 'product-list.html' },
        { label: 'Intel i7', href: 'product-list.html?kategori=business' },
        { label: 'Garansi 12 Bulan', href: 'about.html' }
      ]
    },
    {
      slug: 'dell-xps-13-plus',
      name: 'Dell XPS 13 Plus',
      category: 'business',
      categoryLabel: 'Business',
      grade: 'Grade A-',
      serial: '#LS-2604-XPS13',
      price: 10250000,
      oldPrice: 21000000,
      saving: 'Rp 10.750.000',
      body: '95% (Mikro-gores tipis di alas bawah)',
      battery: '89% / 194 Cycle Count',
      ssd: '98% / 1TB NVMe Gen4',
      labCare: 'Pembersihan Kipas Ganda & Repaste Termal',
      warranty: '12 Bulan Tertulis + 30 Hari Retur',
      inbox: 'Unit, Charger USB-C 60W, Dongle USB-C to A & Kartu QC',
      gallery: [
        {
          src: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=1200&auto=format&fit=crop',
          alt: 'Dell XPS 13 Plus layar OLED Grade A-',
          caption: 'Foto unit asli #LS-2604-XPS13 — Layar 3.5K OLED Touch dengan bezel InfinityEdge'
        },
        {
          src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop',
          alt: 'Detail sasis CNC aluminium Dell XPS 13 Plus',
          caption: 'Sasis aluminium CNC presisi dengan haptic glass palm rest'
        },
        {
          src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop',
          alt: 'Profil samping Dell XPS 13 Plus',
          caption: 'Profil tipis 15,2 mm dengan dua port Thunderbolt 4 penuh'
        }
      ],
      specs: [
        ['Prosesor', 'Intel Core i7-1260P (12-Core, 16-Thread, hingga 4.7 GHz)'],
        ['Memori', '16GB LPDDR5-5200'],
        ['Penyimpanan', '1TB PCIe Gen4 NVMe SSD (SMART Health 98%)'],
        ['Layar', '13,4" 3.5K OLED Touch (3456 × 2160) 100% DCI-P3'],
        ['Baterai', '55Wh · Kesehatan 89% · 194 Cycle Count'],
        ['Konektivitas', '2× Thunderbolt 4 (DisplayPort & Power Delivery)'],
        ['Sistem Operasi', 'Windows 11 Pro Original bersih']
      ],
      tags: [
        { label: 'Business', href: 'product-list.html?kategori=business' },
        { label: 'Dell XPS', href: 'product-list.html?kategori=business' },
        { label: '1TB OLED', href: 'product-list.html?kategori=business' },
        { label: 'Grade A-', href: 'product-list.html' },
        { label: 'Garansi 12 Bulan', href: 'about.html' }
      ]
    },
    {
      slug: 'hp-elitebook-840-g10',
      name: 'HP EliteBook 840 G10',
      category: 'business',
      categoryLabel: 'Business',
      grade: 'Grade A',
      serial: '#LS-2604-EB840',
      price: 8750000,
      oldPrice: 17900000,
      saving: 'Rp 9.150.000',
      body: '98% (Sasis aluminium perak mulus)',
      battery: '94% / 102 Cycle Count',
      ssd: '99% / 512GB NVMe',
      labCare: 'Sterilisasi Keyboard & Uji Keamanan BIOS',
      warranty: '12 Bulan Tertulis + 30 Hari Retur',
      inbox: 'Unit, Charger USB-C 65W Original & Kartu QC',
      gallery: [
        {
          src: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1200&auto=format&fit=crop',
          alt: 'HP EliteBook 840 G10 Grade A',
          caption: 'Foto unit asli #LS-2604-EB840 — Ultrabook korporasi dengan audio Bang & Olufsen'
        },
        {
          src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop',
          alt: 'Tampak keyboard HP EliteBook 840 G10',
          caption: 'Keyboard spill-resistant tenang dengan lampu latar dua tingkat'
        },
        {
          src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop',
          alt: 'Konektivitas lengkap HP EliteBook 840 G10',
          caption: 'Dilengkapi 2× Thunderbolt 4, HDMI 2.1, dan 2× USB-A'
        }
      ],
      specs: [
        ['Prosesor', 'Intel Core i5-1345U vPro (10-Core, hingga 4.7 GHz)'],
        ['Memori', '16GB DDR5-5200 (Dual Slot Upgradable hingga 64GB)'],
        ['Penyimpanan', '512GB PCIe Gen4 NVMe SSD (SMART Health 99%)'],
        ['Layar', '14" WUXGA 1920 × 1200 IPS Anti-Glare'],
        ['Baterai', '51Wh Long Life · Kesehatan 94% · 102 Cycle Count'],
        ['Konektivitas', '2× Thunderbolt 4, 2× USB-A, HDMI 2.1, Wi-Fi 6E'],
        ['Sistem Operasi', 'Windows 11 Pro Original bebas BIOS lock']
      ],
      tags: [
        { label: 'Business', href: 'product-list.html?kategori=business' },
        { label: 'EliteBook', href: 'product-list.html?kategori=business' },
        { label: 'Grade A', href: 'product-list.html' },
        { label: 'Upgradable RAM', href: 'services.html' },
        { label: 'Garansi 12 Bulan', href: 'about.html' }
      ]
    },
    {
      slug: 'lenovo-legion-5-rtx-4060',
      name: 'Lenovo Legion 5 RTX 4060',
      category: 'gaming',
      categoryLabel: 'Gaming',
      grade: 'Grade A',
      serial: '#LS-2604-LGN5',
      price: 13900000,
      oldPrice: 22500000,
      saving: 'Rp 8.600.000',
      body: '98% (Bebas benturan, engsel kokoh)',
      battery: '93% / 136 Cycle Count',
      ssd: '99% / 1TB PCIe Gen4',
      labCare: 'Repaste Liquid-Grade PTM7950 & Stress Test GPU',
      warranty: '12 Bulan Tertulis + 30 Hari Retur',
      inbox: 'Unit, Adaptor Slim Tip 230W Original & Kartu QC',
      gallery: [
        {
          src: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=1200&auto=format&fit=crop',
          alt: 'Lenovo Legion 5 RTX 4060 Grade A',
          caption: 'Foto unit asli #LS-2604-LGN5 — Performa RTX 4060 8GB dengan termal dingin'
        },
        {
          src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop',
          alt: 'Layar 165Hz Lenovo Legion 5',
          caption: 'Panel WQHD 165Hz 100% sRGB terkalibrasi untuk 3D rendering dan editing'
        },
        {
          src: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1200&auto=format&fit=crop',
          alt: 'Sistem pendingin belakang Lenovo Legion 5',
          caption: 'Kisi pembuangan panas bersih total pasca servis ultrasonik laboratorium'
        }
      ],
      specs: [
        ['Prosesor', 'AMD Ryzen 7 7735HS (8-Core, 16-Thread, hingga 4.75 GHz)'],
        ['Grafis', 'NVIDIA GeForce RTX 4060 8GB GDDR6 (TGP 140W MUX Switch)'],
        ['Memori', '16GB DDR5-4800 Dual Channel'],
        ['Penyimpanan', '1TB PCIe Gen4 NVMe SSD (SMART Health 99%)'],
        ['Layar', '15,6" WQHD 2560 × 1440 IPS 165Hz 100% sRGB'],
        ['Baterai', '80Wh · Kesehatan 93% · 136 Cycle Count'],
        ['Sistem Operasi', 'Windows 11 Home Original + Driver Studio terpasang']
      ],
      tags: [
        { label: 'Gaming', href: 'product-list.html?kategori=gaming' },
        { label: 'RTX 4060', href: 'product-list.html?kategori=gaming' },
        { label: 'Ryzen 7', href: 'product-list.html?kategori=gaming' },
        { label: 'Grade A', href: 'product-list.html' },
        { label: 'Garansi 12 Bulan', href: 'about.html' }
      ]
    },
    {
      slug: 'macbook-air-m1',
      name: 'MacBook Air M1',
      category: 'macbook',
      categoryLabel: 'MacBook',
      grade: 'Grade B+',
      serial: '#LS-2604-MBA1',
      price: 7450000,
      oldPrice: 14500000,
      saving: 'Rp 7.050.000',
      body: '92% (Tanda pemakaian wajar di sudut bawah)',
      battery: '88% / 264 Cycle Count',
      ssd: '98% / 256GB NVMe',
      labCare: 'Pembersihan Ultrasonik & Kalibrasi True Tone',
      warranty: '12 Bulan Tertulis + 30 Hari Retur',
      inbox: 'Unit, Adaptor USB-C 30W Original & Kartu QC',
      gallery: [
        {
          src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop',
          alt: 'MacBook Air M1 Grade B+',
          caption: 'Foto unit asli #LS-2604-MBA1 — Efisiensi baterai seharian tanpa suara kipas'
        },
        {
          src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop',
          alt: 'Layar Retina MacBook Air M1',
          caption: 'Layar Retina 2560 × 1600 bersih tanpa flek keyboard'
        },
        {
          src: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1200&auto=format&fit=crop',
          alt: 'Keyboard Magic Keyboard MacBook Air M1',
          caption: 'Magic Keyboard dan Touch ID responsif 100%'
        }
      ],
      specs: [
        ['Prosesor', 'Apple M1 (8-Core CPU, 7-Core GPU, 16-Core Neural Engine)'],
        ['Memori Terpadu', '8GB Unified Memory'],
        ['Penyimpanan', '256GB Apple NVMe SSD (SMART Health 98%)'],
        ['Layar', '13,3" Retina IPS 2560 × 1600 P3 Wide Color'],
        ['Baterai', '49,9Wh · Kesehatan 88% · 264 Cycle Count'],
        ['Konektivitas', '2× Thunderbolt / USB 4, Jack Audio 3,5mm, Wi-Fi 6'],
        ['Sistem Operasi', 'macOS Sequoia bersih, iCloud bebas kunci']
      ],
      tags: [
        { label: 'MacBook', href: 'product-list.html?kategori=macbook' },
        { label: 'Apple M1', href: 'product-list.html?kategori=macbook' },
        { label: 'Grade B+', href: 'product-list.html' },
        { label: 'Paket Mahasiswa', href: 'services.html' },
        { label: 'Garansi 12 Bulan', href: 'about.html' }
      ]
    }
  ];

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
    drawerLabel.textContent = 'Atelier Menu';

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
    drawerFooter.innerHTML =
      '<p class="drawer-address">Jl. Raya Darmo Permai Selatan No. 48, Surabaya · Pengiriman Berasuransi Nasional</p>' +
      `<a class="btn btn-primary btn-full" href="https://wa.me/${WA_NUMBER}?text=Halo%20LAPTOP%20SECOND%2C%20saya%20ingin%20konsultasi%20unit" target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>`;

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
        mainImg.src = unit.gallery[0].src;
        mainImg.alt = unit.gallery[0].alt;
      }
      if (captionEl && unit.gallery[0]) {
        captionEl.textContent = unit.gallery[0].caption;
      }

      if (thumbsWrap) {
        thumbsWrap.innerHTML = unit.gallery
          .map(
            (item, idx) =>
              `<button class="thumb-btn${idx === 0 ? ' is-active' : ''}" type="button" aria-label="Tampilkan foto ${idx + 1} ${unit.name}" data-gallery-src="${item.src}" data-gallery-alt="${item.alt}" data-gallery-caption="${item.caption}"><img src="${item.src}" alt="Thumbnail ${idx + 1} ${unit.name}" referrerpolicy="no-referrer" /></button>`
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
