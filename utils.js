function doesXIncludeY(x, y) {
  return x.some(v => arrayIsEqual(v, y))
}

function arrayIsEqual(x, y) {
  return x[0] === y[0] && x[1] === y[1]
}
