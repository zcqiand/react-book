<input
  data-fn="M06.F06.I05"
  type="range"
  min={0}
  max={100}
  value={config.riskScoreThreshold}
  onChange={(e) =>
    setConfig({ ...config, riskScoreThreshold: Number(e.target.value) })
  }
  onMouseUp={() => update({ riskScoreThreshold: config.riskScoreThreshold })}
  className="w-full"
/>