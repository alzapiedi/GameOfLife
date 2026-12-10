class GameOfLife {
  constructor(start = []) {
    this.living = [...start]
    this.iterations = 0
    this.ended = false
  }

  reset(start = []) {
    this.ended = false
    this.iterations = 0
    this.living = [...start]
  }

  toggleCell(x, y) {
    this.iterations = 0
    if (this.isLiving(x, y)) {
      this.living = this.living.filter(l => !arrayIsEqual(l, [x, y]))
    } else {
      this.living.push([x, y])
    }
  }

  iterate() {
    this.ended = false
    this.iterations++
    const willDie = []
    const willComeToLife = []
    this.getRelevantSquares().forEach(square => {
      const n = this.getNumberOfLivingNeighbors(...square)
      const alive = this.isLiving(...square)
      if (alive && (n < 2 || n > 3)) willDie.push(square)
      if (!alive && n === 3) willComeToLife.push(square)
    })

    const newLiving = [...willComeToLife]
    this.living.forEach(cell => {
      if (doesXIncludeY(willDie, cell)) return
      newLiving.push(cell)
    })
    
    if (
      this.living.length === 0 || (
        this.living.length == newLiving.length &&
        this.living.every(l => doesXIncludeY(newLiving, l))
      )
    ) {
      this.ended = true
    }

    this.living = newLiving
  }

  getRelevantSquares() {
    const relevantSquares = []
    this.living.forEach(l => {
      const withNeighbors = [l, ...this.getNeighbors(...l)]
      withNeighbors.forEach(square => {
        if (doesXIncludeY(relevantSquares, square)) return
        relevantSquares.push(square)
      })
    })

    return relevantSquares
  }

  getNeighbors(x, y) {
    return [[x - 1, y - 1], [x - 1, y], [x - 1, y + 1], [x, y - 1], [x, y + 1], [x + 1, y - 1], [x + 1, y], [x + 1, y + 1]]
  }

  getNumberOfLivingNeighbors(x, y) {
    return this.getNeighbors(x, y).filter(n => this.isLiving(...n)).length
  }

  isLiving(x, y) {
    return this.living.some(l => arrayIsEqual(l, [x, y]))
  }
}