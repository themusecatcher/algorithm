/**
 * 防抖（debounce）：对于短时间内连续触发的事件，防抖只在停止触发 delay ms 后执行最后一次调用，触发期间不会执行
 * 
 * 连续触发时只保留最后一次调用，待停止触发满 `delay` 毫秒后执行
 */
function debounce(fn, delay = 300) {
  let timer = null // 使用闭包保存定时器的引用
  return function (...args) {
    // 返回一个包装函数
    if (timer) {
      // 如果定时器存在，则清除之前的定时器
      clearTimeout(timer)
    }
    // 设置新的定时器，延迟执行原函数
    timer = setTimeout(() => {
      fn(...args)
    }, delay)
  }
}
function showTop() {
  var scrollTop = document.body.scrollTop || document.documentElement.scrollTop
  console.log('滚动条位置：' + scrollTop)
}
window.onscroll = debounce(showTop, 300)

/**
 * 节流（throttle）：对于短时间内大量触发同一事件的情况，节流保证在每 delay ms 的窗口内最多执行一次，且窗口的首个调用立即执行
 * 
 * 同一窗口内最多执行一次——每轮窗口的首个调用立即执行，其后 `delay` 毫秒内的调用被直接丢弃
 */
function throttle(fn, delay = 300) {
  let valid = true // 用于标记函数是否可以执行
  return function (...args) {
    if (!valid) return false // 返回 false，表示当前不执行函数
    // 返回一个新的函数，该函数负责执行节流逻辑
    fn(...args) // 执行原函数
    valid = false // 将函数置为无效
    setTimeout(() => {
      valid = true
    }, delay)
  }
}
window.onscroll = throttle(showTop, 1000)
