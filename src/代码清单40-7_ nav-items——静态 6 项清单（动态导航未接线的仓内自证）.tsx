// 侧边栏导航数据源：一级 = 功能模块（M 级），二级 = 功能（F 级）。
// ……（省略：锚点文件与纯数据模块说明，见仓库原文 2-6 行）……
// M01 用户管理：whoami 已接线顶栏徽标（app-shell），无独立控制台路由，不进 nav；
// M00.F04 角色权限挂角色下钻路由（/roles/:rid/menus），非 nav 直达页。
import type { ReactNode } from "react";
import { Building2, Users, Shield, Boxes, FolderTree } from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  group: string;
  icon: ReactNode;
  /** data-fn M-ID for L5 alignment */
  fnId?: string;
}

export function buildNavItems(tenantForNav: string): NavItem[] {
  return [
    // M00 租户管理（模块）
    {
      to: "/tenants",
      label: "租户维护",
      group: "租户管理",
      icon: <Building2 className="h-4 w-4" />,
      fnId: "M00.F01.I01",
    },
    // M00.F05 租户应用（用户裁定 2026-09-11：顺序紧随租户维护）
    {
      to: `/tenants/${tenantForNav}/applications`,
      label: "租户应用",
      group: "租户管理",
      icon: <Boxes className="h-4 w-4" />,
      fnId: "M00.F05.I01",
    },
    {
      to: `/tenants/${tenantForNav}/members`,
      label: "租户成员",
      group: "租户管理",
      icon: <Users className="h-4 w-4" />,
      fnId: "M00.F02.I01",
    },
    {
      to: `/tenants/${tenantForNav}/roles`,
      label: "租户角色",
      group: "租户管理",
      icon: <Shield className="h-4 w-4" />,
      fnId: "M00.F03.I01",
    },
    // M04 应用管理（模块）
    {
      to: "/admin/clients",
      label: "应用维护",
      group: "应用管理",
      icon: <Boxes className="h-4 w-4" />,
      fnId: "M04.F01.I01",
    },
    {
      to: "/admin/clients/lab-management/menus",
      label: "菜单管理",
      group: "应用管理",
      icon: <FolderTree className="h-4 w-4" />,
      fnId: "M04.F04.I01",
    },
  ];
}