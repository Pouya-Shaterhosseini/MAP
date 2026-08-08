'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Palette, Globe, Calendar, Lock, Bell } from 'lucide-react';

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const tabs = [
    { label: 'Profile', path: '/settings/profile', icon: User },
    { label: 'Appearance', path: '/settings/appearance', icon: Palette },
    { label: 'Language & Direction', path: '/settings/language', icon: Globe },
    { label: 'Date & Time', path: '/settings/datetime', icon: Calendar },
    { label: 'Password', path: '/settings/password', icon: Lock },
    { label: 'Notifications', path: '/settings/notifications', icon: Bell },
  ];

  return (
    <PageContainer maxWidth="1100px">
      <PageHeader
        title="Settings"
        subtitle="Manage user preferences, font customization, date/time, and password."
      />

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        {/* Navigation Side Bar / Tabs */}
        <div
          style={{
            width: '220px',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
          className="settings-nav"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.path;

            return (
              <Link
                key={tab.path}
                href={tab.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Content Column */}
        <div style={{ flex: 1, minWidth: '280px' }}>{children}</div>
      </div>
    </PageContainer>
  );
}
