import { screen, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { ReportReviewPage } from '../ReportReviewPage'

describe('ReportReviewPage 权限可见性', () => {
  it('报告列表渲染类别列与结论列', async () => {
    renderWithProviders(<ReportReviewPage />, { role: 'admin' })
    await waitFor(() => {
      expect(screen.getByText('类别')).toBeInTheDocument()
      expect(screen.getByText('结论')).toBeInTheDocument()
    })
  })

  it('admin 角色看到「通过/拒绝」按钮', async () => {
    renderWithProviders(<ReportReviewPage />, { role: 'admin' })
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /通过/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /拒绝/ })).toBeInTheDocument()
    })
  })

  it('technician 角色看不到「通过/拒绝」按钮', async () => {
    renderWithProviders(<ReportReviewPage />, { role: 'technician' })
    await waitFor(() => screen.getByText('类别'))
    expect(screen.queryByRole('button', { name: /通过/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /拒绝/ })).not.toBeInTheDocument()
  })

  it('「我提交的」区块显示撤回按钮', async () => {
    renderWithProviders(<ReportReviewPage />, { role: 'technician' })
    await waitFor(() => screen.getByText(/我提交的/))
    expect(screen.getByRole('button', { name: /撤回/ })).toBeInTheDocument()
  })
})