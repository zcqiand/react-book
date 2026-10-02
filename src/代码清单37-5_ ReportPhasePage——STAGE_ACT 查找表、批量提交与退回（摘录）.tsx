// M03.F05/F06/F07/F08 报告审核/批准/发放/归档 4 阶段页 — 流程线第四至第七环节。
//
// react 仓镜像要点：
//   - M03 全 act 模式（ADR-0035）：按页面 stage 调对应 act 端点——
//     review → POST /api/receipts/review/act；approval → approve/act；
//     issuance → issuance/act；archived → archived/act
//   - 「退回」= action=return，批次回退一阶；submit={submitLabel}= action=submit
//   - 报告发放阶段（F07）额外在提交后生成报告编号（后端 act 语义已含，此处只显示）

type PhaseStage = "review" | "approval" | "issuance" | "archived";

/** stage → 该阶段的 act 端点函数（M03 全 act 模式） */
const STAGE_ACT: Record<
  PhaseStage,
  (req: FlowActionRequest) => Promise<AxiosResponse<FlowActionResult[]>>
> = {
  review: receiptsActFlowReview,
  approval: receiptsActFlowApprove,
  issuance: receiptsActFlowIssuance,
  archived: receiptsActFlowArchived,
};

  async function batchSubmit() {
    if (selected.size === 0) {
      toast.error("请先选择接样单");
      return;
    }
    setSubmitting(true);
    try {
      const res = await STAGE_ACT[stage]({
        ids: Array.from(selected),
        action: "submit",
        operator: "current-user",
      });
      const failed = (res.data ?? []).filter((r) => !r.ok);
      if (failed.length === 0) {
        toast.success(`${submitLabel}完成（${selected.size} 单）`);
      } else {
        toast.error(`${failed.length} 单处理失败：${failed[0]?.message ?? ""}`);
      }
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReturn() {
    if (!returnTarget) return;
    setSubmitting(true);
    try {
      await STAGE_ACT[stage]({
        ids: [returnTarget.id],
        action: "return",
        operator: "current-user",
        reason: returnReason.trim() || undefined,
      });
      toast.success("已退回");
      setReturnTarget(null);
      setReturnReason("");
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

// ……（省略：load（flowStatus: stage 过滤）、勾选 Set 管理、队列表格
// （「检测结果」列翻译 pass→合格/fail→不合格）、退回弹窗（标题
// 「退回 — {委托书编号}」，描述动态显示上一阶段中文名，退回原因
// placeholder「如：数据待补正」，确认按钮「确认退回」），
// 见仓库原文 59-125、174-338 行）……