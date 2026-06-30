import './style.css'

const PHONE_WA = '79032012730'
const CART_KEY = 'aleshin-cart'

const menuBtn = document.getElementById('menu-btn')
const mobileMenu = document.getElementById('mobile-menu')
const menuIconOpen = document.getElementById('menu-icon-open')
const menuIconClose = document.getElementById('menu-icon-close')

function closeMobileMenu() {
  mobileMenu?.classList.add('hidden')
  menuIconOpen?.classList.remove('hidden')
  menuIconClose?.classList.add('hidden')
  menuBtn?.setAttribute('aria-expanded', 'false')
}

menuBtn?.addEventListener('click', () => {
  const isOpen = mobileMenu?.classList.contains('hidden')
  if (isOpen) {
    mobileMenu?.classList.remove('hidden')
    menuIconOpen?.classList.add('hidden')
    menuIconClose?.classList.remove('hidden')
    menuBtn.setAttribute('aria-expanded', 'true')
  } else {
    closeMobileMenu()
  }
})

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu)
})

document.getElementById('cart-toggle-mobile')?.addEventListener('click', () => {
  closeMobileMenu()
  openCart()
})

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href')
    if (!href || href === '#') return
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    }
  })
})

const header = document.getElementById('header')
window.addEventListener('scroll', () => {
  if (!header) return
  if (window.scrollY > 20) {
    header.classList.add('border-b', 'border-[var(--color-border)]', 'bg-[var(--color-surface)]/90', 'backdrop-blur-md')
  } else {
    header.classList.remove('border-b', 'border-[var(--color-border)]', 'bg-[var(--color-surface)]/90', 'backdrop-blur-md')
  }
})

// --- Cart ---

let cart = loadCart()

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || []
  } catch {
    return []
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

function parsePrice(text) {
  const match = text.match(/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}

function parseUnit(priceText) {
  return priceText.includes('/кг') ? 'кг' : 'шт'
}

function addToCart(name, price, unit) {
  const existing = cart.find((item) => item.name === name)
  if (existing) {
    existing.qty += 1
  } else {
    cart.push({ name, price, unit, qty: 1 })
  }
  saveCart()
  renderCart()
  flashAdded(name)
}

function flashAdded(name) {
  document.querySelectorAll('.btn-add').forEach((btn) => {
    if (btn.dataset.name === name) {
      btn.classList.add('added')
      btn.textContent = '✓ Добавлено'
      setTimeout(() => {
        btn.classList.remove('added')
        btn.textContent = '+ В заказ'
      }, 1200)
    }
  })
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name)
  saveCart()
  renderCart()
}

function changeQty(name, delta) {
  const item = cart.find((i) => i.name === name)
  if (!item) return
  item.qty += delta
  if (item.qty <= 0) removeFromCart(name)
  else {
    saveCart()
    renderCart()
  }
}

function clearCart() {
  cart = []
  saveCart()
  renderCart()
}

function buildWhatsAppMessage() {
  if (cart.length === 0) return 'Здравствуйте! Хочу сделать заказ из каталога.'
  const lines = cart.map((item) => {
    const unitLabel = item.unit === 'кг' ? 'кг' : 'шт'
    return `• ${item.name} — ${item.qty} ${unitLabel}`
  })
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  return `Здравствуйте! Хочу заказать:\n\n${lines.join('\n')}\n\nПримерная сумма: ~${total} ₽\nГород: Зеленоград`
}

function updateWhatsAppLinks() {
  const text = encodeURIComponent(buildWhatsAppMessage())
  const url = `https://wa.me/${PHONE_WA}?text=${text}`
  document.getElementById('cart-whatsapp')?.setAttribute('href', url)
  document.getElementById('cta-whatsapp')?.setAttribute('href', url)
}

const cartPanel = document.getElementById('cart-panel')
const cartOverlay = document.getElementById('cart-overlay')
const cartItems = document.getElementById('cart-items')
const cartTotal = document.getElementById('cart-total')
const cartBadgeDesktop = document.getElementById('cart-badge-desktop')
const cartBadgeFab = document.getElementById('cart-badge-fab')

function openCart() {
  cartPanel?.classList.add('open')
  cartOverlay?.classList.remove('hidden')
  cartOverlay?.setAttribute('aria-hidden', 'false')
  document.body.style.overflow = 'hidden'
}

function closeCart() {
  cartPanel?.classList.remove('open')
  cartOverlay?.classList.add('hidden')
  cartOverlay?.setAttribute('aria-hidden', 'true')
  document.body.style.overflow = ''
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0)
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  ;[cartBadgeDesktop, cartBadgeFab].forEach((badge) => {
    if (!badge) return
    if (count > 0) {
      badge.textContent = count
      badge.classList.remove('hidden')
    } else {
      badge.classList.add('hidden')
    }
  })

  if (cartTotal) cartTotal.textContent = `~${total} ₽`
  updateWhatsAppLinks()

  if (!cartItems) return

  if (cart.length === 0) {
    cartItems.innerHTML = ''
    const empty = document.createElement('p')
    empty.className = 'text-center text-sm text-slate-500'
    empty.textContent = 'Добавьте товары из каталога'
    cartItems.appendChild(empty)
    return
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="min-w-0 flex-1">
        <div class="text-sm font-medium text-white truncate">${item.name}</div>
        <div class="text-xs text-slate-500">${item.price} ₽${item.unit === 'кг' ? '/кг' : ''}</div>
      </div>
      <div class="cart-qty">
        <button type="button" data-action="minus" data-name="${item.name}" aria-label="Уменьшить">−</button>
        <span>${item.qty}</span>
        <button type="button" data-action="plus" data-name="${item.name}" aria-label="Увеличить">+</button>
      </div>
    </div>`
    )
    .join('')

  cartItems.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name
      changeQty(name, btn.dataset.action === 'plus' ? 1 : -1)
    })
  })
}

document.getElementById('cart-toggle-desktop')?.addEventListener('click', openCart)
document.getElementById('cart-fab')?.addEventListener('click', openCart)
document.getElementById('cart-close')?.addEventListener('click', closeCart)
cartOverlay?.addEventListener('click', closeCart)
document.getElementById('cart-clear')?.addEventListener('click', clearCart)

document.querySelectorAll('.btn-add').forEach((btn) => {
  btn.addEventListener('click', () => {
    addToCart(btn.dataset.name, parseInt(btn.dataset.price, 10), btn.dataset.unit)
    openCart()
  })
})

// Inject + buttons into catalog rows
document.querySelectorAll('.product-row').forEach((row) => {
  const spans = row.querySelectorAll(':scope > span')
  if (spans.length < 2) return

  const nameEl = spans[0]
  const priceEl = spans[1]
  const priceText = priceEl.textContent.trim()

  if (priceText.includes('нет в наличии')) return

  const name = nameEl.textContent.trim()
  const price = parsePrice(priceText)
  const unit = parseUnit(priceText)

  const info = document.createElement('div')
  info.className = 'product-row-info'
  info.appendChild(nameEl)
  info.appendChild(priceEl)

  const actions = document.createElement('div')
  actions.className = 'product-row-actions'
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'btn-add-sm'
  btn.setAttribute('aria-label', `Добавить ${name}`)
  btn.textContent = '+'
  btn.addEventListener('click', () => addToCart(name, price, unit))

  actions.appendChild(btn)
  row.appendChild(info)
  row.appendChild(actions)
})

// Catalog search
const searchInput = document.getElementById('catalog-search')
searchInput?.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase().trim()
  document.querySelectorAll('.product-row').forEach((row) => {
    const name = row.querySelector('.product-row-info span:first-child')?.textContent.toLowerCase() || row.textContent.toLowerCase()
    row.classList.toggle('hidden-by-search', query.length > 0 && !name.includes(query))
  })
  document.querySelectorAll('.catalog-category').forEach((cat) => {
    const visible = cat.querySelectorAll('.product-row:not(.hidden-by-search)').length
    cat.style.display = query.length > 0 && visible === 0 ? 'none' : ''
  })
})

// Sticky category nav
const categoryNav = document.getElementById('category-nav')
const catalogSection = document.getElementById('catalog')
if (categoryNav && catalogSection) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      categoryNav.classList.toggle('is-sticky', entry.isIntersecting && entry.boundingClientRect.top <= 80)
    },
    { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
  )
  observer.observe(catalogSection)
}

renderCart()
