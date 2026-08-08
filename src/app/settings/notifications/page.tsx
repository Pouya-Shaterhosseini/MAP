'use client';

import React, { useState } from 'react';
import { useToast } from '@/context/ToastContext';

export default function SettingsNotificationsPage() {
  const { addToast } = useToast();

  const [toggles, setToggles] = useState({
    mentions: true,
    replies: true,
    taskAssignments: true,
    decisionReviews: true,
    eventReminders: false,
  });

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      addToast('Notification preference updated');
      return next;
    });
  };

  const categories = [
    { key: 'mentions', label: 'Mentions & Direct Tags', desc: 'Notify when a team member @mentions you in chat or tasks' },
    { key: 'replies', label: 'Replies & Chat Activity', desc: 'Notify on direct replies in General Chat' },
    { key: 'taskAssignments', label: 'Task Assignments', desc: 'Notify when assigned to a new Idea, Product, Marketing, or Develop task' },
    { key: 'decisionReviews', label: 'Decision Reviews', desc: 'Notify on critical decision proposals or status changes' },
    { key: 'eventReminders', label: 'Calendar Event Reminders', desc: 'Send reminder notifications before scheduled events' },
  ];

  return (
    <div className="mapos-box">
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
        Notification Preferences
      </h3>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
        Configure which categories trigger inbox notifications and alerts.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {categories.map((cat) => {
          const isChecked = toggles[cat.key as keyof typeof toggles];
          return (
            <div
              key={cat.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                borderRadius: '6px',
                backgroundColor: 'var(--bg-muted)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{cat.label}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{cat.desc}</div>
              </div>

              <button
                type="button"
                onClick={() => handleToggle(cat.key as any)}
                style={{
                  width: '44px',
                  height: '24px',
                  borderRadius: '12px',
                  backgroundColor: isChecked ? 'var(--accent-primary)' : 'var(--border-color)',
                  border: 'none',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                  flexShrink: 0,
                }}
                aria-label={`Toggle ${cat.label}`}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    left: isChecked ? '22px' : '2px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    transition: 'left 0.2s ease',
                  }}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
