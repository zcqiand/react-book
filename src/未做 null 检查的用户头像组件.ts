function UserAvatar({ user }: { user: UserProfile | null }) {
  return <img src={user.avatarUrl} alt={user.name} />;
}