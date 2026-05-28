let lineDepsPromise = null
let barDepsPromise = null
let pieDepsPromise = null

export function ensureLineChartDeps() {
  if (!lineDepsPromise) {
    lineDepsPromise = import('echarts')
  }

  return lineDepsPromise
}

export function ensureBarChartDeps() {
  if (!barDepsPromise) {
    barDepsPromise = import('echarts')
  }

  return barDepsPromise
}

export function ensurePieChartDeps() {
  if (!pieDepsPromise) {
    pieDepsPromise = import('echarts')
  }

  return pieDepsPromise
}
