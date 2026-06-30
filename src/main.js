import './style.css'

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
