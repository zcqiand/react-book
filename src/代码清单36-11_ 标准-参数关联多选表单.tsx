
const [selectedParamCodes, setSelectedParamCodes] = useState<string[]>([])
const [allParams, setAllParams] = useState<TestParameter[]>([])

useEffect(() => {
  apiClient.get<{ items: TestParameter[] }>('/test-parameters')
    .then(res => setAllParams(res.data.items))
}, [])

const toggleParam = (code: string) => {
  setSelectedParamCodes(prev =>
    prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
  )
}

const handleSubmit = async (values: TestStandardFormValues) => {
  await apiClient.post('/test-standards', { ...values, paramCodes: selectedParamCodes })
}