'use client';

import { useState } from "react";

interface CounterProps {
  initialValue: number;
  label: string;
}

export default function Counter({ initialValue, label }: CounterProps) {
  const [count, setCount] = useState(initialValue);

  return (
    <div>
      <p>
        {label}: {count}
      </p>
      <button onClick={() => setCount((prev) => prev + 1)}>加1</button>
      <button onClick={() => setCount((prev) => prev - 1)}>减1</button>
    </div>
  );
}