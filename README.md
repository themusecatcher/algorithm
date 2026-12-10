# algorithm

JavaScript & TypeScript & Sass & Web Components 练习学习笔记。

零依赖仓库，每个文件都是一个可独立运行或独立预览的小实验，主要用于记录语言特性、手写实现与算法题的推导过程。

`package.json` 设置了 `"type": "module"`，因此所有 `.js` 文件按 ESM 严格模式执行：未声明赋值、给冻结属性赋值、`this` 为 `undefined` 时取值等操作会直接抛错，而非静默失败。笔记中这类演示均用 `try / catch` 包住并打印错误名。

## 目录结构

| 目录 | 内容 |
| --- | --- |
| `javascript/` | JS 语言特性与手写实现：手写 Promise（`MyPromise&then&catch&finally.js`）、`Promise&all&race&allSettled.js`、`call&apply&bind.js`、`myBind.js`、`deepClone.js`、`copy.js`、`debounce&throttle.js`、`currying.js`、`pub_sub.js`、`EventLoop.js`、`MVVM.js`、`Proxy.js`、`Reflect.js`，以及数据结构 `linkList.js`、`binTree.js`、`treeNode.js` 与 `sort.js`、`groupBy.js` 等 |
| `typescript/` | TS 类型系统与工具类型（`utilTypes.ts`）、基础语法（`basic.ts`）、组合式 API 相关 hook（`useCompRef.ts`、`useDefer.ts`） |
| `algorithms/` | 算法题练习，`algo_1.js` ~ `algo_8.js`（如扁平数组转树、找父节点） |
| `style/` | Sass 练习：多主题 `theme.scss`（`useTheme` mixin + `getVar` 函数）、工具函数 `utils.scss`（`responsive-vw` 等），`output.css` 为 `theme.scss` 的编译产物 |
| `web-components/` | 原生自定义元素实现（`a-switch.js`），`test.html` 为预览页 |
| `cases/` | 临时调试页 `test.html` |

## 运行方式

仓库没有任何运行时依赖，不需要 `pnpm install`。除少数依赖浏览器 API 的文件外，JS 文件都能直接用 `node` 跑完；`EventLoop.js`（`requestAnimationFrame`）、`debounce&throttle.js`（`window`）必须在浏览器中运行，`MVVM.js` 的 DOM 渲染部分同理。

```bash
# JS：文件名含 & 时必须加引号
node "javascript/Array&indexOf&includes.js"

# TS：Node 22.6+ 可原生剥离类型
node typescript/basic.ts

# TS 中含 enum 的文件需开启转换（Node 22.7+）
node --experimental-transform-types typescript/basic.ts
```

Web Components 与调试页直接打开 `web-components/test.html`、`cases/test.html` 预览。

Sass 未随仓库安装，需本地装好 `sass` 后手动编译：

```bash
sass --source-map style/theme.scss style/output.css
```

## 提交

```bash
pnpm push "<type>: <描述>"
```

`push.sh` 会执行 `git add .` → `commit` → `push`；缺少描述会直接报错退出，新建分支会自动建立 upstream 跟踪。

## 许可

[ISC](./LICENSE)
