// src/components/AdvancedCounter.tsx
import { useState } from 'react';

interface CounterState {
  count: number;
  step: number;
}

function AdvancedCounter() {
  const [state, setState] = useState<CounterState>({
    count: 0,
    step: 1,
  });

  // ❶ 错误示范：连续调用时用直接赋值
  function handleBrokenIncrement() {
    setState({ count: state.count + state.step });  // 错误：依赖外部 state
    setState({ count: state.count + state.step });  // 错误：还是基于旧值
  }

  // ❷ 正确做法：用函数式更新
  function handleCorrectIncrement() {
    setState(prev => ({
      ...prev,
      count: prev.count + prev.step,
    }));
    setState(prev => ({
      ...prev,
      count: prev.count + prev.step,
    }));
    setState(prev => ({
      ...prev,
      count: prev.count + prev.step,
    }));
  }

  // ❸ 修改步长
  function handleStepChange(newStep: number) {
    setState(prev => ({
      ...prev,
      step: newStep,
    }));
  }

  // ❹ 重置计数器
  function handleReset() {
    setState({ count: 0, step: 1 });
  }

  return (
    <div className="p-4 border rounded">
      <h2>高级计数器</h2>
      <p className="text-2xl font-bold">当前计数：{state.count}</p>
      <p>步长：{state.step}</p>

      <div className="flex gap-2 mt-4">
        <button
          onClick={handleBrokenIncrement}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          错误方式（连续加三次）
        </button>
        <button
          onClick={handleCorrectIncrement}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          正确方式（连续加三次）
        </button>
      </div>

      <div className="flex gap-2 mt-4">
        <button onClick={() => handleStepChange(1)} disabled={state.step === 1}>
          步长 1
        </button>
        <button onClick={() => handleStepChange(5)} disabled={state.step === 5}>
          步长 5
        </button>
        <button onClick={() => handleStepChange(10)} disabled={state.step === 10}>
          步长 10
        </button>
        <button onClick={handleReset}>重置</button>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>点击"错误方式"：计数只加 1（因为两次都基于 count=0 计算）</p>
        <p>点击"正确方式"：计数加 3×步长（每次基于最新值计算）</p>
      </div>
    </div>
  );
}

export default AdvancedCounter;