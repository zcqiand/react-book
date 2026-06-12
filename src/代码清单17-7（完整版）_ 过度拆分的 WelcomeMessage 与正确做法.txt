// ===== 反例：过度拆分 =====
// 把一个 20 行的欢迎页拆成 4 个组件

function WelcomeTitle({ name }: { name: string }) {
  return <h1>欢迎，{name}</h1>;
}

function WelcomeSubtitle({ date }: { date: string }) {
  return <p>今天是 {date}</p>;
}

function WelcomeAction({ onLogout }: { onLogout: () => void }) {
  return <button onClick={onLogout}>退出登录</button>;
}

function WelcomeMessage({ name, date, onLogout }: {
  name: string;
  date: string;
  onLogout: () => void;
}) {
  return (
    <div>
      <WelcomeTitle name={name} />
      <WelcomeSubtitle date={date} />
      <WelcomeAction onLogout={onLogout} />
    </div>
  );
}

// ===== 正确做法：20 行的组件不需要拆分 =====
function WelcomeMessage({ name, date, onLogout }: {
  name: string;
  date: string;
  onLogout: () => void;
}) {
  return (
    <div>
      <h1>欢迎，{name}</h1>
      <p>今天是 {date}</p>
      <button onClick={onLogout}>退出登录</button>
    </div>
  );
}