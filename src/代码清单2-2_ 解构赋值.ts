// ---- 对象解构 ----
const person: { name: string; age: number; city: string } = {
  name: 'Alice',
  age: 25,
  city: 'Beijing',
};

const { name, age, city } = person;
console.log(name); // 'Alice'
console.log(age);  // 25

// 重命名：从 Props 提取时常用
const { name: userName, age: userAge } = person;
console.log(userName); // 'Alice'

// 嵌套解构
const response: { data: { user: { id: number; email: string } } } = {
  data: { user: { id: 1, email: 'alice@example.com' } },
};
const { data: { user: { id, email } } } = response;
console.log(id);    // 1
console.log(email); // 'alice@example.com'

// 默认值：字段不存在时使用默认值
const { name: n, role = 'user' } = { name: 'Bob' } as {
  name: string; role?: string;
};
console.log(n);    // 'Bob'
console.log(role); // 'user'（字段缺失，使用默认值）

// ---- 数组解构 ----
const scores: number[] = [90, 85, 78, 92, 88];

const [first, second] = scores;
console.log(first);  // 90
console.log(second); // 85

// 跳过元素
const [, , third] = scores;
console.log(third); // 78

// 剩余元素
const [head, ...rest] = scores;
console.log(head); // 90
console.log(rest); // [85, 78, 92, 88]

// React 中最常见的数组解构：useState 返回值
// const [count, setCount] = useState<number>(0);