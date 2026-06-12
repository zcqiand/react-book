import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,     ← 检查 Hook 调用规则
      'react-refresh': reactRefresh,  ← 检查组件导出是否支持 HMR
    },
    rules: {
      // react-hooks 插件的核心规则：
      // ❶ 确保 Hook 在组件顶层调用（不能在条件语句、循环中调用）
      // ❷ 确保 Hook 的依赖数组完整
      ...reactHooks.configs.recommended.rules,

      // react-refresh 角色规则：
      // ❸ 警告：一个文件导出多个组件时 HMR 可能失效
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
)