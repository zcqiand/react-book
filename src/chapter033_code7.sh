# 替换 ReactDOM.render 为 createRoot
$ npx react-codemod@latest replace-reactdom-render

# 替换废弃的 hydrate 为 hydrateRoot
$ npx react-codemod@latest replace-hydrate

# 移除 class 组件中已废弃的旧生命周期
$ npx react-codemod@latest rename-unsafe-lifecycles