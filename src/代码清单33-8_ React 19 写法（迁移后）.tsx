import { use } from 'react';
import { ThemeContext } from './theme';

interface UserCardProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  ref?: React.Ref<HTMLDivElement>;
}

function UserCard({
  name,
  avatarUrl = '',   //  原 defaultProps.size/avatarUrl 收敛成默认值
  size = 'md',
  ref,
}: UserCardProps) {
  const theme = use(ThemeContext);   //  use() 等价 useContext
  return (
    <div ref={ref} className={`user-card user-card--${size} theme-${theme}`}>
      {avatarUrl && <img src={avatarUrl} alt={name} />}
      <span>{name}</span>
    </div>
  );
}

export default UserCard;