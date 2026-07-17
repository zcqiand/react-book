const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try {
      await login(form)            // 调用 authStore.login -> msw jwt
      navigate('/dashboard', { replace: true })
    } catch (err: any) {
      setError(err?.message ?? '登录失败')
    } finally { setLoading(false) }
  }
  return <form onSubmit={handleSubmit}>{/* username/password/error UI */}</form>
}