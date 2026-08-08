'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Bell, CheckSquare, GitCommit, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function NotificationsInboxPage() {
  const { notifications, markNotificationRead } = useData();
  const router = useRouter();

  const handleNotificationClick = (n: typeof notifications[0]) => {
    markNotificationRead(n.id);
    if (n.relatedResource === 'Task') router.push('/tasks');
    if (n.relatedResource === 'Decision' && n.resourceId) router.push(`/decisions/${n.resourceId}`);
  };

  return (
    <PageContainer maxWidth="900px">
      <PageHeader
        title="Notifications Inbox"
        subtitle="Activity requiring your attention across workspace projects."
      />

      {notifications.length === 0 ? (
        <div className="mapos-box" style={{ padding: '40px', textAlign: 'center' }}>
          <Bell size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>You have no notifications in your inbox.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => handleNotificationClick(n)}
              className="mapos-box mapos-box-hover"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 18px',
                cursor: 'pointer',
                backgroundColor: n.read ? 'var(--bg-surface)' : 'rgba(59, 130, 246, 0.08)',
                borderColor: n.read ? 'var(--border-color)' : 'var(--accent-primary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: n.read ? 'var(--bg-muted)' : 'var(--accent-subtle)',
                    color: n.read ? 'var(--text-muted)' : 'var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {n.relatedResource === 'Task' ? <CheckSquare size={16} /> : <GitCommit size={16} />}
                </div>

                <div>
                  <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: n.read ? 400 : 600 }}>
                    <strong>{n.actor}</strong> {n.description}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {n.relatedResource} • {n.time}
                  </div>
                </div>
              </div>

              {!n.read ? (
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-primary)',
                  }}
                  title="Unread notification"
                />
              ) : (
                <Check size={14} style={{ color: 'var(--text-muted)' }} />
              )}
            </div>
          ))}
        </div>
      )}
    </PageContainer>
  );
}
