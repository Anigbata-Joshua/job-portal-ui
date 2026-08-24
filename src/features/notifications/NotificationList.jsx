import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotifications, notifKeys } from '../../hooks/useApi.js';
import { markRead, markAllRead } from '../../api/endpoints/notifications.js';
import NotificationItem from './NotificationItem.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Button from '../../components/ui/Button.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

export default function NotificationList() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useNotifications();
  const items = data?.notifications || [];
  const unread = items.filter((n) => !n.isRead).length;

  const read = useMutation({
    mutationFn: markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notifKeys.all }),
  });

  const readAll = useMutation({
    mutationFn: markAllRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notifKeys.all });
      toast.push('Marked all as read', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Failed', 'error'),
  });

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Updates</div>
          <h1>Notifications {unread > 0 && <span className="badge badge-teal">{unread} new</span>}</h1>
        </div>
        {unread > 0 && (
          <Button variant="ghost" size="sm" onClick={() => readAll.mutate()} loading={readAll.isPending}>
            Mark all as read
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="list-stack">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card">
              <Skeleton height={14} width="60%" />
              <div style={{ height: 8 }} />
              <Skeleton height={12} width="80%" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && items.length === 0 && (
        <EmptyState
          title="Nothing here"
          message="Updates about your applications and interviews will appear in this list."
        />
      )}

      <div className="list-stack">
        {items.map((n) => (
          <NotificationItem
            key={n._id}
            item={n}
            onMarkRead={() => !n.isRead && read.mutate(n._id)}
          />
        ))}
      </div>
    </div>
  );
}
