// 导出 CSV：BOM 防 Excel 乱码 + createObjectURL + a.click + revoke 清理
const ACTION_LABELS: Record<AuditAction, string> = {
  login: "登录", logout: "登出", create: "新建", update: "更新",
  delete: "删除", permission_change: "权限变更",
};

// CSV 字段转义：双引号包裹 + 内部双引号写两次（RFC 4180 标准）
function toCsvLine(log: AuditLog): string {
  const vals = [log.timestamp, ACTION_LABELS[log.action] ?? log.action,
                log.operator, log.ip, log.detail, log.resource, log.resourceId];
  return vals.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",");
}

const handleExportCsv = () => {
  if (list.length === 0) return;
  const header = "时间,操作类型,操作人,IP,详情,资源类型,资源ID";
  const rows = list.map(toCsvLine).join("\n");
  const bom = "﻿";   // ﻿：Excel 打开 UTF-8 CSV 不加 BOM 会中文乱码
  const blob = new Blob([bom + header + "\n" + rows], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `audit-log-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);  // 释放对象 URL，避免内存泄漏
};