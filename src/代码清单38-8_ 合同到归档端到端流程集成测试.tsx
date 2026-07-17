import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { renderWithProviders, loginAs } from '@/test/utils'
import { ContractList } from '@/features/contracts/ContractList'
import { ReceiptList } from '@/features/receipts/ReceiptList'
import { DataEntryPage } from '@/features/data-entry/DataEntryPage'
import { ReportReviewPage } from '@/features/reports/ReportReviewPage'
import { ReportApprovePage } from '@/features/reports/ReportApprovePage'
import { ReportIssuePage } from '@/features/reports/ReportIssuePage'
import { ReportArchivePage } from '@/features/reports/ReportArchivePage'

describe('合同到归档端到端流程', () => {
  it('登录后依次走完 7 个业务页', async () => {
    const user = userEvent.setup()
    await loginAs('admin')
    renderWithProviders(<ContractList />)
    await waitFor(() => screen.getByText('合同编号'))
    renderWithProviders(<ReceiptList />)
    await waitFor(() => screen.getByText('登记'))
    renderWithProviders(<DataEntryPage receiptId="r-001" />)
    await user.click(await screen.findByRole('button', { name: /自动评定/ }))
    await waitFor(() => screen.getByText('合格'))
    renderWithProviders(<ReportReviewPage />)
    await waitFor(() => screen.getByText('结论'))
    renderWithProviders(<ReportApprovePage />)
    await user.click(screen.getAllByRole('checkbox')[0])
    await user.click(screen.getByRole('button', { name: /批量批准/ }))
    renderWithProviders(<ReportIssuePage />)
    await waitFor(() => screen.getByRole('heading', { name: '报告发放' }))
    renderWithProviders(<ReportArchivePage />)
    expect(await screen.findByText(/归档后不可修改/)).toBeInTheDocument()
  })
})