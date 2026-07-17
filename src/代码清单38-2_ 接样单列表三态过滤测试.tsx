import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { ReceiptList } from '../ReceiptList'

describe('ReceiptList', () => {
  it('三态过滤器切换(待办/进行中/已完成)', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ReceiptList />)
    await waitFor(() => screen.getByText('待办'))
    await user.click(screen.getByRole('tab', { name: '进行中' }))
    expect(screen.getByText('检测中')).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: '已完成' }))
    expect(screen.getByText('已签发')).toBeInTheDocument()
  })

  it('阶段标签正确渲染(登记/检测中/审核中/已签发)', async () => {
    renderWithProviders(<ReceiptList />)
    await waitFor(() => {
      expect(screen.getByText('登记')).toBeInTheDocument()
      expect(screen.getByText('审核中')).toBeInTheDocument()
    })
  })

  it('列表为空时显示空状态', async () => {
    renderWithProviders(<ReceiptList filter="completed" />)
    await waitFor(() => {
      expect(screen.getByText(/暂无已完成的接样单/)).toBeInTheDocument()
    })
  })
})