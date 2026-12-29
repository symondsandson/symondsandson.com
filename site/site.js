const copy = document.querySelector('#copy-email')
const email = document.querySelector('#email-address')
let reset

if (navigator.clipboard) {
  copy.hidden = false
  copy.addEventListener('click', async () => {
    const label = copy.querySelector('span')
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(email.textContent.trim())
      label.textContent = 'Copied!'
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(email)
      label.textContent = 'Select and copy manually'
    }
    reset = setTimeout(() => { label.textContent = 'Copy email' }, 3000)
  })
}
