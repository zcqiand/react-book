// 替代方案一：unknown —— 安全的 any
// unknown 允许你接收任何值，但使用前必须做类型检查
function processData(data: unknown) {
  // data.foo; // 报错：不能直接访问 unknown 类型的属性

  if (typeof data === 'object' && data !== null && 'name' in data) {
    // 经过类型检查后，TypeScript 知道 data 有 name 属性
    console.log((data as { name: string }).name);
  }
}

// 替代方案二：泛型 —— 延迟到使用时确定类型
function identity<T>(value: T): T {
  return value;
}

const result = identity('hello'); // T 推断为 string
const num = identity(42);        // T 推断为 number

// 替代方案三：联合类型 —— 明确列出可能的类型
function formatValue(value: string | number | boolean): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return value.toFixed(2);
  return value ? '是' : '否';
}

export { processData, identity, formatValue };