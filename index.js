let animationFrameId
let lastFrameTime = 0
let isRunning = false
let isMouseDown = false
let selectedBatch = []
let seed
const CELL_SIZE = 12
const SAVES = 'savedGames'
let speed = 10 // 10 iterations per second
let saveIdx = -1 // cycling increases index before load

const game = new GameOfLife()
const renderer = new Renderer(getCanvasElement())


function init() {
  addCanvasListeners()
  renderer.draw(game)

  document.addEventListener('keydown', e => {
    if (e.key == ' ') {
      e.preventDefault()
      isRunning ? stop() : start()
    }
    if (e.key == 's') save()
    if (e.key == 'c') cycleLoadSave()
    if (e.key == 'd') deleteSave()
    if (e.key == 'p') navigator.clipboard.readText().then(str => reset(JSON.parse(str)))
    if (e.key == 'r') reset()
    if (e.key == 'R') reset(seed)
  })

  document.getElementById('speed_up').addEventListener('click', increaseSpeed)
  document.getElementById('speed_down').addEventListener('click', decreaseSpeed)

  const middleY = (document.documentElement.scrollHeight - window.innerHeight) / 2;
  const middleX = (document.documentElement.scrollWidth - window.innerWidth) / 2;

  requestAnimationFrame(() => window.scrollTo(middleX,middleY))
}

function getCanvasElement() {
  return document.getElementById('grid')
}

function addCanvasListeners() {
  getCanvasElement().addEventListener('mousedown', handleMouseDown)
  getCanvasElement().addEventListener('mousemove', handleMouseMove)
  getCanvasElement().addEventListener('mouseup', handleMouseUp)
}

function clearCanvasListener() {
  getCanvasElement().removeEventListener('mousedown', handleMouseDown)
  getCanvasElement().removeEventListener('mousemove', handleMouseMove)
  getCanvasElement().removeEventListener('mouseup', handleMouseUp)
}

function setIterations(n) {
  document.getElementById('iterations').innerText = n
}

function increaseSpeed() {
  speed++
  document.getElementById('speed').innerText = speed
}

function decreaseSpeed() {
  if (speed < 2) return
  speed--
  document.getElementById('speed').innerText = speed
}

function start() {
  isRunning = true
  seed = game.living
  console.log(JSON.stringify(seed))
  clearCanvasListener()
  animationFrameId = requestAnimationFrame(iterateGame)
}

function stop() {
  isRunning = false
  cancelAnimationFrame(animationFrameId)
  addCanvasListeners()
}

function reset(start) {
  stop()
  game.reset(start)
  renderer.draw(game)
  setIterations(0)
}

function getSaves() {
  return JSON.parse(localStorage.getItem(SAVES)) || []
}

function saveToLocalStorage(saves) {
  localStorage.setItem(SAVES, JSON.stringify(saves))
}

function save() {
  navigator.clipboard.writeText(JSON.stringify(game.living))
  const saves = getSaves()
  saves.push(game.living)
  saveToLocalStorage(saves)
  saveIdx++
}

function cycleLoadSave() {
  const saves = getSaves()
  if (++saveIdx > saves.length - 1) saveIdx = 0
  reset(saves[saveIdx])
}

function deleteSave() {
  const saves = getSaves()
  saves.splice(saveIdx, 1)
  if (--saveIdx < 0) saveIdx = saves.length - 1
  saveToLocalStorage(saves)
  reset(saves[saveIdx])
}

function iterateGame(currentTime) {
  const interval = currentTime - lastFrameTime
  const frameInterval = 1000 / speed
  if (interval > frameInterval) {
    lastFrameTime = currentTime
    
    game.iterate()
    renderer.draw(game)
    setIterations(game.iterations)
    
    if (game.ended) return stop()
  }

  animationFrameId = requestAnimationFrame(iterateGame)
}

function mapToCell(offsetX, offsetY) {
  const x = Math.floor(offsetX / CELL_SIZE)
  const y = Math.floor(offsetY / CELL_SIZE)

  return [x, y]
}

function selectCell(x, y) {
  game.toggleCell(x, y)
  renderer.draw(game)
}

function handleMouseDown({ offsetX, offsetY }) {
  isMouseDown = true
  const [x, y] = mapToCell(offsetX, offsetY)
  selectedBatch.push([x, y])
  selectCell(x, y)
}

function handleMouseMove({ offsetX, offsetY }) {
  if (!isMouseDown) return

  const [x, y] = mapToCell(offsetX, offsetY)
  if (doesXIncludeY(selectedBatch, [x, y])) return

  selectedBatch.push([x, y])
  selectCell(x, y)
}

function handleMouseUp() {
  isMouseDown = false
  selectedBatch = []
}

document.addEventListener('DOMContentLoaded', init)

