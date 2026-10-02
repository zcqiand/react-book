/** 型号/规格/等级/牌号 通用行结构（4 个 InspectionModel/Spec/Grade/Brand 同构，code 为主键）。 */
type CatalogRow = InspectionModel | InspectionSpec | InspectionGrade | InspectionBrand;

/** 码表资源端点（与页路由一一对应；data-testid `${endpoint}-list` 依赖这些字面量）。 */
type CatalogEndpoint = "/models" | "/specifications" | "/grades" | "/brands";

interface CatalogResource {
  list(params: {
    page?: number;
    pageSize?: number;
    inspectionObjectCode?: string;
  }): Promise<AxiosResponse<{ items: CatalogRow[] }>>;
  create(req: CreateCatalogEntryRequest): Promise<AxiosResponse<CatalogRow>>;
  update(
    code: string,
    req: UpdateCatalogEntryRequest,
  ): Promise<AxiosResponse<CatalogRow>>;
  remove(code: string): Promise<AxiosResponse<void>>;
}

const CATALOG_RESOURCE: Record<CatalogEndpoint, CatalogResource> = {
  "/models": {
    list: catalogListModels,
    create: catalogCreateModel,
    update: catalogUpdateModel,
    remove: catalogDeleteModel,
  },
  // "/specifications" "/grades" "/brands" 三组映射同构（各自对应 catalogListSpecs /
  // catalogListGrades / catalogListBrands 等 orval 具名函数），此处省略，见仓库原文 74-91 行。
};

interface Props {
  /** 码表资源端点：/models /specifications /grades /brands */
  endpoint: CatalogEndpoint;
  title: string;
  hint?: string;
  /** 功能 ID（用于 data-fn 入口标记），格式 Mxx.Fyy.Izz */
  dataFn?: string;
  /** 新建按钮 data-fn */
  createDataFn?: string;
  /** 编辑按钮 data-fn */
  editDataFn?: string;
  /** 删除按钮 data-fn */
  deleteDataFn?: string;
}

// ……（省略：组件状态、检测项目树加载与 CRUD 处理函数，见仓库原文 109-272 行）……

  // 拖拽结束时：交换前端顺序 + 并行 PUT 所有受影响项的 sortOrder（code 寻址）
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = list.findIndex((i) => i.code === active.id);
    const newIndex = list.findIndex((i) => i.code === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    const next = arrayMove(list, oldIndex, newIndex);
    setList(next); // 立即反馈
    try {
      await Promise.all(
        next.map((item, idx) =>
          resource.update(item.code, { sortOrder: (idx + 1) * 10 }),
        ),
      );
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data
        ?.message;
      setError(msg ?? "排序保存失败");
      // 失败时回滚到服务端顺序
      await fetchList();
    }
  };