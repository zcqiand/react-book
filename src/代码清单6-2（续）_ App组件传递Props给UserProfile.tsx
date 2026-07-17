// src/App.tsx
import UserProfile from './components/UserProfile';

function App() {
  return (
    <UserProfile
      name="张三"
      age={28}
      isActive={true}
      address={{ city: '北京', district: '海淀区' }}
    />
  );
}

export default App;