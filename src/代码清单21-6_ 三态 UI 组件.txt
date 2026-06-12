// src/components/LoadingSpinner.tsx

interface LoadingSpinnerProps {
  message?: string;
}

function LoadingSpinner({ message = '加载中...' }: LoadingSpinnerProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        gap: '0.75rem',
      }}
    >
      <div
        style={{
          width: '2rem',
          height: '2rem',
          border: '3px solid #e5e7eb',
          borderTopColor: '#3b82f6',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>
        {message}
      </span>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default LoadingSpinner;

// src/components/ErrorBanner.tsx

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 1rem',
        backgroundColor: '#fef2f2',
        border: '1px solid #fecaca',
        borderRadius: '0.5rem',
        color: '#dc2626',
      }}
    >
      <span style={{ fontSize: '0.875rem' }}>
        {message}
      </span>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            padding: '0.25rem 0.75rem',
            fontSize: '0.8125rem',
            backgroundColor: '#dc2626',
            color: 'white',
            border: 'none',
            borderRadius: '0.25rem',
            cursor: 'pointer',
          }}
        >
          重试
        </button>
      )}
    </div>
  );
}

export default ErrorBanner;

// src/components/DataPage.tsx

import type { ReactNode } from 'react';

interface DataPageProps<T> {
  data: T[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  children: (data: T[]) => ReactNode;
}

function DataPage<T>({
  data,
  loading,
  error,
  onRetry,
  emptyTitle = '暂无数据',
  emptyDescription,
  emptyActionLabel,
  onEmptyAction,
  children,
}: DataPageProps<T>) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={onRetry} />;
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#6b7280' }}>
        <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#374151' }}>
          {emptyTitle}
        </p>
        {emptyDescription && (
          <p style={{ fontSize: '0.875rem' }}>{emptyDescription}</p>
        )}
        {emptyActionLabel && onEmptyAction && (
          <button
            onClick={onEmptyAction}
            style={{
              marginTop: '0.5rem',
              padding: '0.5rem 1rem',
              fontSize: '0.875rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            {emptyActionLabel}
          </button>
        )}
      </div>
    );
  }

  return <>{children(data)}</>;
}

export default DataPage;