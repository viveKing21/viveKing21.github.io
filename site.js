const toggle = document.querySelector('#toggle')
const nav = document.querySelector('#nav')
const links = [...nav.querySelectorAll('a')]

function setMenu(open) {
  toggle.setAttribute('aria-expanded', open)
  toggle.firstElementChild.src = open ? 'assets/icons/x.svg' : 'assets/icons/menu.svg'
  nav.classList.toggle('open', open)
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && nav.classList.contains('open')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})

function highlightSection() {
  const current = links.findLast(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= window.innerHeight * .35
  )
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', highlightSection, {passive:true})
window.addEventListener('resize', highlightSection)
highlightSection()
