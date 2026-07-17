// src/StateVsRefExperiment.tsx
import { useState, useRef, useEffect } from 'react';

function StateVsRefExperiment() {
  // state：会触发重渲染
  const [stateCount, setStateCount] = useState(0);
  // ref：不触发重渲染
  const refCount = useRef(0);
  // ref：存储上一次渲染时的 state 值
  const prevStateCountRef = useRef(0);

  // ❶ 每次渲染后更新 prevStateCountRef
  prevStateCountRef.current = stateCount;

  function handleStateIncrement() {
    setStateCount(c => c + 1);
    // ref 同步更新，不需要重新渲染
    refCount.current = refCount.current + 1;
  }

  return (
    <div className="p-4 border rounded">
      <h3 className="font-bold mb-2">state vs ref 对比</h3>
      <table className="w-full text-left mb-4">
        <thead>
          <tr>
            <th className="border px-2 py-1">指标</th>
            <th className="border px-2 py-1">state</th>
            <th className="border px-2 py-1">ref</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-2 py-1">当前值</td>
            <td className="border px-2 py-1">{stateCount}</td>
            <td className="border px-2 py-1">{refCount.current}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1">上次值</td>
            <td className="border px-2 py-1">{prevStateCountRef.current}</td>
            <td className="border px-2 py-1">（ref 同步更新，无"上次"概念）</td>
          </tr>
          <tr>
            <td className="border px-2 py-1">更新后触发重渲染</td>
            <td className="border px-2 py-1">是</td>
            <td className="border px-2 py-1">否</td>
          </tr>
        </tbody>
      </table>
      <button
        onClick={handleStateIncrement}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        点击 +1（同时更新 state 和 ref）
      </button>
      <p className="mt-2 text-sm text-gray-600">
        注意：ref 的值在按钮点击时不会更新显示，只有当 state 触发重渲染后才会看到变化。
      </p>
    </div>
  );
}

export default StateVsRefExperiment;