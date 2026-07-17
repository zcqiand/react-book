function Header(): JSX.Element {
  return (
    <header className="header">
      <h1>我的应用</h1>
    </header>
  );
}

function Content(): JSX.Element {
  return (
    <main className="content">
      <p>这是主要内容区域</p>
    </main>
  );
}

function Footer(): JSX.Element {
  return (
    <footer className="footer">
      <p>版权所有 2026</p>
    </footer>
  );
}

function App(): JSX.Element {
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;