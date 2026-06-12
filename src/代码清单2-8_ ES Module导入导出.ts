// ---- 命名导出：math-utils.ts ----
// 一个文件可以导出多个具名函数
export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export const PI: number = 3.14159;

// ---- 默认导出：Greeting.tsx ----
// 一个文件只能有一个默认导出，通常是主组件
import { useState } from 'react';

interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps): JSX.Element {
  const [greetCount, setGreetCount] = useState<number>(0);

  return (
    <div>
      <p>你好，{name}！这是第 {greetCount} 次问候。</p>
      <button onClick={(): void => setGreetCount((prev: number): number => prev + 1)}>
        再问候一次
      </button>
    </div>
  );
}

export default Greeting;

// ---- 导入示例：app.ts ----
// 命名导入：需要花括号，名称必须匹配
import { add, multiply, PI } from './math-utils';

// 默认导入：不需要花括号，名称可以自定义
import Greeting from './Greeting';

// 也可以混合导入
import Greeting, { PI as PI_VALUE } from './Greeting'; // 仅作语法演示

console.log(add(2, 3));          // 5
console.log(multiply(4, PI));    // 12.56636