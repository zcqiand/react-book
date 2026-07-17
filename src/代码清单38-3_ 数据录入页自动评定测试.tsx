import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { DataEntryPage } from '../DataEntryPage'

describe('DataEntryPage', () => {
  it('渲染既有检测项列表', async () => {
    renderWithProviders(<DataEntryPage receiptId="r-001" />)
    await waitFor(() => {
      expect(screen.getByText('检测项:抗压强度')).toBeInTheDocument()
      expect(screen.getByText('检测项:含水率')).toBeInTheDocument()
    })
  })

  it('点击添加检测项,弹出选择器', async () => {
    const user = userEvent.setup()
    renderWithProviders(<DataEntryPage receiptId="r-001" />)
    await user.click(screen.getByRole('button', { name: /添加检测项/ }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('自动评定按钮触发且成功后显示结论', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    renderWithProviders(<DataEntryPage receiptId="r-001" onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: /自动评定/ }))
    await waitFor(() => {
      expect(screen.getByText('合格')).toBeInTheDocument()
    })
    expect(onSubmit).toHaveBeenCalled()
  })
})