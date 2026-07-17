
// 字典类型枚举
type DictKind = 'model' | 'specification' | 'grade' | 'brand'

// 路由参数决定当前页是哪种字典
const { kind } = useParams<{ kind: DictKind }>()

// 不同字典的 endpoint 不同
const endpoint = `/${kind}s`   // /models, /specifications, /grades, /brands

// 列表、新建、编辑、删除逻辑完全复用
const fetchData = async () => {
  const res = await apiClient.get<{ items: DictItem[] }>(endpoint)
  setList(res.data.items)
}