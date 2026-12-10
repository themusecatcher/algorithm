/*
  super 这里表示父类的构造函数（constructor()），用来创建一个父类的实例对象。
  ES6 规定，子类必须在 constructor() 方法中调用 super()，否则报错
  因为子类自己的 this 对象，必须先通过父类的构造函数完成塑造，得到与父类同样的实例属性和方法。
  也就意味着新建子类实例时，父类的构造函数必定会先运行一次。
  子类只有调用 super() 之后，才可以使用 this 关键字，否则报错。
*/

// 各小节互相独立，用块级作用域隔离同名类声明，避免重复声明报错
{
  class Point {
    constructor(x, y) {
      this.x = x
      this.y = y
    }
    toString() {
      return '(' + this.x + ', ' + this.y + ')'
    }
  }

  class ColorPoint extends Point {
    constructor (x, y, color) {
      super(x, y) // 调用父类的 constructor(x, y)
      this.color = color
    }
    toString() {
      return this.color + ' ' + super.toString() // 调用父类的 toString()
    }
  }

  console.log(new ColorPoint(1, 2, 'red').toString()) // red (1, 2)
}

/*
  父类所有的属性和方法，都会被子类继承，除了私有的属性和方法。
  父类的静态属性和静态方法，也会被子类继承。
  静态属性是通过浅拷贝实现继承的
*/
{
  class A { static foo = 100 }
  class B extends A {
    constructor () {
      super()
      B.foo--
    }
  }

  new B()
  console.log(B.foo) // 99
  console.log(A.foo) // 100
}

{
  // 使用 Object.getPrototypeOf() 用来从子类上获取父类
  class Point { /*...*/ }
  class ColorPoint extends Point { /*...*/ }
  console.log(Object.getPrototypeOf(ColorPoint) === Point) // true
}

/*
  super 关键字
  super 作为函数调用时，代表父类的构造函数
  super 作为对象时，在普通方法中，执行父类的原型对象；在静态方法中指向父类
  由于 super 指向父类的原型对象，所以定义在父类实例上的方法或属性，是无法通过 super 调用的
  父类 constructor 中 this.p = 2 即是定义在父类实例上的属性，其他属性这是相当于直接定义在父类的 prototype 上
*/
{
  class A {
    p () {
      return 2
    }
  }
  class B extends A {
    constructor () {
      super()
      console.log(super.p()) // 2 在普通方法中，即 super.p() 相当于 A.prototype.p()
    }
  }
  new B()
}
