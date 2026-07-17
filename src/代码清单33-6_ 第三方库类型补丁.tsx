// src/types/third-party.d.ts
// 为尚未适配 @types/react@19 的库补充类型声明
declare module 'some-ui-library' {
  export interface ButtonProps {
    label: string;
    onClick: () => void;
    ref?: React.Ref<HTMLButtonElement>;
  }
  export function Button(props: ButtonProps): JSX.Element;
}