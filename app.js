const MENU = [
  { id:'veg-burger', name:'Veg Burger', category:'veg', price:70, veg:true },
  { id:'veg-jumbo', name:'Veg Jumbo Burger', category:'veg', price:110, veg:true },
  { id:'veg-tandoori', name:'Veg Tandoori Burger', category:'veg', price:80, veg:true },
  { id:'veg-peri-peri', name:'Veg Peri Peri Burger', category:'veg', price:80, veg:true },
  { id:'veg-cheese', name:'Veg Cheese Burger', category:'veg', price:90, veg:true },
  { id:'cheese-potato', name:'Cheese Potato Burger', category:'veg', price:90, veg:true },
  { id:'paneer', name:'Paneer Burger', category:'veg', price:90, veg:true },
  { id:'paneer-jumbo', name:'Paneer Jumbo', category:'veg', price:130, veg:true },
  { id:'chicken-tandoori', name:'Chicken Tandoori Burger', category:'chicken', price:130, veg:false },
  { id:'chicken-tandoori-jumbo', name:'Chicken Tandoori Jumbo', category:'chicken', price:150, veg:false },
  { id:'chicken-ham', name:'Chicken Ham Burger', category:'chicken', price:120, veg:false },
  { id:'chicken-strips', name:'Chicken Strips Burger', category:'chicken', price:150, veg:false },
  { id:'chicken-cheese', name:'Chicken Cheese Burger', category:'chicken', price:120, veg:false },
  { id:'chicken-medium', name:'Chicken Medium Burger', category:'chicken', price:100, veg:false },
  { id:'chicken-jumbo', name:'Chicken Jumbo Burger', category:'chicken', price:130, veg:false },
  { id:'papa-shaps', name:'Papa Shaps Burger', category:'chicken', price:150, veg:false },
  { id:'combo-chicken-medium', name:'Chicken Medium Combo', category:'combos', price:170, veg:false },
  { id:'combo-chicken-jumbo', name:'Chicken Jumbo Combo', category:'combos', price:200, veg:false },
  { id:'combo-veg', name:'Veg Combo', category:'combos', price:140, veg:true },
  { id:'combo-veg-jumbo', name:'Veg Jumbo Combo', category:'combos', price:170, veg:true },
  { id:'soft-drink', name:'Soft Drink', category:'drinks', price:20, veg:true },
  { id:'cold-drink', name:'Cold Drink', category:'drinks', price:20, veg:true },
  { id:'cold-coffee', name:'Cold Coffee', category:'drinks', price:60, veg:true },
  { id:'bournvita', name:'BournVita (Full Glass)', category:'drinks', price:60, veg:true },
  { id:'french-fries', name:'French Fries', category:'fries', price:60, veg:true },
  { id:'peri-peri-fries', name:'Peri Peri Fries', category:'fries', price:80, veg:true },
  { id:'cheese-fries', name:'Cheese Fries', category:'fries', price:100, veg:true },
  { id:'extra-mayo', name:'Extra Mayo', category:'fries', price:20, veg:true },
  { id:'extra-cheese', name:'Extra Cheese', category:'fries', price:20, veg:true }
];

const CART_KEY = 'camp-style-burger-cart-v1';
const itemById = id => MENU.find(item => item.id === id);
const state = { category:'all', cart:loadCart() };
const money = value => `₹${value.toLocaleString('en-IN')}`;
const categoryLabel = category => ({ veg:'Veg burger', chicken:'Chicken burger', combos:'Combo', drinks:'Drink', fries:'Fries & extras' }[category]);
const photoFor = item => {
  if (item.id === 'extra-mayo') return ['images/extra-mayo.webp', 'Mayonnaise in a small cup'];
  if (item.id === 'extra-cheese') return ['images/extra-cheese.webp', 'Cheese cubes'];
  if (item.id === 'bournvita') return ['images/bournvita.webp', 'Chocolate milk drink'];
  if (item.id === 'cold-coffee') return ['images/cold-coffee-new.webp', 'Cold coffee'];
  if (item.id === 'soft-drink') return ['images/soft-drink.webp', 'Unbranded cold drink'];
  if (item.id === 'cold-drink') return ['images/cold-drink-new.webp', 'Iced cold drink'];
  if (item.id === 'paneer' || item.id === 'paneer-jumbo') return ['images/shop-paneer-burger.webp', 'Camp Style Burger paneer burger'];
  if (item.category === 'veg') return ['images/shop-veg-burger.webp', 'Camp Style Burger veg burger'];
  if (item.category === 'chicken') return ['images/shop-chicken-burger.webp', 'Camp Style Burger chicken burger'];
  if (item.category === 'combos') return ['images/hero-combo.webp', 'Burger, fries and drink combo'];
  if (item.category === 'fries') return ['images/shop-fries.webp', 'Camp Style Burger fries'];
  return null;
};
let lastFocused = null;

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
    return Object.fromEntries(Object.entries(raw).filter(([id, qty]) => itemById(id) && Number.isInteger(qty) && qty > 0));
  } catch { return {}; }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch { /* The menu remains usable without storage. */ }
}

function cartCount() { return Object.values(state.cart).reduce((total, qty) => total + qty, 0); }
function cartTotal() { return Object.entries(state.cart).reduce((total, [id, qty]) => total + itemById(id).price * qty, 0); }
function cartLines() { return Object.entries(state.cart).map(([id, qty]) => ({ item:itemById(id), qty })); }
function hasCombo() { return cartLines().some(({ item }) => item.category === 'combos'); }

function focusItemControl(id) {
  requestAnimationFrame(() => document.querySelector(`[data-increase="${id}"]`)?.focus() || document.querySelector(`[data-add="${id}"]`)?.focus());
}

function renderMenu() {
  const grid = document.querySelector('[data-menu-grid]');
  const items = state.category === 'all' ? MENU : MENU.filter(item => item.category === state.category);
  const renderCard = item => {
    const qty = state.cart[item.id] || 0;
    const mark = item.veg ? '<span class="food-mark veg"><i></i>Veg</span>' : '<span class="food-mark nonveg"><i></i>Chicken</span>';
    const action = qty
      ? `<div class="qty-control" aria-label="Quantity for ${item.name}"><button type="button" data-decrease="${item.id}" aria-label="Decrease ${item.name}">−</button><span>${qty}</span><button type="button" data-increase="${item.id}" aria-label="Increase ${item.name}">+</button></div>`
      : `<button class="add-button" type="button" data-add="${item.id}">Add</button>`;
    const [photo, alt] = photoFor(item) || [];
    const visual = photo ? `<img class="food-card-image" src="${photo}" alt="${alt}" loading="lazy" decoding="async">` : '';
    return `<article class="food-card${photo ? ' has-photo' : ''}">${photo ? `<div class="food-card-visual">${visual}</div>` : ''}<div class="food-card-body"><div class="food-card-top"><div><h3>${item.name}</h3>${mark}</div><strong class="food-price">${money(item.price)}</strong></div><div class="food-card-actions">${action}<button class="buy-button" type="button" data-buy="${item.id}">Buy now</button></div></div></article>`;
  };
  if (state.category !== 'all') {
    grid.classList.add('is-filtered');
    grid.innerHTML = items.map(renderCard).join('');
    return;
  }
  grid.classList.remove('is-filtered');
  const groups = [['veg','Veg burgers'],['chicken','Chicken burgers'],['combos','Combos'],['drinks','Drinks'],['fries','Fries & extras']];
  grid.innerHTML = groups.map(([category, label]) => `<section class="menu-group"><div class="menu-group-heading"><h3>${label}</h3><span>${MENU.filter(item => item.category === category).length} items</span></div><div class="menu-group-grid">${MENU.filter(item => item.category === category).map(renderCard).join('')}</div></section>`).join('');
}

function renderCart() {
  const count = cartCount();
  const total = cartTotal();
  document.querySelectorAll('[data-cart-count]').forEach(node => { node.textContent = count; });
  document.querySelectorAll('[data-cart-total]').forEach(node => { node.textContent = money(total); });
  document.querySelectorAll('[data-mobile-count]').forEach(node => { node.textContent = `${count} ${count === 1 ? 'item' : 'items'}`; });
  document.querySelectorAll('[data-mobile-total]').forEach(node => { node.textContent = money(total); });
  document.querySelector('.header-cart')?.setAttribute('aria-label', `Open cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  const lines = document.querySelector('[data-cart-items]');
  lines.innerHTML = cartLines().map(({item, qty}) => `<div class="cart-line"><div><h3>${item.name}</h3><p>${money(item.price)} each</p><div class="line-controls"><div class="mini-qty"><button type="button" data-decrease="${item.id}" aria-label="Decrease ${item.name}">−</button><strong>${qty}</strong><button type="button" data-increase="${item.id}" aria-label="Increase ${item.name}">+</button></div></div></div><strong class="cart-line-total">${money(item.price * qty)}</strong></div>`).join('');
  document.querySelector('[data-cart-empty]').hidden = count > 0;
  document.querySelector('[data-cart-summary]').hidden = count === 0;
}

function render() { saveCart(); renderMenu(); renderCart(); updateComboRequirement(); }

function changeItem(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) delete state.cart[id]; else state.cart[id] = next;
  render();
  focusItemControl(id);
}

function showToast(message) {
  const toast = document.querySelector('[data-toast]');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function openCart() {
  lastFocused = document.activeElement;
  const drawer = document.querySelector('[data-cart-drawer]');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden','false');
  drawer.removeAttribute('inert');
  document.querySelector('.backdrop').classList.add('is-visible');
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => drawer.querySelector('[data-close-cart]')?.focus());
}

function closeCart(restore = true) {
  const drawer = document.querySelector('[data-cart-drawer]');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden','true');
  drawer.setAttribute('inert','');
  document.querySelector('.backdrop').classList.remove('is-visible');
  document.body.classList.remove('is-locked');
  if (restore && lastFocused?.focus) requestAnimationFrame(() => lastFocused.focus());
}

function openCheckout() {
  if (!cartCount()) { showToast('Add something from the menu first.'); return; }
  closeCart(false);
  updateAddressRequirement();
  updateComboRequirement();
  document.querySelector('[data-checkout-dialog]').showModal();
  requestAnimationFrame(() => document.querySelector('[name="name"]')?.focus());
}

function closeCheckout() {
  const dialog = document.querySelector('[data-checkout-dialog]');
  if (dialog.open) dialog.close();
}

function updateAddressRequirement() {
  const delivery = document.querySelector('input[name="fulfilment"][value="Delivery"]').checked;
  const address = document.querySelector('[name="address"]');
  address.required = delivery;
  address.placeholder = delivery ? 'Street, area, landmark' : 'Only needed for delivery';
  document.querySelector('[data-address-field]').classList.toggle('is-required', delivery);
}

function updateComboRequirement() {
  const field = document.querySelector('[data-combo-field]');
  if (!field) return;
  const required = hasCombo();
  field.hidden = !required;
  field.querySelector('input').required = required;
}

function normalizePhone(value) {
  const compact = value.trim().replace(/[\s()-]/g, '');
  if (/^[6-9][0-9]{9}$/.test(compact)) return `+91${compact}`;
  if (/^0[6-9][0-9]{9}$/.test(compact)) return `+91${compact.slice(1)}`;
  if (/^\+91[6-9][0-9]{9}$/.test(compact)) return compact;
  return '';
}

function validateCheckout(form) {
  const error = form.querySelector('[data-form-error]');
  const name = form.elements.name;
  const phone = form.elements.phone;
  const address = form.elements.address;
  const comboFlavour = form.elements.comboFlavour;
  name.value = name.value.trim();
  address.value = address.value.trim();
  comboFlavour.value = comboFlavour.value.trim();
  phone.value = phone.value.trim().replace(/[\s()-]/g, '');
  updateAddressRequirement();
  updateComboRequirement();
  error.textContent = '';
  if (!name.value || name.value.length < 2) { error.textContent = 'Enter your full name.'; name.focus(); return false; }
  if (!normalizePhone(phone.value)) { error.textContent = 'Enter a valid Indian mobile number starting 6–9.'; phone.focus(); return false; }
  if (address.required && address.value.length < 8) { error.textContent = 'Enter a fuller delivery address.'; address.focus(); return false; }
  if (comboFlavour.required && comboFlavour.value.length < 2) { error.textContent = 'Enter the combo flavour and what you want included.'; comboFlavour.focus(); return false; }
  if (!form.reportValidity()) return false;
  return true;
}

function buildWhatsAppMessage(form) {
  const data = new FormData(form);
  const lines = cartLines().map(({item, qty}) => `• ${item.name} x${qty} — ${money(item.price * qty)}`).join('\n');
  const fulfilment = data.get('fulfilment');
  const combo = hasCombo() ? `Combo flavour / what to include: ${data.get('comboFlavour')}\n` : '';
  return `Hello Camp Style Burger!\n\nNew ${fulfilment.toLowerCase()} order:\n${lines}\n\nTotal: ${money(cartTotal())}\n\nCustomer: ${data.get('name')}\nPhone: ${normalizePhone(data.get('phone'))}\n${fulfilment === 'Delivery' ? `Address: ${data.get('address')}\n` : ''}${combo}${data.get('notes') ? `Notes: ${data.get('notes').trim()}\n` : ''}\nPlease confirm my order.`;
}

function showOrderConfirmation() { document.querySelector('[data-order-confirm]').showModal(); }

document.addEventListener('click', event => {
  if (event.target.closest('.backdrop')) { closeCart(); return; }
  const target = event.target.closest('button, a');
  if (!target) return;
  if (target.matches('[data-add]')) { changeItem(target.dataset.add, 1); showToast(`${itemById(target.dataset.add).name} added to cart`); }
  if (target.matches('[data-increase]')) changeItem(target.dataset.increase, 1);
  if (target.matches('[data-decrease]')) changeItem(target.dataset.decrease, -1);
  if (target.matches('[data-buy]')) { changeItem(target.dataset.buy, 1); openCart(); }
  if (target.matches('[data-open-cart]')) openCart();
  if (target.matches('[data-close-cart]')) closeCart();
  if (target.matches('[data-browse-menu]')) { closeCart(); window.location.hash = 'menu'; document.querySelector('#menu')?.scrollIntoView(); }
  if (target.matches('[data-open-checkout]')) openCheckout();
  if (target.matches('[data-close-checkout]')) closeCheckout();
  if (target.matches('[data-clear-cart]')) {
    if (window.confirm('Clear your cart?')) { state.cart = {}; render(); showToast('Cart cleared'); }
  }
  if (target.matches('[data-confirm-clear]')) { state.cart = {}; render(); document.querySelector('[data-order-confirm]').close(); showToast('Cart cleared'); }
  if (target.matches('[data-confirm-keep]')) document.querySelector('[data-order-confirm]').close();
  if (target.matches('.category-tab')) {
    state.category = target.dataset.category;
    document.querySelectorAll('.category-tab').forEach(tab => { const active = tab === target; tab.classList.toggle('is-active',active); tab.setAttribute('aria-selected',String(active)); });
    renderMenu();
  }
});

document.querySelector('[data-checkout-form]').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!cartCount()) { form.querySelector('[data-form-error]').textContent = 'Your cart is empty. Add at least one item.'; return; }
  if (!validateCheckout(form)) return;
  const message = buildWhatsAppMessage(form);
  window.open(`https://wa.me/919373194093?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  closeCheckout();
  showOrderConfirmation();
});

document.querySelectorAll('input[name="fulfilment"]').forEach(input => input.addEventListener('change', updateAddressRequirement));
document.querySelector('[data-checkout-dialog]').addEventListener('cancel', event => { event.preventDefault(); closeCheckout(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeCart();
    const dialog = document.querySelector('[data-checkout-dialog]');
    if (dialog.open) closeCheckout();
  }
});

updateAddressRequirement();
render();
