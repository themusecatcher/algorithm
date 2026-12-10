console.log(a) // undefined（只提升变量声明，不提升变量赋值）
var a = 1
/*
  实际运行时：var a console.log(a) a = 1
*/

// 变量提升只对 var 命令声明的变量有效，如果一个变量不是 var 变量声明的，就不会发生变量提升
// console.log(aa) // ReferenceError: aa is not defined 不会变量提升
// 本仓库 package.json 设了 "type": "module"，ESM 顶层是严格模式：未声明赋值会抛 ReferenceError，
// 普通 script 的非严格模式下则会隐式创建全局变量
try {
  aa = 1
  console.log(aa)
} catch (err) {
  console.log(err.name + ':', err.message) // ReferenceError: aa is not defined
}

// 与普通变量一样，js 中的 function 也可看做变量，也存在变量提升的情况：
b()
function b() { // 函数声明被提升至代码头部
  console.log(1)
}
// 如果采用赋值语句定义函数，JavaScript 就会报错：
try {
  c() // TypeError: c is not a function
} catch (err) {
  console.log(err.name + ':', err.message)
}
var c = function () {
  console.log(1)
}
/*
  因为实际运行过程：
  var c // 这时候 a 是个变量，并非 function
  c()
  c = function () {
    console.log(1)
  }
*/