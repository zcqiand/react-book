// ---- 普通函数：this 丢失 ----
const timer: {
  seconds: number;
  start: () => void;
} = {
  seconds: 0,
  start: function (): void {
    console.log('start 时 this.seconds =', this.seconds); // 0

    setTimeout(function (): void {
      // this 指向全局对象（浏览器中是 window），不是 timer
      // 严格模式下 this 是 undefined，这里会报错
      console.log('setTimeout 回调中 this.seconds =', this?.seconds); // undefined
    }, 100);
  },
};

timer.start();

// ---- 箭头函数：自动捕获外层 this ----
const timerArrow: {
  seconds: number;
  start: () => void;
} = {
  seconds: 0,
  start: function (): void {
    console.log('start 时 this.seconds =', this.seconds); // 0

    setTimeout((): void => {
      // 箭头函数没有自己的 this，自动捕获外层的 this
      console.log('箭头函数中 this.seconds =', this.seconds); // 0
    }, 100);
  },
};

timerArrow.start();