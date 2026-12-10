const BACKGROUND = '#444'
const LIVING = 'rgb(240, 237, 94)'
const DEAD = '#444'

class Renderer {
  constructor(canvas) {
    this.ctx = canvas.getContext('2d')
    this.width = canvas.width = 5000
    this.height = canvas.height = 2800

    this.ctx.lineWidth = 1
    this.ctx.strokeStyle = '#bbb'
  }

  draw(game) {
    this.clear()
    this.drawGrid()
    this.drawLivingCells(game.living)
  }

  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height)
  }

  drawGrid() {
    this.ctx.fillStyle = BACKGROUND
    this.ctx.fillRect(0, 0, this.width, this.height)
    const nX = Math.round((this.width / CELL_SIZE))
    const nY = Math.round((this.height / CELL_SIZE))

    for (let x = 0; x < nX; x++) {
      this.ctx.beginPath()
      this.ctx.moveTo(x * CELL_SIZE, 0)
      this.ctx.lineTo(x * CELL_SIZE, this.height)
      this.ctx.stroke()
    }
    for (let y = 0; y < nY; y++) {
      this.ctx.beginPath()
      this.ctx.moveTo(0, y * CELL_SIZE,)
      this.ctx.lineTo(this.width, y * CELL_SIZE)
      this.ctx.stroke()
    }
  }

  fillSquare(x, y, color) {
    this.ctx.fillStyle = color;
    const size = CELL_SIZE
    const cX = x * size + 1
    const cY = y * size + 1
    this.ctx.fillRect(cX, cY, size - 2, size - 2)
  }

  drawLivingCells(cells = []) {
    cells.forEach(([x, y]) => this.fillSquare(x, y, LIVING))
  }
}
