import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;    // 接收任意可渲染内容
}

function Card({ title, children }: CardProps) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

export default Card;