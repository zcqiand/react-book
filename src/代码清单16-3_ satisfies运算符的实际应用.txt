// ❶ 不加 satisfies：theme 被推断为 string，丢失了字面量类型
const configLoose: AppConfig = {
  theme: 'dark',  // TypeScript 推断为 string
  lang: 'zh',     // TypeScript 推断为 string
  maxRetries: 3,  // TypeScript 推断为 number
};

// ❷ 用 satisfies：类型检查通过，但保留字面量推断
interface AppConfig {
  theme: string;
  lang: string;
  maxRetries: number;
}

const config = {
  theme: 'dark',
  lang: 'zh',
  maxRetries: 3,
} satisfies AppConfig;

// config.theme 的类型仍然是 'dark'（字面量），不是 string
// 这意味着你可以在 switch 语句中获得穷尽检查
type Theme = typeof config.theme; // 类型是 'dark'，不是 string

// ❸ 实际场景：组件 Props 的 satisfies 检查
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
}

// 用 satisfies 确保 defaultProps 符合 ButtonProps，同时保留精确推断
const defaultProps = {
  variant: 'primary',
  size: 'md',
  disabled: false,
} satisfies Partial<ButtonProps>;

// ❹ satisfies vs as 的关键区别
const configAs = {
  theme: 'dark' as const,
  lang: 'zh' as const,
} as AppConfig;
// as 是类型断言——「相信我，它就是这个类型」，不检查
// 你可以写 as AppConfig 然后里面少一个字段，TypeScript 也不会报错

const configSatisfies = {
  theme: 'dark',
  lang: 'zh',
} satisfies AppConfig;
// satisfies 是类型检查——「请确认它符合这个类型，但保留它自己的精确类型」
// 如果少一个字段，TypeScript 立刻报错

export { config, defaultProps, configAs, configSatisfies };