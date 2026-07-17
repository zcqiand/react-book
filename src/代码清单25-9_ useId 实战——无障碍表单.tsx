import { useId } from 'react';

function FormField() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>邮箱：</label>
      <input id={id} type="email" />
    </>
  );
}