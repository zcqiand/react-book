// M08 — 应用下树形菜单 CRUD
// 应用切换器（lab/erp/crm）+ 默认必选中（lab-management）+ localStorage 记住
// v0.4.x：真树表格（可展开/收起）。后端返回扁平 Menu[]，前端按 parentId 自构树。
// 注意：n.children 不存在于 Menu 类型（后端契约只有 parentId）—— 旧代码误用顺手在这里修了。
// ……（省略：import 区，见仓库原文 6-49 行）……

  {
    name: "status",
    label: "状态",
    type: "select",
    required: true,
    defaultValue: "1",
    options: [
      { value: "1", label: "启用" },
      { value: "0", label: "停用" },
    ],
  },
];

// ……（省略：EDIT_FIELDS 与 MenuNode 接口，见仓库原文 88-94 行）……

function buildTree(menus: Menu[]): MenuNode[] {
  const byId = new Map<string, MenuNode>();
  for (const m of menus) byId.set(m.id, { menu: m, children: [], hasChildren: false });
  const roots: MenuNode[] = [];
  for (const m of menus) {
    const node = byId.get(m.id)!;
    if (m.parentId && byId.has(m.parentId)) {
      byId.get(m.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  for (const n of byId.values()) n.hasChildren = n.children.length > 0;
  const sortByOrder = (a: MenuNode, b: MenuNode) =>
    a.menu.sortOrder - b.menu.sortOrder || a.menu.title.localeCompare(b.menu.title);
  const recurse = (ns: MenuNode[]) => {
    ns.sort(sortByOrder);
    for (const n of ns) recurse(n.children);
  };
  recurse(roots);
  return roots;
}

function flattenTree(
  nodes: MenuNode[],
  expanded: Set<string>,
  depth: number,
  out: Array<Menu & { depth: number; hasChildren: boolean }>,
) {
  for (const n of nodes) {
    out.push({ ...n.menu, depth, hasChildren: n.hasChildren });
    if (n.hasChildren && expanded.has(n.menu.id)) {
      flattenTree(n.children, expanded, depth + 1, out);
    }
  }
}