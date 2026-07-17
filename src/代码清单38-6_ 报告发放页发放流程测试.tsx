import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { ReportIssuePage } from '../ReportIssuePage'

describe('ReportIssuePage', () => {
  it('页面标题为「报告发放」', async () => {
    renderWithProviders(<ReportIssuePage />)
    expect(screen.getByRole('heading', { name: '报告发放' })).toBeInTheDocument()
  })

  it('报告类别列正确渲染', async () => {
    renderWithProviders(<ReportIssuePage />)
    await waitFor(() => expect(screen.getByText('类别')).toBeInTheDocument())
  })

  it('单个发放调用 submit action', async () => {
    const submit = vi.fn()
    const user = userEvent.setup()
    renderWithProviders(<ReportIssuePage onSubmit={submit} />)
    await waitFor(() => screen.getByRole('button', { name: /发放/ }))
    await user.click(screen.getAllByRole('button', { name: /发放/ })[0])
    expect(submit).toHaveBeenCalledWith(expect.objectContaining({ id: expect.any(String) }))
  })

  it('批量发放按钮仅在多选时启用', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ReportIssuePage />)
    expect(screen.getByRole('button', { name: /批量发放/ })).toBeDisabled()
    await user.click(screen.getAllByRole('checkbox')[0])
    await user.click(screen.getAllByRole('checkbox')[1])
    expect(screen.getByRole('button', { name: /批量发放/ })).toBeEnabled()
  })
})