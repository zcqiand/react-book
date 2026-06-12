// ---- 数组合并 ----
const frontend: string[] = ['React', 'TypeScript'];
const backend: string[] = ['Node.js', 'Python'];

const allSkills: string[] = [...frontend, ...backend];
console.log(allSkills); // ['React', 'TypeScript', 'Node.js', 'Python']

// ---- 对象合并（Props 场景）----
const defaults: { theme: string; lang: string } = { theme: 'light', lang: 'zh' };
const userPrefs: { theme: string } = { theme: 'dark' };

// 后面的属性覆盖前面的同名属性
const merged: { theme: string; lang: string } = { ...defaults, ...userPrefs };
console.log(merged); // { theme: 'dark', lang: 'zh' }

// ---- 状态更新模式（React 中最常用）----
const userState: { name: string; age: number; email: string } = {
  name: 'Alice',
  age: 25,
  email: 'alice@example.com',
};

// 只更新 name，其余字段原样保留
const updatedUser: { name: string; age: number; email: string } = {
  ...userState,
  name: 'Bob',
};
console.log(updatedUser);
// { name: 'Bob', age: 25, email: 'alice@example.com' }

// 注意：展开运算符是浅拷贝
const nested: { info: { score: number } } = { info: { score: 90 } };
const copied: { info: { score: number } } = { ...nested };
copied.info.score = 100;
console.log(nested.info.score); // 100（不是 90！嵌套对象仍然共享引用）