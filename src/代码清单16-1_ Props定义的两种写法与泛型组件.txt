// ❶ interface 写法——适合需要继承和扩展的场景
interface CardProps {
  title: string;
  count?: number;            // 可选属性，相当于 count: number | undefined
  children: React.ReactNode; // children 不是 string，而是 ReactNode
}

function Card({ title, count = 0, children }: CardProps) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {count > 0 && <span className="badge">{count}</span>}
      <div className="card-body">{children}</div>
    </div>
  );
}

// ❷ type 写法——适合需要联合类型或交叉类型的场景
type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
} & {
  children: React.ReactNode; // 用 & 交叉类型追加属性
};

// ❸ 继承对比：interface 用 extends，type 用 & 交叉
interface BaseButtonProps {
  disabled?: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}

// interface 继承
interface PrimaryButtonProps extends BaseButtonProps {
  variant: 'primary' | 'danger';
}

// type 交叉——效果等价
type SecondaryButtonProps = BaseButtonProps & {
  variant: 'secondary' | 'ghost';
};

// ❹ 泛型组件：让组件接受任意类型的数据
interface ListProps<T> {
  items: T[];
  renderRow: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderRow, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderRow(item)}</li>
      ))}
    </ul>
  );
}

// 使用泛型组件
interface User {
  id: number;
  name: string;
  email: string;
}

function UserList() {
  const users: User[] = [
    { id: 1, name: '张三', email: 'zhang@example.com' },
    { id: 2, name: '李四', email: 'li@example.com' },
  ];

  return (
    <List
      items={users}
      renderRow={(user) => (
        <div>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
      )}
      keyExtractor={(user) => user.id}
    />
  );
}

export { Card, List, UserList };