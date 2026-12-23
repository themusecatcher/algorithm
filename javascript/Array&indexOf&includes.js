/*
  JS 数组元素匹配：indexOf vs includes
  语义差异：indexOf 返回索引，includes 返回布尔值，且 includes 能识别 NaN
  结论：两者均为 O(n) 线性扫描，性能基本一致；选型看语义
*/
const arr = Array.from({ length: 10000000 }, (_, i) => i)
const target = 8000000

const bench = (label, fn, warmup = 5, runs = 30) => {
  for (let i = 0; i < warmup; i++) fn()
  const times = []
  for (let i = 0; i < runs; i++) {
    const start = performance.now()
    fn()
    times.push(performance.now() - start)
  }
  times.sort((a, b) => a - b)
  const median = times[Math.floor(runs / 2)]
  console.log(`${label}: median ${median.toFixed(3)}ms`)
}

bench('indexOf', () => arr.indexOf(target))
bench('includes', () => arr.includes(target))

console.log('indexOf(NaN):', [NaN].indexOf(NaN)) // -1
console.log('includes(NaN):', [NaN].includes(NaN)) // true
