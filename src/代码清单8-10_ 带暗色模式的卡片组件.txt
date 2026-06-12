// src/components/Card.tsx
interface CardProps {
  title: string;
  description: string;
  avatarSrc?: string;
}

function Card({ title, description, avatarSrc }: CardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md dark:shadow-slate-900/50">
      {/* 头像区域 */}
      <div className="h-12 w-12 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white font-semibold">
        {avatarSrc ? (
          <img src={avatarSrc} alt={title} className="h-full w-full rounded-full object-cover" />
        ) : (
          <span>{title.charAt(0)}</span>
        )}
      </div>

      {/* 文字区域 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
      </div>
    </div>
  );
}

export default Card;