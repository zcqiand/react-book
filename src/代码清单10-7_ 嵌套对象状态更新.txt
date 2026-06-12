// src/components/AddressEditor.tsx
import { useState } from 'react';

interface Address {
  city: string;
  district: string;
}

interface UserWithAddress {
  name: string;
  address: Address;
}

function AddressEditor() {
  const [user, setUser] = useState<UserWithAddress>({
    name: '张三',
    address: {
      city: '北京',
      district: '海淀区',
    },
  });

  // 更新嵌套对象时，需要每一层都创建新对象
  function updateDistrict(newDistrict: string) {
    setUser(prev => ({
      ...prev,
      address: {
        ...prev.address,
        district: newDistrict,
      },
    }));
  }

  return (
    <div>
      <p>姓名：{user.name}</p>
      <p>城市：{user.address.city}</p>
      <p>区县：{user.address.district}</p>
      <input
        value={user.address.district}
        onChange={(e) => updateDistrict(e.target.value)}
        placeholder="修改区县"
      />
    </div>
  );
}

export default AddressEditor;