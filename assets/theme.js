(() => {
  const key = 'kamiyu-lab.portfolio.theme'
  const apply = value => {
    const theme = value === 'A' ? 'A' : 'B'
    document.body.dataset.theme = theme
    document.querySelectorAll('.kl-themes [data-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.choice === theme))
    })
  }
  const restore = () => {
    try { apply(localStorage.getItem(key)) } catch { apply(document.body.dataset.theme) }
  }
  restore()
  document.addEventListener('DOMContentLoaded', () => {
    apply(document.body.dataset.theme)
    document.querySelectorAll('.kl-themes [data-choice]').forEach(button => {
      button.addEventListener('click', () => {
        apply(button.dataset.choice)
        try { localStorage.setItem(key, button.dataset.choice) } catch {}
      })
    })
  })
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore()
  })
  window.addEventListener('pageshow', event => { if (event.persisted) restore() })
})()
