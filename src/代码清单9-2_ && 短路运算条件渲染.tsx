// src/components/Notification.tsx
interface NotificationProps {
  message: string | null;
  type: 'success' | 'error' | 'info';
}

function Notification({ message, type }: NotificationProps) {
  return (
    <div>
      {message && (
        <div className={`notification notification-${type}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Notification;