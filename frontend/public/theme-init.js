;(function initializeTheme() {
  var theme
  try {
    theme = window.localStorage.getItem('theme')
  } catch {}

  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }

  document.documentElement.dataset.theme = theme
})()
