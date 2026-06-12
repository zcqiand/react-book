// ❶ 反例：用 any 逃逸类型系统
interface UserFormProps {
  onSubmit: (data: any) => void;  // any：完全放弃类型检查
}

function UserForm({ onSubmit }: UserFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as any,  // as any：关闭类型检查
      age: formData.get('age') as any,
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" type="text" />
      <input name="age" type="number" />
      <button type="submit">提交</button>
    </form>
  );
}

// 使用方以为 data 有 email 属性，但 onSubmit 的参数是 any，不会报错
function Parent() {
  const handleSubmit = (data: any) => {
    // ❷ 运行时错误：data.email 是 undefined
    // TypeScript 不会提示，因为 data 是 any
    console.log(data.email.toUpperCase()); // 运行时崩溃！
  };

  return <UserForm onSubmit={handleSubmit} />;
}

// ❸ 正例：用具体类型替代 any
interface FormData {
  name: string;
  age: number;
}

interface UserFormPropsTyped {
  onSubmit: (data: FormData) => void; // 具体类型：编译时检查
}

function UserFormTyped({ onSubmit }: UserFormPropsTyped) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: FormData = {
      name: String(formData.get('name') ?? ''),
      age: Number(formData.get('age') ?? 0),
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" type="text" />
      <input name="age" type="number" />
      <button type="submit">提交</button>
    </form>
  );
}

// 使用方：TypeScript 会在编译时检查 data 的使用是否正确
function ParentTyped() {
  const handleSubmit = (data: FormData) => {
    // ❹ 编译时报错：Property 'email' does not exist on type 'FormData'
    // console.log(data.email.toUpperCase()); // TypeScript 立刻标红
    console.log(`${data.name}, ${data.age}`); // 正确用法
  };

  return <UserFormTyped onSubmit={handleSubmit} />;
}

export { UserFormTyped, ParentTyped };