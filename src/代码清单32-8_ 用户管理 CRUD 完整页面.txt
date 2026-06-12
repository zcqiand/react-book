// src/pages/UserManagementPage.tsx

import { useState, useEffect, useCallback } from 'react';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  type User,
  type CreateUserRequest,
  type UpdateUserRequest,
} from '../api/users';

interface PageState {
  page: number;
  size: number;
}

function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [pagination, setPagination] = useState<PageState>({
    page: 0,
    size: 10,
  });

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getUsers(pagination.page, pagination.size);
      setUsers(result.content);
      setTotalPages(result.totalPages);
      setTotalElements(result.totalElements);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载用户列表失败');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.size]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  async function handleCreate(data: CreateUserRequest) {
    setSubmitting(true);
    try {
      await createUser(data);
      setShowCreateForm(false);
      fetchUsers();
    } catch (err) {
      alert(err instanceof Error ? err.message : '创建失败');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdate(id: number, data: UpdateUserRequest) {
    setSubmitting(true);
    try {
      await updateUser(id, data);
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      alert(err instanceof Error ? err.message : '更新失败');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm('确定要删除此用户吗？')) return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      alert(err instanceof Error ? err.message : '删除失败');
    }
  }

  function handlePageChange(newPage: number) {
    setPagination((prev) => ({ ...prev, page: newPage }));
  }

  if (loading && users.length === 0) {
    return <p style={{ padding: '2rem', textAlign: 'center' }}>加载中...</p>;
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: '#dc2626' }}>{error}</p>
        <button
          onClick={fetchUsers}
          style={{
            marginTop: '0.5rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: 'pointer',
          }}
        >
          重试
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>用户管理</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: 'pointer',
          }}
        >
          新建用户
        </button>
      </div>

      <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1rem' }}>
        共 {totalElements} 条记录
      </p>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>用户名</th>
            <th style={thStyle}>邮箱</th>
            <th style={thStyle}>角色</th>
            <th style={thStyle}>状态</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
              <td style={tdStyle}>{user.id}</td>
              <td style={tdStyle}>{user.username}</td>
              <td style={tdStyle}>{user.email}</td>
              <td style={tdStyle}>{user.role}</td>
              <td style={tdStyle}>
                <span style={{ color: user.status === 'active' ? '#16a34a' : '#9ca3af' }}>
                  {user.status === 'active' ? '启用' : '禁用'}
                </span>
              </td>
              <td style={{ ...tdStyle, textAlign: 'right' }}>
                <button
                  onClick={() => setEditingUser(user)}
                  style={editBtnStyle}
                >
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  style={deleteBtnStyle}
                >
                  删除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 分页控件 */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginTop: '1.5rem' }}>
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 0}
            style={pageBtnStyle}
          >
            上一页
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i)}
              style={{
                ...pageBtnStyle,
                backgroundColor: i === pagination.page ? '#3b82f6' : 'white',
                color: i === pagination.page ? 'white' : '#374151',
              }}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page >= totalPages - 1}
            style={pageBtnStyle}
          >
            下一页
          </button>
        </div>
      )}
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '0.75rem 0.5rem',
  textAlign: 'left',
  fontWeight: 600,
  color: '#374151',
};

const tdStyle: React.CSSProperties = {
  padding: '0.75rem 0.5rem',
  color: '#374151',
};

const editBtnStyle: React.CSSProperties = {
  padding: '0.25rem 0.625rem',
  fontSize: '0.8125rem',
  color: '#3b82f6',
  backgroundColor: 'transparent',
  border: '1px solid #93c5fd',
  borderRadius: '0.25rem',
  cursor: 'pointer',
  marginRight: '0.25rem',
};

const deleteBtnStyle: React.CSSProperties = {
  padding: '0.25rem 0.625rem',
  fontSize: '0.8125rem',
  color: '#dc2626',
  backgroundColor: 'transparent',
  border: '1px solid #fecaca',
  borderRadius: '0.25rem',
  cursor: 'pointer',
};

const pageBtnStyle: React.CSSProperties = {
  padding: '0.375rem 0.75rem',
  fontSize: '0.8125rem',
  border: '1px solid #d1d5db',
  borderRadius: '0.25rem',
  cursor: 'pointer',
};

export default UserManagementPage;