//  React 18 写法（React 19 中已移除）
import { hydrate } from 'react-dom';
hydrate(<App />, document.getElementById('root'));

//  React 19 写法
import { hydrateRoot } from 'react-dom/client';
hydrateRoot(document.getElementById('root')!, <App />);