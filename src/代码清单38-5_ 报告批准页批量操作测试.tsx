import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { ReportApprovePage } from '../ReportApprovePage'

describe('ReportApprovePage', () => {
  it('未勾选时批量批准按钮禁用', async () => {
    renderWithProviders(<ReportApprovePage />)
    await waitFor(() => screen.getByText('类别'))
    expect(screen.getByRole('button', { name: /批量批准/ })).toBeDisabled()
  })

  it('勾选后批量批准启用,批量退回可见', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ReportApprovePage />)
    await user.click(screen.getAllByRole('checkbox')[0])
    expect(screen.getByRole('button', { name: /批量批准/ })).toBeEnabled()
    expect(screen.getByRole('button', { name: /批量退回/ })).toBeInTheDocument()
  })

  it('提交后展示「已进入发放阶段」提示', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ReportApprovePage />)
    await user.click(screen.getAllByRole('checkbox')[0])
    await user.click(screen.getByRole('button', { name: /批量批准/ }))
    expect(await screen.findByText(/已进入发放阶段/)).toBeInTheDocument()
  })
})