'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  FolderKanban,
  FileText,
  GitCommit,
  CheckSquare,
  Calendar,
  MessageSquare,
  Users,
  Bell,
  Search,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';

type SidebarProps = {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onCloseMobileDrawer?: () => void;
};

export function Sidebar({ isCollapsed, onToggleCollapse, onCloseMobileDrawer }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { notifications } = useData();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const isActive = (path: string) => {
    if (path === '/home' && pathname === '/home') return true;
    if (path !== '/home' && pathname?.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { label: 'Home', path: '/home', icon: Home },
    { label: 'Projects', path: '/projects', icon: FolderKanban },
    { label: 'Research', path: '/research', icon: FileText },
    { label: 'Decisions', path: '/decisions', icon: GitCommit },
  ];

  const executionItems = [
    { label: 'Tasks', path: '/tasks', icon: CheckSquare },
    { label: 'Calendar', path: '/calendar', icon: Calendar },
  ];

  const workspaceItems = [
    { label: 'General', path: '/general', icon: MessageSquare },
    { label: 'Members', path: '/members', icon: Users },
    { label: 'Notifications', path: '/notifications', icon: Bell, badge: unreadCount },
  ];

  const utilityItems = [
    { label: 'Search', path: '/search', icon: Search },
    { label: 'Settings', path: '/settings/profile', icon: Settings },
  ];

  const renderLink = (item: { label: string; path: string; icon: any; badge?: number }) => {
    const active = isActive(item.path);
    const Icon = item.icon;

    return (
      <Link
        key={item.path}
        href={item.path}
        onClick={onCloseMobileDrawer}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '9px 12px',
          borderRadius: '6px',
          color: active ? '#ffffff' : 'var(--text-secondary)',
          backgroundColor: active ? 'var(--accent-subtle)' : 'transparent',
          borderLeft: active ? '3px solid var(--accent-primary)' : '3px solid transparent',
          fontWeight: active ? 600 : 400,
          fontSize: '13px',
          transition: 'all 0.15s ease',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          marginBottom: '2px',
        }}
        title={isCollapsed ? item.label : undefined}
      >
        <Icon size={18} style={{ flexShrink: 0, color: active ? 'var(--accent-primary)' : 'var(--text-secondary)' }} />
        {!isCollapsed && <span style={{ flex: 1 }}>{item.label}</span>}
        {!isCollapsed && item.badge && item.badge > 0 ? (
          <span
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: '#ffffff',
              fontSize: '11px',
              padding: '2px 6px',
              borderRadius: '10px',
              fontWeight: 600,
            }}
          >
            {item.badge}
          </span>
        ) : null}
      </Link>
    );
  };

  return (
    <aside
      style={{
        width: isCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        height: '100vh',
        backgroundColor: 'var(--bg-muted)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.2s ease',
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      {/* Sidebar Header */}
      <div
        style={{
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: isCollapsed ? 'center' : 'space-between',
          padding: '0 16px',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              backgroundColor: 'var(--accent-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <Sparkles size={16} />
          </div>
          {!isCollapsed && (
            <span style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
              MAPOS
            </span>
          )}
        </div>
      </div>

      {/* Navigation Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
        {navItems.map(renderLink)}

        {/* Execution Section */}
        <div style={{ marginTop: '16px', marginBottom: '4px' }}>
          {!isCollapsed ? (
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                letterSpacing: '0.05em',
                padding: '4px 12px',
              }}
            >
              Execution
            </div>
          ) : (
            <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '8px 4px' }} />
          )}
          {executionItems.map(renderLink)}
        </div>

        {/* Workspace Section */}
        <div style={{ marginTop: '16px', marginBottom: '4px' }}>
          {!isCollapsed ? (
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                letterSpacing: '0.05em',
                padding: '4px 12px',
              }}
            >
              Workspace
            </div>
          ) : (
            <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '8px 4px' }} />
          )}
          {workspaceItems.map(renderLink)}
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '16px 4px' }} />

        {utilityItems.map(renderLink)}
      </div>

      {/* Footer / Profile & Actions */}
      <div
        style={{
          borderTop: '1px solid var(--border-color)',
          padding: '12px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {/* User Identity Profile */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px',
            borderRadius: '6px',
            backgroundColor: 'rgba(255,255,255,0.02)',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-primary)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {user?.avatar || 'U'}
          </div>
          {!isCollapsed && (
            <div style={{ overflow: 'hidden', flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.displayName || 'User'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                @{user?.username || 'user'}
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: isCollapsed ? 'center' : 'space-between', gap: '4px', marginTop: '4px' }}>
          <button
            onClick={logout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 8px',
              borderRadius: '6px',
              background: 'none',
              border: 'none',
              color: 'var(--status-critical-text)',
              cursor: 'pointer',
              fontSize: '12px',
            }}
            title="Sign out"
          >
            <LogOut size={16} />
            {!isCollapsed && <span>Sign Out</span>}
          </button>

          <button
            onClick={onToggleCollapse}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px',
              borderRadius: '6px',
              background: 'none',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
            }}
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </div>
    </aside>
  );
}
