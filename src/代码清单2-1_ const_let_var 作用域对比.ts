// ---- var 的闭包 bug ----
var funcs: (() => number)[] = [];

for (var i = 0; i < 3; i++) {
  funcs.push(function(): number {
    return i;
  });
}

console.log(funcs[0]()); // 3（不是 0！）
console.log(funcs[1]()); // 3（不是 1！）
console.log(funcs[2]()); // 3
// 原因：var 是函数作用域，循环结束时 i 已经变成 3
// 三个函数共享同一个 i，所以都返回 3

// ---- let 修复闭包 bug ----
const funcsLet: (() => number)[] = [];

for (let j = 0; j < 3; j++) {
  funcsLet.push(function(): number {
    return j;
  });
}

console.log(funcsLet[0]()); // 0
console.log(funcsLet[1]()); // 1
console.log(funcsLet[2]()); // 2
// 原因：let 是块级作用域，每次循环创建一个新的 j

// ---- const 不可重新赋值，但对象属性可改 ----
const name: string = 'Alice';
// name = 'Bob'; // TypeError: Assignment to constant variable

const user: { name: string; age: number } = { name: 'Alice', age: 25 };
user.name = 'Bob'; // 合法：修改的是对象属性，不是 user 本身
user.age = 26;     // 合法
// user = { name: 'Charlie', age: 30 }; // TypeError：重新赋值不行