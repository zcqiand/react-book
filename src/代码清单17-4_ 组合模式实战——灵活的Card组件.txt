import { ReactNode } from 'react';

interface CardProps {
  title: string;
  extra?: ReactNode;     // 具名插槽：标题栏右侧操作区
  footer?: ReactNode;    // 具名插槽：底部操作区
  children: ReactNode;   // 卡片正文内容
}

function Card({ title, extra, footer, children }: CardProps) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{title}</h3>
        {extra && <div className="card-extra">{extra}</div>}
      </div>
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

// 使用示例：不同场景的卡片
function Dashboard() {
  return (
    <div className="dashboard">
      {/* 用户统计卡片：有 extra 和 footer */}
      <Card
        title="用户统计"
        extra={<button>导出</button>}
        footer={<a href="/users">查看全部</a>}
      >
        <p>当前用户数：1,234</p>
        <p>本周新增：56</p>
      </Card>

      {/* 简单通知卡片：没有 extra 和 footer */}
      <Card title="系统通知">
        <p>暂无新通知</p>
      </Card>
    </div>
  );
}

export { Card, Dashboard };