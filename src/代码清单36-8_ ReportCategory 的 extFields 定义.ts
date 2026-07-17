
ReportCategory = {
  code: 'steel',
  name: '钢材',
  extFields: [
    { key: 'tensileStrength', label: '抗拉强度', type: 'number', unit: 'MPa' },
    { key: 'yieldStrength', label: '屈服强度', type: 'number', unit: 'MPa' },
    { key: 'elongation', label: '断后伸长率', type: 'number', unit: '%' },
  ],
}

ReportCategory = {
  code: 'cement',
  name: '水泥',
  extFields: [
    { key: 'fineness', label: '细度', type: 'number', unit: '%' },
    { key: 'settingTime', label: '凝结时间', type: 'number', unit: 'min' },
    { key: 'stability', label: '安定性', type: 'enum', options: ['合格', '不合格'] },
  ],
}