// src/pages/UserManagementPage.tsx

import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import DataPage from '../components/DataPage';

// 类型定义
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
}

interface DeleteConfirmState {
  isOpen: boolean;
  userId: number | null;
  userName: string;
}

function UserManagementPage() {
  const { data: users, loading, error, refetch } = useFetch<User[]>(
    '/api/users',
  );

  // 删除确认状态
  const [deleteState, setDeleteState] = useState<DeleteConfirmState>({
    isOpen: false,
    userId: null,
    userName: '',
  });

  const [deleting, setDeleting] = useState(false);

  function handleDeleteClick(user: User) {
    setDeleteState({
      isOpen: true,
      userId: user.id,
      userName: user.name,
    });
  }

  async function handleConfirmDelete() {
    if (deleteState.userId === null) return;

    setDeleting(true);
    try {
      const response = await fetch(
        `/api/users/${deleteState.userId}`,
        { method: 'DELETE' },
      );

      if (!response.ok) {
        throw new Error(`删除失败: ${response.status}`);
      }

      setDeleteState({ isOpen: false, userId: null, userName: '' });
      refetch();
    } catch (err) {
      alert(err instanceof Error ? err.message : '删除失败');
    } finally {
      setDeleting(false);
    }
  }

  function handleCancelDelete() {
    setDeleteState({ isOpen: false, userId: null, userName: '' });
  }

  return (
    <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '1.5rem' }}>
      {/* 标题栏 */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>用户管理</h1>
        <button
          onClick={refetch}
          disabled={loading}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '0.875rem',
            backgroundColor: loading ? '#9ca3af' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          刷新列表
        </button>
      </div>

      <DataPage
        data={users ?? null}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="暂无用户"
        emptyDescription="系统中还没有任何用户"
        emptyActionLabel="刷新"
        onEmptyAction={refetch}
      >
        {(userList) => (
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.875rem',
            }}
          >
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>用户名</th>
                <th style={thStyle}>邮箱</th>
                <th style={thStyle}>角色</th>
                <th style={thStyle}>注册时间</th>
                <th style={{ ...thStyle, textAlign: 'right' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {userList.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={tdStyle}>{user.id}</td>
                  <td style={tdStyle}>{user.name}</td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>
                    <RoleBadge role={user.role} />
                  </td>
                  <td style={tdStyle}>
                    {new Date(user.createdAt).toLocaleDateString('zh-CN')}
                  </td>
                  <td style={{ ...tdStyle, textAlign: 'right' }}>
                    <button
                      onClick={() => handleDeleteClick(user)}
                      style={{
                        padding: '0.25rem 0.625rem',
                        fontSize: '0.8125rem',
                        color: '#dc2626',
                        backgroundColor: 'transparent',
                        border: '1px solid #fecaca',
                        borderRadius: '0.25rem',
                        cursor: 'pointer',
                      }}
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </DataPage>

      {deleteState.isOpen && (
        <ConfirmDialog
          title="确认删除"
          message={`确定要删除用户「${deleteState.userName}」吗？此操作不可撤销。`}
          confirmLabel={deleting ? '删除中...' : '确认删除'}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          disabled={deleting}
        />
      )}
    </div>
  );
}

const roleConfig: Record<User['role'], { label: string; bg: string; color: string }> = {
  admin: { label: '管理员', bg: '#dbeafe', color: '#1d4ed8' },
  editor: { label: '编辑', bg: '#fef3c7', color: '#b45309' },
  viewer: { label: '观察者', bg: '#f3f4f6', color: '#6b7280' },
};

function RoleBadge({ role }: { role: User['role'] }) {
  const config = roleConfig[role];
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.125rem 0.5rem',
        fontSize: '0.75rem',
        fontWeight: 500,
        backgroundColor: config.bg,
        color: config.color,
        borderRadius: '9999px',
      }}
    >
      {config.label}
    </span>
  );
}

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  disabled?: boolean;
}

function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
  disabled = false,
}: ConfirmDialogProps) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        zIndex: 50,
      }}
      onClick={onCancel}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          maxWidth: '24rem',
          width: '100%',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.125rem' }}>
          {title}
        </h3>
        <p style={{ margin: '0 0 1.25rem', color: '#6b7280', fontSize: '0.875rem' }}>
          {message}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <button
            onClick={onCancel}
            disabled={disabled}
            style={btnSecondaryStyle}
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            disabled={disabled}
            style={{
              ...btnDangerStyle,
              opacity: disabled ? 0.5 : 1,
              cursor: disabled ? 'not-allowed' : 'pointer',
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '0.75rem 0.5rem',
  textAlign: 'left',
  fontWeight: 600,
  color: '#374151',
  fontSize: '0.8125rem',
};

const tdStyle: React.CSSProperties = {
  padding: '0.75rem 0.5rem',
  color: '#374151',
};

const btnSecondaryStyle: React.CSSProperties = {
  padding: '0.5rem 1rem',
  fontSize: '0.875rem',
  backgroundColor: 'white',
  color: '#374151',
  border: '1px solid #d1d5db',
  borderRadius: '0.375rem',
  cursor: 'pointer',
};

const btnDangerStyle: React.CSSProperties = {
  padding: '0.5rem 1rem',
  fontSize: '0.875rem',
  backgroundColor: '#dc2626',
  color: 'white',
  border: 'none',
  borderRadius: '0.375rem',
  cursor: 'pointer',
};

export default UserManagementPage;