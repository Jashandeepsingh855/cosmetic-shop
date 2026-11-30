/**
 * Purevia Botanicals - Main Application Script
 * Smooth scrolling (Lenis), Scroll-driven animations (GSAP ScrollTrigger),
 * Cart state management, and responsive mobile interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initLenisAndGSAP();
  initCart();
  initMobileNav();
  initToast();
});

// --- 1. Lenis & GSAP ScrollTrigger Architecture ---
let lenisInstance = null;

function initLenisAndGSAP() {
  if (typeof Lenis !== 'undefined' && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Connect Lenis to ScrollTrigger seamlessly
    lenisInstance.on('scroll', ScrollTrigger.update);

    // Synchronize Lenis with GSAP ticker with lag smoothing disabled
    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Scroll reveal animations
    initScrollAnimations();
  }
}

function initScrollAnimations() {
  const revealCards = document.querySelectorAll('.reveal-card, [data-reveal]');
  if (revealCards.length > 0) {
    revealCards.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }

  const heroVisual = document.querySelector('.hero-parallax');
  if (heroVisual) {
    gsap.to(heroVisual, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: heroVisual,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}

// --- 2. Cart State Management ---
const CART_STORAGE_KEY = 'purevia_cart_v1';

const defaultCart = [
  {
    id: 'wild-rose-30ml',
    name: 'Wild Rose & Niacinamide Radiance Serum',
    size: '30ml Glass Pipette',
    price: 849,
    originalPrice: 1099,
    quantity: 1,
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrC26gfWO5LEWLdX0TTAQ7lMycUa9vtUxaXUnK2MsH9jphih97tWWqdgQ0s8wz5eRoYZYVAVpBNC9qbNkyYeTv_tDzbei8hYgNzamYtn-zDQ_LL-KIQ4-DEwS7Wir7huitzWfzXIt8Eyo6lDw5pOAZsyRcc2-GLMcWdym7hagLtjEJ7cc86CBZ_Rw_XImldJulUgNxb-eFFGPde7WabfQKbhZarhJ47yPDarO-THc3s',
  },
  {
    id: 'festive-sovereign-box',
    name: 'The Sovereign Festive Radiance Hamper',
    size: 'Limited Edition 4-Piece Box',
    price: 2499,
    originalPrice: 3299,
    quantity: 1,
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDa91uX1qI4Z1y5G37W11l6Qo3H5F7a-jA9q_C00qJ6P6oYJ7lQyN90oYdK_HkM-0wEwz_pQY6K1uA7wN3gC8e0aYd6M6t9KqA0xLqO5',
  }
];

function getCart() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(defaultCart));
      return defaultCart;
    }
    return JSON.parse(stored);
  } catch (e) {
    return defaultCart;
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadges(cart);
    renderCart();
  } catch (e) {
    console.error('Failed to save cart', e);
  }
}

function updateCartBadges(cart) {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count-badge').forEach((badge) => {
    badge.textContent = totalCount;
    badge.classList.toggle('hidden', totalCount === 0);
  });
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === item.id);
  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    cart.push({
      id: item.id || `item-${Date.now()}`,
      name: item.name || 'Botanical Formulation',
      size: item.size || 'Full Size',
      price: Number(item.price) || 849,
      originalPrice: Number(item.originalPrice) || Number(item.price) * 1.25,
      quantity: item.quantity || 1,
      image: item.image || 'https://lh3.googleusercontent.com/aida/ALJJyrC26gfWO5LEWLdX0TTAQ7lMycUa9vtUxaXUnK2MsH9jphih97tWWqdgQ0s8wz5eRoYZYVAVpBNC9qbNkyYeTv_tDzbei8hYgNzamYtn-zDQ_LL-KIQ4-DEwS7Wir7huitzWfzXIt8Eyo6lDw5pOAZsyRcc2-GLMcWdym7hagLtjEJ7cc86CBZ_Rw_XImldJulUgNxb-eFFGPde7WabfQKbhZarhJ47yPDarO-THc3s',
    });
  }
  saveCart(cart);
  showToast(`Added "${item.name}" to your Ritual Bag!`);
  openCartDrawer();
}

function updateQuantity(id, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter((i) => i.id !== id);
    }
    saveCart(cart);
  }
}

function removeItem(id) {
  let cart = getCart();
  cart = cart.filter((i) => i.id !== id);
  saveCart(cart);
  showToast('Item removed from Ritual Bag');
}

let activeDiscount = 0;

function applyPromoCode(code) {
  const cleanCode = code.trim().toUpperCase();
  if (cleanCode === 'BOTANICAL15' || cleanCode === 'FESTIVE25') {
    activeDiscount = cleanCode === 'FESTIVE25' ? 0.25 : 0.15;
    showToast(`Code "${cleanCode}" applied! ${activeDiscount * 100}% off.`);
    renderCart();
  } else {
    showToast('Invalid or expired coupon code', true);
  }
}

function renderCart() {
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDiscountEl = document.getElementById('cart-discount');
  const cartDiscountRow = document.getElementById('cart-discount-row');
  const cartTotalEl = document.getElementById('cart-total');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartFooter = document.getElementById('cart-footer');
  const freeGuaShaBar = document.getElementById('free-guasha-bar');
  const freeGuaShaText = document.getElementById('free-guasha-text');

  if (!cartItemsList) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartItemsList.innerHTML = '';
    if (cartEmptyState) cartEmptyState.classList.remove('hidden');
    if (cartFooter) cartFooter.classList.add('hidden');
    return;
  }

  if (cartEmptyState) cartEmptyState.classList.add('hidden');
  if (cartFooter) cartFooter.classList.remove('hidden');

  let subtotal = 0;
  cartItemsList.innerHTML = cart
    .map((item) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      return `
      <div class="flex items-center gap-4 py-3.5 border-b border-surface-container-high/60 last:border-b-0">
        <div class="w-16 h-16 rounded-xl bg-surface-container-low overflow-hidden shrink-0 border border-surface-container-high/40">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="font-headline-sm text-[15px] font-semibold text-primary truncate">${item.name}</h4>
          <p class="font-body-sm text-[12px] text-on-surface-variant">${item.size}</p>
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center border border-surface-container-high rounded-full bg-surface-container-lowest">
              <button onclick="updateQuantity('${item.id}', -1)" class="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors text-sm font-bold focus:outline-none">
                <span class="material-symbols-outlined text-[14px]">remove</span>
              </button>
              <span class="px-2 font-body-sm text-[13px] font-semibold text-on-surface">${item.quantity}</span>
              <button onclick="updateQuantity('${item.id}', 1)" class="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors text-sm font-bold focus:outline-none">
                <span class="material-symbols-outlined text-[14px]">add</span>
              </button>
            </div>
            <div class="text-right">
              <span class="font-body-md text-[14px] font-bold text-primary">₹${itemTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
        <button onclick="removeItem('${item.id}')" class="text-outline hover:text-error transition-colors p-1" title="Remove">
          <span class="material-symbols-outlined text-[18px]">delete</span>
        </button>
      </div>
    `;
    })
    .join('');

  const discountAmount = Math.round(subtotal * activeDiscount);
  const finalTotal = Math.max(0, subtotal - discountAmount);

  if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (cartDiscountEl) cartDiscountEl.textContent = `-₹${discountAmount.toLocaleString('en-IN')}`;
  if (cartDiscountRow) {
    cartDiscountRow.classList.toggle('hidden', activeDiscount === 0);
  }
  if (cartTotalEl) cartTotalEl.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;

  const threshold = 2499;
  if (freeGuaShaBar && freeGuaShaText) {
    if (subtotal >= threshold) {
      freeGuaShaBar.style.width = '100%';
      freeGuaShaText.innerHTML = '✨ <strong>Unlocked!</strong> Complimentary Rose Quartz Gua Sha included.';
    } else {
      const remaining = threshold - subtotal;
      const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
      freeGuaShaBar.style.width = `${pct}%`;
      freeGuaShaText.innerHTML = `Add <strong>₹${remaining.toLocaleString('en-IN')}</strong> more for a Free Rose Quartz Gua Sha.`;
    }
  }
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (drawer && backdrop) {
    renderCart();
    drawer.classList.remove('translate-x-full');
    drawer.classList.add('translate-x-0');
    backdrop.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    if (lenisInstance) lenisInstance.stop();
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (drawer && backdrop) {
    drawer.classList.remove('translate-x-0');
    drawer.classList.add('translate-x-full');
    backdrop.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (lenisInstance) lenisInstance.start();
  }
}

function initCart() {
  const cart = getCart();
  updateCartBadges(cart);

  document.querySelectorAll('.cart-open-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  const closeBtn = document.getElementById('cart-close-btn');
  const backdrop = document.getElementById('cart-backdrop');
  if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
  if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

  const promoInput = document.getElementById('cart-promo-input');
  const promoBtn = document.getElementById('cart-promo-btn');
  if (promoBtn && promoInput) {
    promoBtn.addEventListener('click', () => {
      if (promoInput.value) {
        applyPromoCode(promoInput.value);
        promoInput.value = '';
      }
    });
  }

  document.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-id') || 'prod-' + Math.random().toString(36).substring(7);
      const name = btn.getAttribute('data-name') || 'Botanical Alchemy Formulation';
      const price = btn.getAttribute('data-price') || 849;
      const size = btn.getAttribute('data-size') || '30ml Full Size';
      const image = btn.getAttribute('data-image') || '';

      addToCart({ id, name, price, size, image, quantity: 1 });
    });
  });
}

// --- 3. Mobile Navigation Drawer ---
function initMobileNav() {
  const openMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMenuBtn = document.getElementById('mobile-menu-close');
  const navDrawer = document.getElementById('mobile-nav-drawer');
  const navBackdrop = document.getElementById('mobile-nav-backdrop');

  function openNav() {
    if (navDrawer && navBackdrop) {
      navDrawer.classList.remove('translate-x-full');
      navDrawer.classList.add('translate-x-0');
      navBackdrop.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      if (lenisInstance) lenisInstance.stop();
    }
  }

  function closeNav() {
    if (navDrawer && navBackdrop) {
      navDrawer.classList.remove('translate-x-0');
      navDrawer.classList.add('translate-x-full');
      navBackdrop.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      if (lenisInstance) lenisInstance.start();
    }
  }

  if (openMenuBtn) openMenuBtn.addEventListener('click', openNav);
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeNav);
  if (navBackdrop) navBackdrop.addEventListener('click', closeNav);
}

// --- 4. Toast Notifications ---
function showToast(message, isError = false) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className =
      'fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full text-white text-[13px] font-medium shadow-2xl backdrop-blur-md transition-all duration-300 pointer-events-none opacity-0';
    document.body.appendChild(toast);
  }

  toast.style.backgroundColor = isError ? 'rgba(186, 26, 26, 0.95)' : 'rgba(27, 55, 32, 0.95)';
  toast.innerHTML = `
    <span class="material-symbols-outlined text-[18px] ${isError ? 'text-white' : 'text-tertiary-fixed'}">
      ${isError ? 'error_outline' : 'check_circle'}
    </span>
    <span>${message}</span>
  `;

  toast.style.opacity = '1';
  toast.style.transform = 'translate(-50%, -10px)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translate(-50%, 0)';
  }, 3000);
}

function initToast() {
  window.showToast = showToast;
  window.addToCart = addToCart;
  window.updateQuantity = updateQuantity;
  window.removeItem = removeItem;
  window.openCartDrawer = openCartDrawer;
  window.closeCartDrawer = closeCartDrawer;
}
