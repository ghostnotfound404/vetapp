// Los enlaces a secciones desplazan la página sin dejar "#seccion" en la dirección.
// Los href se mantienen: sirven sin JavaScript y para los buscadores.
function goTo(hash) {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target) return false
  target.scrollIntoView()
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  return true
}

const cleanUrl = () =>
  window.history.replaceState(null, '', window.location.pathname + window.location.search)

export function cleanAnchors() {
  document.addEventListener('click', (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return
    const link = event.target.closest('a[href*="#"]')
    if (!link || link.origin !== window.location.origin) return
    if (link.pathname !== window.location.pathname) return
    if (!goTo(link.hash)) return
    event.preventDefault()
    cleanUrl()
  })

  // Llegada desde otra página (p. ej. /terminos/ → Planes).
  if (window.location.hash && goTo(window.location.hash)) cleanUrl()
}
