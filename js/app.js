// =========================================================================
    // DATA MODEL
    // =========================================================================
    const PRODUCTS = [
      {
        id: 'halwa-royal',
        name: 'الحلوى البحرينية الملكية بالزعفران',
        category: 'halwa',
        categoryLabel: 'الحلوى البحرينية',
        badge: 'الأكثر مبيعاً',
        basePrice: 6.500,
        image: 'images/halwa-royal.jpg',
        description: 'وصفتنا الأصيلة منذ ١٩٨٥؛ قوام لامع متماسك يذوب بالفم، مُشبع بالزعفران النقين والهيل الأخضر والكاجو واللوز والفستق المحمص.',
        ingredients: ['زعفران نقين', 'هيل أخضر', 'سمن بلدي', 'مكسرات محمصة'],
        variants: [
          { label: '٥٠٠ جم', multiplier: 1 },
          { label: '١ كجم', multiplier: 1.85 },
          { label: 'صندوق ضيافة ١.٥ كجم', multiplier: 2.75 },
        ],
      },
      {
        id: 'kunafa-pistachio',
        name: 'كنافة القشطة بالفستق والورد',
        category: 'oriental',
        categoryLabel: 'البقلاوة والكنافة',
        badge: 'تُخبز عند الطلب',
        basePrice: 7.200,
        image: 'images/kunafa-pistachio.jpg',
        description: 'شعيرات كنافة ذهبية مقرمشة محشوة بقشطة طازجة غنية، مُزينة بوفرة من الفستق العنتابي المجروش وبتلات الورد الدمشقي وقطر الزعفران الدافئ.',
        ingredients: ['قشطة طازجة', 'فستق عنتابي', 'بتلات ورد', 'قطر خفيف'],
        variants: [
          { label: 'صينية وسط (٦ أشخاص)', multiplier: 1 },
          { label: 'صينية كبيرة (١٢ شخصاً)', multiplier: 1.85 },
        ],
      },
      {
        id: 'baklava-assorted',
        name: 'تشكيلة البقلاوة الذهبية الفاخرة',
        category: 'oriental',
        categoryLabel: 'البقلاوة والكنافة',
        badge: 'فاخر للضيافة',
        basePrice: 8.500,
        image: 'images/baklava-assorted.jpg',
        description: 'طبقات رقيقة جداً من العجين المورّق المدهون بالسمن الفاخر، تجمع بين مربعات البقلاوة وأعشاش الفستق والجوز المحمص.',
        ingredients: ['عجين مورق يدوي', 'فستق حلبي', 'جوز فاخر', 'عسل زهر'],
        variants: [
          { label: '٥٠٠ جم (٢٠ قطعة)', multiplier: 1 },
          { label: '١ كجم (٤٢ قطعة)', multiplier: 1.9 },
        ],
      },
      {
        id: 'luqaimat-dibs',
        name: 'لقيمات ذهبية بدبس التمر البحريني',
        category: 'traditional',
        categoryLabel: 'الشعبيات والتمر',
        badge: 'مذاق البيت',
        basePrice: 3.800,
        image: 'images/luqaimat-dibs.jpg',
        description: 'كرات لقيمات هشة من الداخل ومقرمشة من الخارج، متبّلة بخفة بالهيل والزعفران ومُغطاة بدبس التمر البحريني الأصلي والسمسم المحمص.',
        ingredients: ['دبس تمر خلاص', 'سمسم محمص', 'هيل', 'زعفران'],
        variants: [
          { label: 'علبة وسط (٢٠ حبة)', multiplier: 1 },
          { label: 'علبة عائلية (٤٥ حبة)', multiplier: 1.85 },
        ],
      },
      {
        id: 'khanfaroosh-royal',
        name: 'خنفروش بحريني بالهيل والزعفران',
        category: 'traditional',
        categoryLabel: 'الشعبيات والتمر',
        badge: 'تراث المحرق',
        basePrice: 4.500,
        image: 'images/khanfaroosh-royal.jpg',
        description: 'أقراص خنفروش إسفنجية ذهبية معطرة بماء الورد والزعفران ومزينة بالسمسم المحمص؛ رفيقة القهوة العربية والشاي بالكرك.',
        ingredients: ['طحين الأرز', 'ماء ورد بحريني', 'زعفران', 'هيل'],
        variants: [
          { label: 'علبة ١٢ قرصاً', multiplier: 1 },
          { label: 'علبة ٢٤ قرصاً', multiplier: 1.85 },
        ],
      },
      {
        id: 'stuffed-dates',
        name: 'تمر المجدول المحشي الفاخر',
        category: 'traditional',
        categoryLabel: 'الشعبيات والتمر',
        badge: 'إصدار خاص',
        basePrice: 6.900,
        image: 'images/stuffed-dates.jpg',
        description: 'حبات تمر مجدول منتقاة يدوياً ومحشوة بكريمة الفستق وقشر البرتقال المكرمل واللوز المحمص مع لمسة ذهبية أنيقة.',
        ingredients: ['تمر مجدول جامبو', 'كريمة فستق', 'لوز محمص', 'برتقال مكرمل'],
        variants: [
          { label: 'صندوق ١٦ حبة', multiplier: 1 },
          { label: 'صندوق ٣٢ حبة', multiplier: 1.88 },
        ],
      },
      {
        id: 'royal-gift-box',
        name: 'صندوق اللؤلؤة الملكي للضيافة',
        category: 'boxes',
        categoryLabel: 'صناديق الضيافة',
        badge: 'الأجمل للإهداء',
        basePrice: 18.500,
        image: 'images/royal-gift-box.jpg',
        description: 'صندوق زمردي فاخر مذهب الأطراف بشريط ساتان، يضم توليفة منتقاة من البقلاوة ومكعبات الحلوى بالزعفران والتمور المحشية الفاخرة.',
        ingredients: ['حلوى بالزعفران', 'بقلاوة فستق', 'تمر محشي', 'تغليف ملكي'],
        variants: [
          { label: 'الحجم الذهبي (٢٤ قطعة)', multiplier: 1 },
          { label: 'الحجم الإمبراطوري (٤٠ قطعة)', multiplier: 1.55 },
        ],
      },
    ];

    const BOX_SIZES = [
      { id: 'silver', name: 'الصندوق الفضي', pieces: 12, maxFlavors: 3, price: 9.500 },
      { id: 'gold', name: 'الصندوق الذهبي', pieces: 24, maxFlavors: 4, price: 17.000 },
      { id: 'royal', name: 'صندوق اللؤلؤة الملكي', pieces: 36, maxFlavors: 6, price: 24.500 },
    ];

    const BOX_FLAVORS = [
      { id: 'f-halwa', name: 'حلوى بحرينية بالزعفران', note: 'مكعبات فاخرة بالمكسرات' },
      { id: 'f-baklava', name: 'بقلاوة فستق عنتابي', note: 'مقرمشة ومذهبة' },
      { id: 'f-nests', name: 'عش البلبل بالفستق', note: 'محشوة فستق كامل' },
      { id: 'f-dates-p', name: 'تمر مجدول بكريمة الفستق', note: 'نكهة ناعمة وغنية' },
      { id: 'f-dates-o', name: 'تمر بقشر البرتقال واللوز', note: 'توازن مثالي للحلاوة' },
      { id: 'f-khanf', name: 'ميني خنفروش بالهيل', note: 'بعبق ماء الورد والسمسم' },
      { id: 'f-walnut', name: 'بقلاوة الجوز والقرفة', note: 'طبقات هشة بعسل الزهر' },
      { id: 'f-rose-halwa', name: 'حلوى ملكية بالورد والتين', note: 'إصدار موسمي خاص' },
    ];

    const REVIEWS = [
      {
        name: 'فاطمة المحمد',
        city: 'الرفاع الغربي',
        rating: 5,
        text: 'الحلوى البحرينية بالزعفران تذكرني بطعم أيام الطيبين في المحرق! التغليف الزمردي أبهر جميع ضيوفنا في خطوبة أختي.',
      },
      {
        name: 'خالد الدوسري',
        city: 'ضاحية السيف',
        rating: 5,
        text: 'طلبت صندوق اللؤلؤة المخصص مع بطاقة الإهداء، وصل في أقل من ساعة وطعم الكنافة والبقلاوة لا يُضاهى في البحرين.',
      },
      {
        name: 'مريم الخليفة',
        city: 'سار',
        rating: 5,
        text: 'التمر المحشي بالبرتقال وكريمة الفستق تحفة فنية بكل معنى الكلمة. أصبحتم خيارنا الأول في كل جمعة عائلية ومناسبة.',
      },
      {
        name: 'عبدالله حسن',
        city: 'المحرق',
        rating: 5,
        text: 'دقة في المواعيد وحرارة اللقيمات والخنفروش عند الوصول كأنها خرجت للتو من المطبخ. شغل احترافي يرفع الرأس.',
      },
      {
        name: 'نورة سلمان',
        city: 'مدينة عيسى',
        rating: 5,
        text: 'التوازن بين السكر والهيل والزعفران ممتاز جداً وليس حالياً بزيادة، أنصح الجميع بتجربة الحلوى الملكية.',
      },
    ];

    // =========================================================================
    // STATE
    // =========================================================================
    let state = {
      activeCategory: 'all',
      showFavOnly: false,
      favorites: [],
      cart: [],
      modalProduct: null,
      modalVariantIdx: 0,
      modalQty: 1,
      boxSizeId: 'gold',
      selectedFlavors: ['f-halwa', 'f-baklava'],
      reviewOffset: 0,
    };

    try {
      const savedFavs = localStorage.getItem('dar_luluah_favs');
      if (savedFavs) state.favorites = JSON.parse(savedFavs);
      const savedCart = localStorage.getItem('dar_luluah_cart');
      if (savedCart) state.cart = JSON.parse(savedCart);
    } catch (_) {}

    function persistState() {
      try {
        localStorage.setItem('dar_luluah_favs', JSON.stringify(state.favorites));
        localStorage.setItem('dar_luluah_cart', JSON.stringify(state.cart));
      } catch (_) {}
    }

    function formatBHD(val) {
      return Number(val || 0).toFixed(3) + ' د.ب';
    }

    function showToast(msg, icon = 'check-circle') {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      el.className = 'toast-item';
      el.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 text-goldLight shrink-0"></i><span>${msg}</span>`;
      container.appendChild(el);
      if (window.lucide) lucide.createIcons({ nodes: [el] });
      setTimeout(() => {
        el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        setTimeout(() => el.remove(), 320);
      }, 2800);
    }

    // =========================================================================
    // RENDER PRODUCTS
    // =========================================================================
    function renderProducts() {
      const grid = document.getElementById('products-grid');
      const empty = document.getElementById('empty-products');
      const banner = document.getElementById('fav-mode-banner');

      banner.classList.toggle('hidden', !state.showFavOnly);

      let list = PRODUCTS.filter(p => {
        if (state.showFavOnly && !state.favorites.includes(p.id)) return false;
        if (!state.showFavOnly && state.activeCategory !== 'all' && p.category !== state.activeCategory) return false;
        return true;
      });

      if (!list.length) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }
      empty.classList.add('hidden');

      grid.innerHTML = list.map((p, i) => {
        const isFav = state.favorites.includes(p.id);
        return `
          <article class="product-card group bg-white rounded-3xl overflow-hidden border border-goldMain/20 flex flex-col justify-between reveal visible" style="transition-delay:${Math.min(i * 60, 240)}ms" data-tilt>
            <div>
              <div class="relative aspect-[4/3] overflow-hidden bg-emeraldDeep cursor-pointer" data-open-modal="${p.id}">
                <img src="${p.image}" alt="${p.name}" class="card-img w-full h-full object-cover" loading="lazy" />
                <div class="absolute inset-0 bg-gradient-to-t from-emeraldDeep/55 via-transparent to-transparent opacity-70"></div>
                <span class="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-emeraldDeep/85 backdrop-blur-sm border border-goldMain/45 text-goldLight text-xs font-medium">${p.badge}</span>
                <button type="button" data-toggle-fav="${p.id}" aria-label="إضافة للمفضلة" class="absolute top-3.5 left-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition-transform active:scale-90">
                  <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'text-rose-600 fill-rose-600' : 'text-emeraldDeep'}"></i>
                </button>
                <div class="absolute bottom-3 right-3.5 left-3.5 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span class="text-xs bg-emeraldDeep/80 px-3 py-1 rounded-full backdrop-blur-sm flex items-center gap-1.5">
                    <i data-lucide="eye" class="w-3.5 h-3.5 text-goldLight"></i> معاينة واختيار الوزن
                  </span>
                </div>
              </div>

              <div class="p-5 sm:p-6">
                <p class="text-[11px] font-bold text-goldDark mb-1">${p.categoryLabel}</p>
                <h3 class="font-display text-2xl font-bold text-emeraldDeep mb-2 cursor-pointer hover:text-goldDark transition-colors" data-open-modal="${p.id}">${p.name}</h3>
                <p class="text-xs sm:text-sm text-inkDark/70 line-clamp-2 leading-relaxed">${p.description}</p>
              </div>
            </div>

            <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-ivoryWarm flex items-center justify-between gap-3">
              <div>
                <p class="text-[11px] text-inkDark/55">يبدأ من</p>
                <p class="font-display text-2xl font-bold text-emeraldDeep">${formatBHD(p.basePrice)}</p>
              </div>
              <button type="button" data-quick-add="${p.id}" class="btn-gold px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1.5">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>أضف للسلة</span>
              </button>
            </div>
          </article>
        `;
      }).join('');

      if (window.lucide) lucide.createIcons({ nodes: [grid] });
      attachCardTilt();
    }

    function attachCardTilt() {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    // =========================================================================
    // PRODUCT MODAL
    // =========================================================================
    function openProductModal(productId) {
      const p = PRODUCTS.find(x => x.id === productId);
      if (!p) return;
      state.modalProduct = p;
      state.modalVariantIdx = 0;
      state.modalQty = 1;

      document.getElementById('modal-img').src = p.image;
      document.getElementById('modal-img').alt = p.name;
      document.getElementById('modal-badge').textContent = p.badge;
      document.getElementById('modal-category').textContent = p.categoryLabel;
      document.getElementById('modal-title').textContent = p.name;
      document.getElementById('modal-desc').textContent = p.description;
      document.getElementById('modal-ingredients').innerHTML = p.ingredients
        .map(ing => `<span class="text-[11px] px-2.5 py-1 rounded-full bg-ivoryWarm text-emeraldDeep border border-goldMain/25">${ing}</span>`)
        .join('');

      renderModalPricing();
      document.getElementById('product-modal').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function renderModalPricing() {
      const p = state.modalProduct;
      if (!p) return;
      const variantsEl = document.getElementById('modal-variants');
      variantsEl.innerHTML = p.variants.map((v, idx) => `
        <button type="button" data-variant-idx="${idx}" class="px-3.5 py-2 rounded-xl text-xs font-medium border transition ${
          idx === state.modalVariantIdx
            ? 'bg-emeraldDeep text-goldLight border-emeraldDeep'
            : 'bg-white text-emeraldDeep border-emeraldDeep/20 hover:border-goldMain'
        }">${v.label}</button>
      `).join('');

      const unitPrice = p.basePrice * p.variants[state.modalVariantIdx].multiplier;
      document.getElementById('modal-price').textContent = formatBHD(unitPrice * state.modalQty);
      document.getElementById('modal-qty').textContent = state.modalQty;
    }

    function closeProductModal() {
      document.getElementById('product-modal').classList.remove('open');
      document.body.style.overflow = '';
    }

    // =========================================================================
    // CUSTOM GIFT BOX BUILDER
    // =========================================================================
    function renderBoxBuilder() {
      const currentBox = BOX_SIZES.find(b => b.id === state.boxSizeId) || BOX_SIZES[1];
      if (state.selectedFlavors.length > currentBox.maxFlavors) {
        state.selectedFlavors = state.selectedFlavors.slice(0, currentBox.maxFlavors);
      }

      document.getElementById('box-sizes-container').innerHTML = BOX_SIZES.map(b => {
        const active = b.id === currentBox.id;
        return `
          <button type="button" data-box-size="${b.id}" class="text-right p-4 rounded-2xl border transition-all ${
            active
              ? 'bg-goldMain/20 border-goldLight shadow-[0_0_24px_rgba(201,160,80,0.2)]'
              : 'bg-emeraldDeep/60 border-goldMain/25 hover:border-goldMain/60'
          }">
            <div class="flex items-center justify-between mb-1">
              <span class="font-bold text-sm text-ivoryBase">${b.name}</span>
              ${active ? '<i data-lucide="check-circle-2" class="w-4 h-4 text-goldLight"></i>' : ''}
            </div>
            <p class="text-[11px] text-ivoryBase/70 mb-2">${b.pieces} قطعة · حتى ${b.maxFlavors} أصناف</p>
            <p class="font-display text-xl font-bold text-goldLight">${formatBHD(b.price)}</p>
          </button>
        `;
      }).join('');

      document.getElementById('box-flavors-container').innerHTML = BOX_FLAVORS.map(f => {
        const selected = state.selectedFlavors.includes(f.id);
        return `
          <button type="button" data-box-flavor="${f.id}" class="text-right p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
            selected
              ? 'bg-goldMain/20 border-goldLight text-ivoryBase'
              : 'bg-emeraldDeep/55 border-goldMain/20 text-ivoryBase/80 hover:border-goldMain/50'
          }">
            <div>
              <p class="font-bold text-sm">${f.name}</p>
              <p class="text-[11px] text-ivoryBase/60">${f.note}</p>
            </div>
            <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
              selected ? 'bg-goldLight border-goldLight text-emeraldDeep' : 'border-goldMain/40'
            }">
              ${selected ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : '<i data-lucide="plus" class="w-3.5 h-3.5 text-goldLight/70"></i>'}
            </span>
          </button>
        `;
      }).join('');

      const count = state.selectedFlavors.length;
      const max = currentBox.maxFlavors;
      const pct = Math.round((count / max) * 100);

      document.getElementById('box-selection-badge').textContent = `${count} / ${max} أصناف`;
      document.getElementById('summary-box-title').textContent = currentBox.name;
      document.getElementById('summary-box-pieces').textContent = `يتسع لـ ${currentBox.pieces} قطعة فاخرة`;
      document.getElementById('summary-box-price').textContent = formatBHD(currentBox.price);
      document.getElementById('summary-progress-text').textContent = `${pct}٪`;
      document.getElementById('summary-progress-bar').style.width = `${pct}%`;

      const slotsHtml = Array.from({ length: max }).map((_, idx) => {
        const fid = state.selectedFlavors[idx];
        const fobj = BOX_FLAVORS.find(x => x.id === fid);
        return `
          <div class="flex items-center justify-between px-3.5 py-2 rounded-xl border ${
            fobj ? 'border-goldMain/40 bg-emeraldDeep/70 text-ivoryBase' : 'border-dashed border-goldMain/25 text-ivoryBase/40'
          } text-xs">
            <span>${fobj ? fobj.name : `خيار شاغر ${idx + 1}`}</span>
            ${fobj ? `<button type="button" data-remove-flavor="${fobj.id}" class="text-goldLight hover:text-rose-300"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>` : ''}
          </div>
        `;
      }).join('');
      document.getElementById('summary-slots').innerHTML = slotsHtml;

      document.getElementById('add-custom-box-btn').disabled = count === 0;
      if (window.lucide) lucide.createIcons({ nodes: [document.getElementById('box-builder')] });
    }

    // =========================================================================
    // CART LOGIC
    // =========================================================================
    function addToCart(item) {
      const existing = state.cart.find(c => c.key === item.key);
      if (existing) {
        existing.qty += item.qty;
      } else {
        state.cart.push(item);
      }
      persistState();
      renderCart();
      showToast(`تمت إضافة «${item.name}» إلى السلة`);
    }

    function renderCart() {
      const totalQty = state.cart.reduce((s, x) => s + x.qty, 0);
      document.getElementById('cart-count').textContent = totalQty;
      document.getElementById('fav-count').textContent = state.favorites.length;
      document.getElementById('fav-count').classList.toggle('hidden', state.favorites.length === 0);

      const container = document.getElementById('cart-items-container');
      if (!state.cart.length) {
        container.innerHTML = `
          <div class="text-center py-16">
            <div class="w-16 h-16 rounded-full bg-ivoryWarm text-goldDark flex items-center justify-center mx-auto mb-4">
              <i data-lucide="shopping-bag" class="w-7 h-7"></i>
            </div>
            <p class="font-display text-2xl text-emeraldDeep mb-1">سلتك فارغة حالياً</p>
            <p class="text-xs text-inkDark/60">أضف حلوياتك المفضلة لتبدأ رحلة الضيافة الفاخرة.</p>
          </div>
        `;
      } else {
        container.innerHTML = state.cart.map(item => `
          <div class="flex gap-3.5 p-3 rounded-2xl bg-white border border-goldMain/20 shadow-sm">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-bold text-sm text-emeraldDeep leading-snug">${item.name}</h4>
                <button type="button" data-remove-cart="${item.key}" aria-label="حذف" class="text-inkDark/40 hover:text-rose-600 transition shrink-0">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-[11px] text-inkDark/60 mt-0.5 line-clamp-2">${item.variantLabel}</p>
              <div class="flex items-center justify-between mt-2.5">
                <div class="flex items-center gap-2 rounded-full border border-emeraldDeep/15 bg-ivoryBase px-1.5 py-0.5">
                  <button type="button" data-cart-dec="${item.key}" class="w-6 h-6 rounded-full hover:bg-white font-bold text-sm">−</button>
                  <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
                  <button type="button" data-cart-inc="${item.key}" class="w-6 h-6 rounded-full hover:bg-white font-bold text-sm">+</button>
                </div>
                <span class="font-display text-lg font-bold text-emeraldDeep">${formatBHD(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `).join('');
      }

      const subtotal = state.cart.reduce((s, x) => s + x.price * x.qty, 0);
      const govFee = parseFloat(document.getElementById('governorate-select').value || '1.5');
      const freeThreshold = 25;
      const isFree = subtotal >= freeThreshold;
      const delivery = subtotal === 0 ? 0 : (isFree ? 0 : govFee);
      const total = subtotal + delivery;

      document.getElementById('cart-subtotal').textContent = formatBHD(subtotal);
      document.getElementById('cart-delivery').textContent = isFree ? 'مجاني' : formatBHD(delivery);
      document.getElementById('cart-total').textContent = formatBHD(total);
      document.getElementById('checkout-total-display').textContent = formatBHD(total);

      const hint = document.getElementById('free-delivery-hint');
      if (subtotal === 0) {
        hint.textContent = '';
      } else if (isFree) {
        hint.textContent = 'مبارك! حصلت على توصيل مبرد مجاني داخل البحرين.';
      } else {
        hint.textContent = `أضف بقيمة ${formatBHD(freeThreshold - subtotal)} للحصول على توصيل مجاني.`;
      }

      document.getElementById('proceed-checkout-btn').disabled = state.cart.length === 0;
      if (window.lucide) lucide.createIcons({ nodes: [container] });
    }

    function openCart() {
      document.getElementById('cart-drawer').classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeCart() {
      document.getElementById('cart-drawer').classList.remove('open');
      document.body.style.overflow = '';
    }

    // =========================================================================
    // REVIEWS CAROUSEL
    // =========================================================================
    function renderReviews() {
      const grid = document.getElementById('reviews-grid');
      const items = [];
      for (let i = 0; i < 3; i++) {
        items.push(REVIEWS[(state.reviewOffset + i) % REVIEWS.length]);
      }
      grid.innerHTML = items.map(r => `
        <article class="rounded-3xl bg-white border border-goldMain/20 p-6 sm:p-7 shadow-sm hover:shadow-luxury transition-shadow flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-1 text-goldMain mb-4">
              ${Array.from({ length: r.rating }).map(() => '<i data-lucide="star" class="w-4 h-4 fill-goldMain"></i>').join('')}
            </div>
            <p class="text-sm text-inkDark/80 leading-relaxed mb-6">«${r.text}»</p>
          </div>
          <div class="flex items-center gap-3 pt-4 border-t border-ivoryWarm">
            <div class="w-10 h-10 rounded-full bg-emeraldDeep text-goldLight font-display font-bold text-lg flex items-center justify-center">
              ${r.name.charAt(0)}
            </div>
            <div>
              <p class="font-bold text-sm text-emeraldDeep">${r.name}</p>
              <p class="text-xs text-inkDark/55">${r.city}، البحرين</p>
            </div>
          </div>
        </article>
      `).join('');
      if (window.lucide) lucide.createIcons({ nodes: [grid] });
    }

    // =========================================================================
    // GOLDEN PARTICLES CANVAS (HERO)
    // =========================================================================
    function initParticles() {
      const canvas = document.getElementById('gold-particles');
      if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = canvas.getContext('2d');
      let w, h, particles;

      function resize() {
        w = canvas.width = canvas.offsetWidth;
        h = canvas.height = canvas.offsetHeight;
      }
      function createParticles() {
        const count = Math.min(48, Math.floor((w * h) / 28000));
        particles = Array.from({ length: count }).map(() => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2.2 + 0.6,
          vy: -(Math.random() * 0.35 + 0.12),
          vx: (Math.random() - 0.5) * 0.25,
          alpha: Math.random() * 0.55 + 0.2,
          phase: Math.random() * Math.PI * 2,
        }));
      }
      resize();
      createParticles();
      window.addEventListener('resize', () => { resize(); createParticles(); });

      function animate() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
          p.y += p.vy;
          p.x += p.vx;
          p.phase += 0.02;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          const glow = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(232, 201, 131, ${glow.toFixed(3)})`;
          ctx.fill();
        });
        requestAnimationFrame(animate);
      }
      animate();
    }

    // =========================================================================
    // SCROLL REVEAL & COUNTERS
    // =========================================================================
    function initScrollEffects() {
      const progress = document.getElementById('scroll-progress');
      const navbar = document.getElementById('navbar');

      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0}%`;
        navbar.classList.toggle('nav-scrolled', scrollTop > 50);
      }, { passive: true });

      const revealObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

      // Animated counters
      let countersStarted = false;
      const statsObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !countersStarted) {
          countersStarted = true;
          document.querySelectorAll('.counter').forEach(el => {
            const target = parseInt(el.dataset.target, 10);
            const dur = 1500;
            const start = performance.now();
            function tick(now) {
              const p = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = Math.floor(eased * target).toLocaleString('en-US');
              if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
        }
      }, { threshold: 0.35 });
      const statsEl = document.getElementById('stats-section');
      if (statsEl) statsObs.observe(statsEl);
    }

    // =========================================================================
    // EVENT DELEGATION & INIT
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();

      renderProducts();
      renderBoxBuilder();
      renderCart();
      renderReviews();
      initParticles();
      initScrollEffects();

      // Hide preloader smoothly
      setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden-loader');
      }, 550);

      // Mobile menu
      const mobileMenu = document.getElementById('mobile-menu');
      document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(a => {
        a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });

      // Category tabs
      document.getElementById('category-tabs').addEventListener('click', e => {
        const btn = e.target.closest('[data-category]');
        if (!btn) return;
        state.showFavOnly = false;
        state.activeCategory = btn.dataset.category;
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        renderProducts();
      });

      // Favorites mode toggle
      document.getElementById('fav-filter-btn').addEventListener('click', () => {
        state.showFavOnly = !state.showFavOnly;
        renderProducts();
        document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
      });
      document.getElementById('clear-fav-mode').addEventListener('click', () => {
        state.showFavOnly = false;
        renderProducts();
      });

      // Products grid delegation
      document.getElementById('products-grid').addEventListener('click', e => {
        const favBtn = e.target.closest('[data-toggle-fav]');
        if (favBtn) {
          e.stopPropagation();
          const id = favBtn.dataset.toggleFav;
          if (state.favorites.includes(id)) {
            state.favorites = state.favorites.filter(x => x !== id);
            showToast('تمت الإزالة من المفضلة', 'heart');
          } else {
            state.favorites.push(id);
            showToast('تم الحفظ في المفضلة', 'heart');
          }
          persistState();
          renderProducts();
          renderCart();
          return;
        }
        const addBtn = e.target.closest('[data-quick-add]');
        if (addBtn) {
          const p = PRODUCTS.find(x => x.id === addBtn.dataset.quickAdd);
          if (p) {
            addToCart({
              key: `${p.id}-0`,
              id: p.id,
              name: p.name,
              variantLabel: p.variants[0].label,
              price: p.basePrice * p.variants[0].multiplier,
              image: p.image,
              qty: 1,
            });
          }
          return;
        }
        const openEl = e.target.closest('[data-open-modal]');
        if (openEl) {
          openProductModal(openEl.dataset.openModal);
        }
      });

      // Product modal controls
      document.getElementById('close-product-modal').addEventListener('click', closeProductModal);
      document.getElementById('product-modal').addEventListener('click', e => {
        if (e.target.id === 'product-modal') closeProductModal();
      });
      document.getElementById('modal-variants').addEventListener('click', e => {
        const btn = e.target.closest('[data-variant-idx]');
        if (!btn) return;
        state.modalVariantIdx = parseInt(btn.dataset.variantIdx, 10);
        renderModalPricing();
      });
      document.getElementById('modal-qty-minus').addEventListener('click', () => {
        if (state.modalQty > 1) { state.modalQty--; renderModalPricing(); }
      });
      document.getElementById('modal-qty-plus').addEventListener('click', () => {
        state.modalQty++;
        renderModalPricing();
      });
      document.getElementById('modal-add-to-cart').addEventListener('click', () => {
        const p = state.modalProduct;
        if (!p) return;
        const v = p.variants[state.modalVariantIdx];
        addToCart({
          key: `${p.id}-${state.modalVariantIdx}`,
          id: p.id,
          name: p.name,
          variantLabel: v.label,
          price: p.basePrice * v.multiplier,
          image: p.image,
          qty: state.modalQty,
        });
        closeProductModal();
        openCart();
      });

      // Box builder events
      document.getElementById('box-sizes-container').addEventListener('click', e => {
        const btn = e.target.closest('[data-box-size]');
        if (!btn) return;
        state.boxSizeId = btn.dataset.boxSize;
        renderBoxBuilder();
      });
      document.getElementById('box-flavors-container').addEventListener('click', e => {
        const btn = e.target.closest('[data-box-flavor]');
        if (!btn) return;
        const fid = btn.dataset.boxFlavor;
        const currentBox = BOX_SIZES.find(b => b.id === state.boxSizeId);
        if (state.selectedFlavors.includes(fid)) {
          state.selectedFlavors = state.selectedFlavors.filter(x => x !== fid);
        } else if (state.selectedFlavors.length < currentBox.maxFlavors) {
          state.selectedFlavors.push(fid);
        } else {
          showToast(`الحد الأقصى لهذا الصندوق هو ${currentBox.maxFlavors} أصناف`, 'info');
          return;
        }
        renderBoxBuilder();
      });
      document.getElementById('summary-slots').addEventListener('click', e => {
        const btn = e.target.closest('[data-remove-flavor]');
        if (!btn) return;
        state.selectedFlavors = state.selectedFlavors.filter(x => x !== btn.dataset.removeFlavor);
        renderBoxBuilder();
      });
      document.getElementById('gift-card-input').addEventListener('input', e => {
        const val = e.target.value.trim();
        document.getElementById('gift-card-preview-wrap').classList.toggle('hidden', !val);
        document.getElementById('gift-card-preview-text').textContent = val;
      });
      document.getElementById('add-custom-box-btn').addEventListener('click', () => {
        const currentBox = BOX_SIZES.find(b => b.id === state.boxSizeId);
        const flavorNames = state.selectedFlavors.map(id => BOX_FLAVORS.find(f => f.id === id)?.name).filter(Boolean).join('، ');
        const msg = document.getElementById('gift-card-input').value.trim();
        addToCart({
          key: `custom-${currentBox.id}-${state.selectedFlavors.join('-')}-${msg}`,
          id: 'custom-box',
          name: `${currentBox.name} (مخصص)`,
          variantLabel: msg ? `${flavorNames} | بطاقة: "${msg}"` : flavorNames,
          price: currentBox.price,
          image: 'images/royal-gift-box.jpg',
          qty: 1,
        });
        openCart();
      });

      // Cart drawer events
      document.getElementById('open-cart-btn').addEventListener('click', openCart);
      document.getElementById('close-cart-btn').addEventListener('click', closeCart);
      document.getElementById('cart-drawer').addEventListener('click', e => {
        if (e.target.id === 'cart-drawer') closeCart();
      });
      document.getElementById('governorate-select').addEventListener('change', renderCart);
      document.getElementById('cart-items-container').addEventListener('click', e => {
        const inc = e.target.closest('[data-cart-inc]');
        if (inc) {
          const item = state.cart.find(c => c.key === inc.dataset.cartInc);
          if (item) { item.qty++; persistState(); renderCart(); }
          return;
        }
        const dec = e.target.closest('[data-cart-dec]');
        if (dec) {
          const item = state.cart.find(c => c.key === dec.dataset.cartDec);
          if (item) {
            item.qty--;
            if (item.qty <= 0) state.cart = state.cart.filter(c => c.key !== item.key);
            persistState();
            renderCart();
          }
          return;
        }
        const rem = e.target.closest('[data-remove-cart]');
        if (rem) {
          state.cart = state.cart.filter(c => c.key !== rem.dataset.removeCart);
          persistState();
          renderCart();
          showToast('تم حذف الصنف من السلة', 'trash-2');
        }
      });

      // Checkout modal events
      document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
        closeCart();
        document.getElementById('checkout-form-view').classList.remove('hidden');
        document.getElementById('checkout-success-view').classList.add('hidden');
        document.getElementById('checkout-modal').classList.add('open');
        document.body.style.overflow = 'hidden';
      });
      document.getElementById('close-checkout-modal').addEventListener('click', () => {
        document.getElementById('checkout-modal').classList.remove('open');
        document.body.style.overflow = '';
      });
      document.getElementById('checkout-form').addEventListener('submit', e => {
        e.preventDefault();
        const ref = 'DL-' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('order-ref').textContent = ref;
        document.getElementById('checkout-form-view').classList.add('hidden');
        document.getElementById('checkout-success-view').classList.remove('hidden');
        state.cart = [];
        persistState();
        renderCart();
        showToast('تم تأكيد طلبك التجريبي بنجاح!');
      });
      document.getElementById('done-order-btn').addEventListener('click', () => {
        document.getElementById('checkout-modal').classList.remove('open');
        document.body.style.overflow = '';
      });

      // Reviews pagination
      document.getElementById('next-review-btn').addEventListener('click', () => {
        state.reviewOffset = (state.reviewOffset + 1) % REVIEWS.length;
        renderReviews();
      });
      document.getElementById('prev-review-btn').addEventListener('click', () => {
        state.reviewOffset = (state.reviewOffset - 1 + REVIEWS.length) % REVIEWS.length;
        renderReviews();
      });

      // Newsletter
      document.getElementById('newsletter-form').addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('newsletter-email');
        if (input.value.trim()) {
          showToast('تم اشتراكك بنجاح في نشرة دار اللؤلؤة!');
          input.value = '';
        }
      });

      // Close modals on Escape key
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          closeProductModal();
          closeCart();
          document.getElementById('checkout-modal').classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    });
