// 递归渲染：缩进 + 展开图标 + hover 操作按钮 + root 隐藏删除
function TreeNode({ node, depth, expandedSet, onToggle, onAddChild, onEdit, onDelete, onSelect }: {
  node: OrgNode; depth: number; expandedSet: Set<string>;
  onToggle: (id: string) => void; onAddChild: (parentId: string) => void;
  onEdit: (node: OrgNode) => void; onDelete: (node: OrgNode) => void;
  onSelect?: (node: OrgNode) => void;
}) {
  const hasChildren = !!node.children?.length;
  const isExpanded = expandedSet.has(node.id);
  return (
    <li>
      <div className="flex items-center gap-1 py-1 px-2 hover:bg-gray-100 rounded group"
           style={{ paddingLeft: `${depth * 20 + 8}px` }}>
        {hasChildren ? (
          <span onClick={(e) => { e.stopPropagation(); onToggle(node.id); }}>
            {isExpanded ? "▼" : "▶"}
          </span>
        ) : <span className="w-3" />}
        <span onClick={() => { if (hasChildren) onToggle(node.id); onSelect?.(node); }}>
          {node.name}
        </span>
        <span className="hidden group-hover:inline-flex gap-1 text-xs">
          <button onClick={(e) => { e.stopPropagation(); onAddChild(node.id); }}>+子部门</button>
          <button onClick={(e) => { e.stopPropagation(); onEdit(node); }}>编辑</button>
          {node.id !== "org-root" && (
            <button onClick={(e) => { e.stopPropagation(); onDelete(node); }}>删除</button>
          )}
        </span>
      </div>
      {hasChildren && isExpanded && (
        <ul>{node.children!.map((c) => <TreeNode key={c.id} node={c} depth={depth + 1} {...{expandedSet, onToggle, onAddChild, onEdit, onDelete, onSelect}} />)}</ul>
      )}
    </li>
  );
}