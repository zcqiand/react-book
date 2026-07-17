import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import { ContractList } from '../ContractList'

describe('ContractList', () => {
  it('渲染标题、表格列、加载态', async () => {
    renderWithProviders(<ContractList />)
    expect(screen.getByTestId('contract-skeleton')).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.getByText('合同编号')).toBeInTheDocument()
    })
  })

  it('keyword 搜索 + status 过滤', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContractList />)
    await user.type(screen.getByPlaceholderText('搜索合同'), 'C-001')
    await user.click(screen.getByRole('combobox', { name: /状态/ }))
    await user.click(screen.getByRole('option', { name: '执行中' }))
    expect(screen.getAllByRole('row')).toHaveLength(2)
  })

  it('点击行触发 onRowClick 进入详情', async () => {
    const onRowClick = vi.fn()
    renderWithProviders(<ContractList onRowClick={onRowClick} />)
    await waitFor(() => screen.getByText('C-001'))
    await userEvent.click(screen.getByText('C-001'))
    expect(onRowClick).toHaveBeenCalledWith(expect.objectContaining({ id: 'c-001' }))
  })
})