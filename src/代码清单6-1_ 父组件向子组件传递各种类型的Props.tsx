// src/components/UserProfile.tsx
interface UserProfileProps {
  name: string;
  age: number;
  isActive: boolean;
  address: {
    city: string;
    district: string;
  };
}

function UserProfile({ name, age, isActive, address }: UserProfileProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>年龄：{age}</p>
      <p>状态：{isActive ? '在线' : '离线'}</p>
      <p>地区：{address.city} {address.district}</p>
    </div>
  );
}

export default UserProfile;