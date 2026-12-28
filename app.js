const MENU = [
  { id:'veg-burger', name:'Veg Burger', category:'veg', price:70, veg:true, description:'The classic crispy stack.' },
  { id:'veg-jumbo', name:'Veg Jumbo Burger', category:'veg', price:110, veg:true, description:'More crunch, more cheese.' },
  { id:'veg-tandoori', name:'Veg Tandoori Burger', category:'veg', price:80, veg:true, description:'Smoky tandoori kick.' },
  { id:'veg-peri-peri', name:'Veg Peri Peri Burger', category:'veg', price:80, veg:true, description:'A little heat, a lot of flavour.' },
  { id:'veg-cheese', name:'Veg Cheese Burger', category:'veg', price:90, veg:true, description:'Golden cheese, crispy centre.' },
  { id:'cheese-potato', name:'Cheese Potato Burger', category:'veg', price:90, veg:true, description:'Creamy, cheesy comfort.' },
  { id:'paneer', name:'Paneer Burger', category:'veg', price:90, veg:true, description:'Tandoori paneer with crunch.' },
  { id:'paneer-jumbo', name:'Paneer Jumbo', category:'veg', price:130, veg:true, description:'The paneer stack, supersized.' },
  { id:'chicken-tandoori', name:'Tandoori Burger', category:'chicken', price:130, veg:false, description:'Grilled chicken, tandoori spice.' },
  { id:'chicken-tandoori-jumbo', name:'Tandoori Jumbo', category:'chicken', price:150, veg:false, description:'Big chicken, bigger appetite.' },
  { id:'chicken-ham', name:'Ham Burger', category:'chicken', price:120, veg:false, description:'Juicy chicken with a smoky edge.' },
  { id:'chicken-strips', name:'Strips Burger', category:'chicken', price:150, veg:false, description:'Crispy strips stacked high.' },
  { id:'chicken-cheese', name:'Cheese Burger', category:'chicken', price:120, veg:false, description:'Chicken, cheese, no nonsense.' },
  { id:'chicken-medium', name:'Medium Burger', category:'chicken', price:100, veg:false, description:'The just-right chicken stack.' },
  { id:'chicken-jumbo', name:'Jumbo Burger', category:'chicken', price:130, veg:false, description:'For the serious burger mood.' },
  { id:'papa-shaps', name:'Papa Shaps Burger', category:'chicken', price:150, veg:false, description:'The house favourite.' },
  { id:'combo-chicken-medium', name:'Chicken Medium Combo', category:'combos', price:170, veg:false, description:'Burger, fries and a drink.' },
  { id:'combo-chicken-jumbo', name:'Chicken Jumbo Combo', category:'combos', price:200, veg:false, description:'The full-size meal deal.' },
  { id:'combo-veg', name:'Veg Combo', category:'combos', price:140, veg:true, description:'Veg burger with sides.' },
  { id:'combo-veg-jumbo', name:'Veg Jumbo Combo', category:'combos', price:170, veg:true, description:'Jumbo veg stack with sides.' },
  { id:'soft-drink', name:'Soft Drink', category:'drinks', price:20, veg:true, description:'Cold and fizzy.' },
  { id:'cold-drink', name:'Cold Drink', category:'drinks', price:20, veg:true, description:'A chilled classic.' },
  { id:'bournvita', name:'BournVita', category:'drinks', price:60, veg:true, description:'Full glass, full comfort.' },
  { id:'french-fries', name:'French Fries', category:'fries', price:60, veg:true, description:'Crispy, salted and ready.' },
  { id:'peri-peri-fries', name:'Peri Peri Fries', category:'fries', price:80, veg:true, description:'Fries with a spicy finish.' },
  { id:'cheese-fries', name:'Cheese Fries', category:'fries', price:100, veg:true, description:'Loaded with golden cheese.' },
  { id:'extra-mayo', name:'Extra Mayo', category:'fries', price:20, veg:true, description:'For dipping and dunking.' },
  { id:'extra-cheese', name:'Extra Cheese', category:'fries', price:20, veg:true, description:'Because there is no such thing as too much cheese.' }
];

const CART_KEY = 'camp-style-burger-cart-v1';
const itemById = id => MENU.find(item => item.id === id);
const state = { category:'all', cart:loadCart() };
const money = value => `₹${value.toLocaleString('en-IN')}`;
const photoFor = item => {
  if (item.id === 'bournvita') return ['images/bournvita.jpg', 'Chocolate drink'];
  if (item.category === 'veg') return ['images/veg-burger.jpg', 'Veg burger'];
  if (item.category === 'chicken') return ['images/chicken-burger.jpg', 'Chicken burger'];
  if (item.category === 'combos') return ['images/hero-burger-meal.jpg', 'Burger combo'];
  if (item.category === 'drinks') return ['images/soft-drink.jpg', 'Cold drink'];
  return ['images/fries.jpg', 'Fries'];
};

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
    return Object.fromEntries(Object.entries(raw).filter(([id, qty]) => itemById(id) && Number.isInteger(qty) && qty > 0));
  } catch { return {}; }
}

function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); }
function cartCount() { return Object.values(state.cart).reduce((total, qty) => total + qty, 0); }
function cartTotal() { return Object.entries(state.cart).reduce((total, [id, qty]) => total + itemById(id).price * qty, 0); }
function cartLines() { return Object.entries(state.cart).map(([id, qty]) => ({ item:itemById(id), qty })); }

function renderMenu() {
  const grid = document.querySelector('[data-menu-grid]');
  const items = state.category === 'all' ? MENU : MENU.filter(item => item.category === state.category);
  const renderCard = item => {
    const qty = state.cart[item.id] || 0;
    const mark = item.veg ? '<span class="food-mark veg"><i></i>Veg</span>' : '<span class="food-mark nonveg"><i></i>Chicken</span>';
    const [photo, alt] = photoFor(item);
    const action = qty ? `<div class="qty-control" aria-label="Quantity for ${item.name}"><button type="button" data-decrease="${item.id}" aria-label="Decrease ${item.name}">−</button><span>${qty}</span><button type="button" data-increase="${item.id}" aria-label="Increase ${item.name}">+</button></div>` : `<button class="add-button" type="button" data-add="${item.id}">Add</button>`;
    return `<article class="food-card"><img class="food-card-image" src="${photo}" alt="${alt}" loading="lazy" /><div class="food-card-body"><div class="food-card-top"><div><h3>${item.name}</h3>${mark}</div><strong class="food-price">${money(item.price)}</strong></div><p>${item.description}</p><div class="food-card-actions">${action}<button class="buy-button" type="button" data-buy="${item.id}">Buy now</button></div></div></article>`;
  };
  if (state.category !== 'all') {
    grid.classList.add('is-filtered');
    grid.innerHTML = items.map(renderCard).join('');
    return;
  }
  grid.classList.remove('is-filtered');
  const groups = [['veg','Veg burgers'],['chicken','Chicken burgers'],['combos','Combos'],['drinks','Drinks'],['fries','Fries and extras']];
  grid.innerHTML = groups.map(([category, label]) => `<section class="menu-group"><div class="menu-group-heading"><h3>${label}</h3><span>${MENU.filter(item => item.category === category).length} items</span></div><div class="menu-group-grid">${MENU.filter(item => item.category === category).map(renderCard).join('')}</div></section>`).join('');
}

function renderCart() {
  const count = cartCount();
  const total = cartTotal();
  document.querySelectorAll('[data-cart-count]').forEach(node => { node.textContent = count; });
  document.querySelectorAll('[data-cart-total]').forEach(node => { node.textContent = money(total); });
  document.querySelectorAll('[data-mobile-count]').forEach(node => { node.textContent = `${count} ${count === 1 ? 'item' : 'items'}`; });
  document.querySelectorAll('[data-mobile-total]').forEach(node => { node.textContent = money(total); });
  const headerCart = document.querySelector('.header-cart');
  headerCart?.setAttribute('aria-label', `Open cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  const lines = document.querySelector('[data-cart-items]');
  lines.innerHTML = cartLines().map(({item, qty}) => `<div class="cart-line"><div><h3>${item.name}</h3><p>${money(item.price)} each</p><div class="line-controls"><div class="mini-qty"><button type="button" data-decrease="${item.id}" aria-label="Decrease ${item.name}">−</button><strong>${qty}</strong><button type="button" data-increase="${item.id}" aria-label="Increase ${item.name}">+</button></div></div></div><strong class="cart-line-total">${money(item.price * qty)}</strong></div>`).join('');
  document.querySelector('[data-cart-empty]').hidden = count > 0;
  document.querySelector('[data-cart-summary]').hidden = count === 0;
}

function render() { saveCart(); renderMenu(); renderCart(); }
function changeItem(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) delete state.cart[id]; else state.cart[id] = next;
  render();
}
function showToast(message) { const toast = document.querySelector('[data-toast]'); toast.textContent = message; toast.classList.add('is-visible'); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2200); }

function openCart() { document.querySelector('[data-cart-drawer]').classList.add('is-open'); document.querySelector('[data-cart-drawer]').setAttribute('aria-hidden','false'); document.querySelector('.backdrop').classList.add('is-visible'); document.body.classList.add('is-locked'); }
function closeCart() { document.querySelector('[data-cart-drawer]').classList.remove('is-open'); document.querySelector('[data-cart-drawer]').setAttribute('aria-hidden','true'); document.querySelector('.backdrop').classList.remove('is-visible'); document.body.classList.remove('is-locked'); }

function openCheckout() {
  if (!cartCount()) { showToast('Add something tasty before checkout.'); return; }
  closeCart(); document.querySelector('[data-checkout-dialog]').showModal();
}

function updateAddressRequirement() {
  const delivery = document.querySelector('input[name="fulfilment"][value="Delivery"]').checked;
  const address = document.querySelector('[name="address"]');
  address.required = delivery; address.placeholder = delivery ? 'Street, area, landmark' : 'Only needed for delivery';
  document.querySelector('[data-address-field]').classList.toggle('is-required', delivery);
}

function buildWhatsAppMessage(form) {
  const data = new FormData(form);
  const lines = cartLines().map(({item, qty}) => `• ${item.name} x${qty} — ${money(item.price * qty)}`).join('\n');
  const fulfilment = data.get('fulfilment');
  return `Hello Camp Style Burger!\n\nNew ${fulfilment.toLowerCase()} order:\n${lines}\n\nTotal: ${money(cartTotal())}\n\nCustomer: ${data.get('name')}\nPhone: ${data.get('phone')}\n${fulfilment === 'Delivery' ? `Address: ${data.get('address')}\n` : ''}${data.get('notes') ? `Notes: ${data.get('notes')}\n` : ''}\nPlease confirm my order.`;
}

document.addEventListener('click', event => {
  const target = event.target.closest('button, a');
  if (!target) return;
  if (target.matches('[data-add]')) { changeItem(target.dataset.add, 1); showToast(`${itemById(target.dataset.add).name} added to cart`); }
  if (target.matches('[data-increase]')) changeItem(target.dataset.increase, 1);
  if (target.matches('[data-decrease]')) changeItem(target.dataset.decrease, -1);
  if (target.matches('[data-buy]')) { changeItem(target.dataset.buy, 1); openCart(); }
  if (target.matches('[data-open-cart]')) openCart();
  if (target.matches('[data-close-cart]')) closeCart();
  if (target.matches('[data-open-checkout]')) openCheckout();
  if (target.matches('[data-clear-cart]')) { state.cart = {}; render(); showToast('Cart cleared'); }
  if (target.matches('.category-tab')) { state.category = target.dataset.category; document.querySelectorAll('.category-tab').forEach(tab => { const active = tab === target; tab.classList.toggle('is-active',active); tab.setAttribute('aria-selected',String(active)); }); renderMenu(); }
});

document.querySelector('[data-checkout-form]').addEventListener('submit', event => {
  if (event.submitter?.value === 'cancel') return;
  event.preventDefault();
  const form = event.currentTarget; const error = form.querySelector('[data-form-error]');
  error.textContent = '';
  if (!cartCount()) { error.textContent = 'Your cart is empty. Add at least one item.'; return; }
  if (!form.reportValidity()) return;
  const phone = form.elements.phone.value.replace(/\D/g,'');
  if (phone.length < 10) { error.textContent = 'Enter a valid 10-digit phone number.'; form.elements.phone.focus(); return; }
  const message = buildWhatsAppMessage(form);
  window.open(`https://wa.me/919373194093?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

document.querySelectorAll('input[name="fulfilment"]').forEach(input => input.addEventListener('change', updateAddressRequirement));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeCart(); const dialog = document.querySelector('[data-checkout-dialog]'); if (dialog.open) dialog.close(); } });
updateAddressRequirement();
render();
