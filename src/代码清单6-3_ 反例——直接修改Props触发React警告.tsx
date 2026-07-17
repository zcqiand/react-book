// 反例：不要这样做
function Greeting({ name }: { name: string }) {
  // ❶ 直接对 Props 赋值
  name = '李四';

  return <h1>你好，{name}</h1>;
}