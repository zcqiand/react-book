import { forwardRef, useContext } from 'react';
import { ThemeContext } from './theme';

interface UserCardProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

const UserCard = forwardRef<HTMLDivElement, UserCardProps>(
  ({ name, avatarUrl, size = 'md' }, ref) => {
    const theme = useContext(ThemeContext);
    return (
      <div ref={ref} className={`user-card user-card--${size} theme-${theme}`}>
        {avatarUrl && <img src={avatarUrl} alt={name} />}
        <span>{name}</span>
      </div>
    );
  }
);

//  React 19 中函数组件不再支持 defaultProps，这里要改
UserCard.defaultProps = {
  avatarUrl: '',
  size: 'md',
};

UserCard.displayName = 'UserCard';
export default UserCard;