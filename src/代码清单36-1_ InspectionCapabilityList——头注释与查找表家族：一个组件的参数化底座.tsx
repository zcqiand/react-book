// M06 检测能力 4 主表列表（specialty / object / parameter / standard）。
//
// 镜像 nextjs InspectionCapabilityPage.tsx 的多资源模式（react 仓无
// react-router useParams，用 prop `resource` 区分；page wrappers 负责传值）。
//
// 数据说明（orval inspection-dictionary tag，code 主键）：
//   - specialties/objects 列表支持 keyword（objects 另支持 inspectionSpecialtyCode）；
//   - parameters/standards 列表契约仅支持 keyword（+sourceType/status）——
//     专项/项目/标准三维筛选在客户端用 link 端点组合（object-parameter /
//     object-standard / specialty→objects→links）；
//   - 契约实体不带 junction 聚合列（parameterNames/standardCodes/objectNames），
//     旧展示列已移除（关联数据走 *LinkDialog / link 端点）。
//   - 计算方法 / 技术要求是复合主键独立页，不在本组件范围。

// ……（省略：import 区，见仓库原文 14-82 行）……

export type CapabilityResource = "specialties" | "objects" | "parameters" | "standards";

interface Props {
  resource: CapabilityResource;
}

// ……（省略：ListItem 行视图，见仓库原文 90-102 行）……

const TITLES: Record<CapabilityResource, string> = {
  specialties: "检测专项维护",
  objects: "检测项目维护",
  parameters: "检测参数维护",
  standards: "检测标准维护",
};

const HINTS: Record<CapabilityResource, string> = {
  specialties: "InspectionSpecialty 实体码表维护，机构检测能力字典根",
  objects: "InspectionObject 实体码表维护，按检测专项过滤；支持项目↔专项/参数关联",
  parameters: "InspectionParameter 实体码表维护，列表按专项/项目/标准过滤",
  standards: "InspectionStandard 实体码表维护（含状态：active/superseded/draft）",
};

const CREATE_LABELS: Record<CapabilityResource, string> = {
  specialties: "新建检测专项",
  objects: "新建检测项目",
  parameters: "新建检测参数",
  standards: "新建检测标准",
};

const FN_ID: Record<CapabilityResource, string> = {
  specialties: "M06.F01.I01",
  objects: "M06.F02.I01",
  parameters: "M06.F03.I01",
  standards: "M06.F04.I01",
};

// FN_CREATE / FN_DELETE 两张同款按钮级编号表、STANDARD_STATUS_CN 一张标准状态
// 翻译表（active 现行/superseded 被替代/draft 草案），此处省略（见仓库原文 132-152 行）。

// ……（省略：isOfficialRow 判定，见仓库原文 154-158 行）……