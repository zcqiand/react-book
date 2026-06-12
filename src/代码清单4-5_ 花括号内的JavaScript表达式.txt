function ExpressionDemo({ score }: { score: number }): JSX.Element {
  const label: string = "成绩等级";
  const grade: string = score >= 90 ? "优秀" : "继续加油";

  return (
    <div>
      <p>变量：{label}</p>
      <p>三元运算符：{grade}</p>
      <p>算术运算：{score * 2}分（双倍）</p>
      <p>函数调用：{score.toFixed(1)}分</p>
      <p>
        数组渲染：
        {["React", "Vue", "Angular"].map(
          (framework: string) => <span key={framework}>{framework} </span>
        )}
      </p>
    </div>
  );
}