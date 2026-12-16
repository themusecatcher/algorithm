/**
 * js 的 sort() 排序
 *
 * 默认按元素的字符串 Unicode 码点排序，数字排序需传入比较函数；
 * 会原地修改原数组并返回该数组。
 * 复杂度：平均/最坏时间 O(n log n)，空间 O(n)（V8 使用 TimSort），稳定排序。
 */
// 升序比较函数：a - b 返回负数时 a 排在前
function compare (a, b) {
	return a - b // 升序
	//return b - a // 降序
}
// 对象数组按 number 属性降序比较
function compareNum (a, b) {
  // 以对象的某一属性值进行降序
  return b.number - a.number
}
const numList = [{ number: 3 }, { number: 1 }, { number: 2 }]
console.log('compareNum sort:', numList.sort(compareNum)) // 结果：按 number 降序排列
const sortList = [5, 0, 1, 10, -5]
console.log('sort:', sortList.sort()) // 默认字符串排序，结果：[-5, 0, 1, 10, 5]
console.log('compare sort:', sortList.sort(compare)) // 传入比较函数后恢复数值升序

/**
 * 冒泡排序（本实现为交换排序变体）
 *
 * 思路：每轮固定位置 i，将 list[i] 与后面所有更小的元素交换，使 list[i] 成为剩余区间最小值。
 * 复杂度：时间最好/平均/最坏均为 O(n²)，空间 O(1)。
 * 原地排序；因交换的是非相邻元素，属于不稳定排序。
 */
// 冒泡排序
function bubbleSort (list) {
	const len = list.length
	for (let i = 0; i < len; i++) {
		for (let j = i + 1; j < len; j++) {
			if (list[j] < list[i]) {
				[list[i], list[j]] = [list[j], list[i]]
			}
		}
	}
	return list
}
const bubbleList = [-5, 0, 1, 10, 5]
console.log('bubbleSort:', bubbleSort(bubbleList))

/**
 * 选择排序
 * 
 * 每次从待排序的数据元素中选出最小（或最大）的一个元素，存放在序列的起始位置，直到全部待排序的数据元素排完
 * 复杂度：时间最好/平均/最坏均为 O(n²)，空间 O(1)；原地排序；不稳定（交换可能改变相同元素的相对顺序）。
 */
const selectList = [5, 0, 1, 10, -5]
function selectSort (list) {
	const len = list.length
	for (let i = 0; i < len - 1; i++) {
		let minIndex = i
		for (let j = i + 1; j < len; j++) {
			if (list[j] < list[minIndex]) {
				minIndex = j
			}
		}
    if (minIndex !== i) {
      [list[i], list[minIndex]] = [list[minIndex], list[i]]
    }
	}
	return list
}

console.log('selectSort:', selectSort(selectList))

/**
 * 插入排序
 * 
 * 构建有序序列，对于未排序数据，在已排序序列中从后向前扫描，找到相应位置并插入。
 * 复杂度：时间最好 O(n)（已有序时内层 while 不执行），平均/最坏 O(n²)；空间 O(1)。
 * 原地排序；稳定排序。
 */
const insertList = [5, 0, 1, 10, -5]
function insertSort (list) {
	const len = list.length
	let preIndex, current
	for (let i = 1; i < len; i++) {
		preIndex = i - 1
		current = list[i]
		while (preIndex >= 0 && list[preIndex] > current) {
			list[preIndex + 1] = list[preIndex]
			preIndex--
		}
		list[preIndex + 1] = current
	}
	return list
}
console.log('insertSort:', insertSort(insertList))

/**
 * 快速排序
 * 
 * 选取基准值，将数组分为小于基准和大于基准的两部分，递归排序后拼接。
 * 复杂度：时间平均 O(n log n)，最坏 O(n²)（取首元素为基准，数组已有序或逆序时退化）；
 * 空间：递归栈平均 O(log n)、最坏 O(n)，叠加 left/right 临时数组后整体 O(n)。
 * 非原地排序（每次递归新建 left/right 数组）；不稳定排序。
 */
const quickList = [5, 0, 1, 10, -5]
function quickSort (list) {
	if (list.length <= 1) {
		return list
	}
	const pivot = list[0]
	const left = []
	const right = []
	for (let i = 1; i < list.length; i++) {
		if (list[i] < pivot) {
			left.push(list[i])
		} else {
			right.push(list[i])
		}
	}
	return [...quickSort(left), pivot, ...quickSort(right)]
}
console.log('quickSort:', quickSort(quickList))

// 数组展平：flat() 按指定深度递归展平嵌套数组，默认深度为 1
// 返回新数组，不修改原数组；时间 O(n)（n 为参与展平的元素总数），空间 O(n)
const nums = [1, 2, [3, [4]], 5]
console.log('flat-nums:', nums.flat()) // 仅展平一层，[4] 仍保留嵌套
