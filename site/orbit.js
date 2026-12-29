const video = document.querySelector('.sculpture')
const motion = document.querySelector('#motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let enabled = !reduced.matches && !navigator.connection?.saveData
let visible = false

function updateButton() {
  motion.title = video.paused ? 'Play animation' : 'Pause animation'
  motion.setAttribute('aria-label', motion.title)
  motion.querySelector('path').setAttribute('d', video.paused ? 'M4 2 14 8 4 14Z' : 'M3 2h4v12H3zM9 2h4v12H9z')
}

function updateMotion() {
  if (!enabled || !visible || document.hidden) return video.pause()
  video.play().catch(updateButton)
}

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  updateMotion()
}).observe(video)
video.addEventListener('playing', updateButton)
video.addEventListener('pause', updateButton)
video.addEventListener('error', () => { motion.hidden = true })
motion.addEventListener('click', () => {
  enabled = video.paused
  updateMotion()
})
reduced.addEventListener('change', () => {
  enabled = !reduced.matches
  updateMotion()
})
document.addEventListener('visibilitychange', updateMotion)
motion.hidden = false
