function UserCard({ firstName, lastName, age }: UserCardProps) {
  interface UserCardProps {
    firstName: string;
    lastName: string;
    age: number;
  }

  //  过度优化：字符串拼接的开销远低于 useMemo 的检查开销
  const fullName = useMemo(() => `${firstName} ${lastName}`, [firstName, lastName]);

  //  过度优化：布尔运算本身就是瞬时的
  const isAdult = useMemo(() => age >= 18, [age]);

  //  过度优化：简单对象创建的成本可以忽略不计
  const addressInfo = useMemo(
    () => ({ city: '北京', district: '海淀区' }),
    []
  );

  return (
    <div className="p-4 border rounded">
      <h2 className="text-lg font-bold">{fullName}</h2>
      <p>{isAdult ? '成年人' : '未成年'}</p>
      <p>地址：{addressInfo.city} {addressInfo.district}</p>
    </div>
  );
}