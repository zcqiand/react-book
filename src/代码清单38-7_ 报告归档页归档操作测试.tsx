import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { ReportArchivePage } from '../ReportArchivePage'

describe('ReportArchivePage', () => {
  it('签发时间列按 YYYY-MM-DD 格式渲染', async () => {
    renderWithProviders(<ReportArchivePage />)
    await waitFor(() => {
      expect(screen.getByText('2026-07-01')).toBeInTheDocument()
    })
  })

  it('归档页显示「归档后不可修改」提示', async () => {
    renderWithProviders(<ReportArchivePage />)
    expect(screen.getByText(/归档后不可修改/)).toBeInTheDocument()
  })

  it('批量归档按钮在多选后启用', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ReportArchivePage />)
    expect(screen.getByRole('button', { name: /批量归档/ })).toBeDisabled()
    await user.click(screen.getAllByRole('checkbox')[0])
    expect(screen.getByRole('button', { name: /批量归档/ })).toBeEnabled()
  })

  it('批量退回按钮对 admin 可见', async () => {
    renderWithProviders(<ReportArchivePage />, { role: 'admin' })
    await waitFor(() => screen.getByText('2026-07-01'))
    expect(screen.getByRole('button', { name: /批量退回/ })).toBeInTheDocument()
  })
})