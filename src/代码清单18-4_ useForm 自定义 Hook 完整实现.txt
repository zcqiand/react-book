// src/hooks/useForm.ts
// 通用的表单管理 Hook：值管理 + 验证 + touched 追踪
// 设计目标：任何表单都可以用同一套 Hook，只需传入初始值和验证函数

import { useState, useCallback, useRef, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';

// Hook 的配置参数类型
interface UseFormConfig<T extends Record<string, string>> {
  initialValues: T;
  validate: (values: T) => Partial<Record<keyof T, string>>;
}

// Hook 的返回值类型
interface UseFormReturn<T extends Record<string, string>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleBlur: (e: FocusEvent<HTMLInputElement>) => void;
  handleSubmit: (onSubmit: (values: T) => void) => (e: FormEvent) => void;
}

function useForm<T extends Record<string, string>>({
  initialValues,
  validate,
}: UseFormConfig<T>): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  // 用 ref 追踪最新值，避免 handleSubmit 闭包中读取过期快照
  const valuesRef = useRef(values);
  valuesRef.current = values;

  // 通用 handleChange：通过 input 的 name 属性更新对应字段
  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget;
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  // handleBlur：记录用户触碰过哪些字段
  // 只有 touched 过的字段才显示验证错误，避免一进页面就满屏红字
  const handleBlur = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      const { name } = e.currentTarget;
      setTouched((prev) => ({ ...prev, [name]: true }));

      // 失焦时用当前值做一次验证，给用户即时反馈
      setValues((current) => {
        const fieldErrors = validate(current);
        setErrors(fieldErrors);
        return current;
      });
    },
    [validate]
  );

  // handleSubmit：高阶函数，返回事件处理函数
  // 这样设计是因为 onSubmit 回调由调用方决定，Hook 不关心提交逻辑
  const handleSubmit = useCallback(
    (onSubmit: (values: T) => void) =>
      (e: FormEvent) => {
        e.preventDefault();

        const currentValues = valuesRef.current;

        // 提交时标记所有字段为 touched，让所有错误都显示出来
        const allTouched: Partial<Record<keyof T, boolean>> = {};
        for (const key of Object.keys(currentValues) as Array<keyof T>) {
          allTouched[key] = true;
        }
        setTouched(allTouched);

        // 验证全部字段
        const validationErrors = validate(currentValues);
        setErrors(validationErrors);

        // 没有错误才执行回调
        if (Object.keys(validationErrors).length === 0) {
          onSubmit(currentValues);
        }
      },
    [validate]
  );

  return { values, errors, touched, handleChange, handleBlur, handleSubmit };
}

export default useForm;