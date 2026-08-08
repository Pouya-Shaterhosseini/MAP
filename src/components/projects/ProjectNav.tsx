'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Lightbulb, Package, Megaphone, Code } from 'lucide-react';

type ProjectNavProps = {
  projectId: string;
};

export function ProjectNav({ projectId }: ProjectNavProps) {
  const pathname = usePathname();

  const tabs = [
    { label: 'Overview', path: `/projects/${projectId}`, icon: LayoutDashboard },
    { label: 'Idea', path: `/projects/${projectId}/idea`, icon: Lightbulb },
    { label: 'Product', path: `/projects/${projectId}/product`, icon: Package },
    { label: 'Marketing', path: `/projects/${projectId}/marketing`, icon: Megaphone },
    { label: 'Develop', path: `/projects/${projectId}/develop`, icon: Code },
  ];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '24px',
        overflowX: 'auto',
        paddingBottom: '2px',
      }}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive =
          tab.label === 'Overview'
            ? pathname === `/projects/${projectId}`
            : pathname === tab.path;

        return (
          <Link
            key={tab.path}
            href={tab.path}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              fontSize: '13px',
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
              borderBottom: isActive ? '2px solid var(--accent-primary)' : '2px solid transparent',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
            }}
          >
            <Icon size={16} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
