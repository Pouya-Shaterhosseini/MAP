'use client';

import React from 'react';
import { TaskItem } from '@/context/DataContext';
import { Badge } from './Badge';
import { Calendar, User } from 'lucide-react';
import { getAutoDirection } from '@/utils/direction';

type TaskRowProps = {
  task: TaskItem;
  onClick?: () => void;
};

export function TaskRow({ task, onClick }: TaskRowProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'green';
      case 'In Progress':
        return 'amber';
      case 'Blocked':
        return 'red';
      default:
        return 'blue';
    }
  };

  const getSectionBadgeVariant = (section: string) => {
    switch (section) {
      case 'Idea':
        return 'amber';
      case 'Product':
        return 'blue';
      case 'Marketing':
        return 'green';
      case 'Develop':
        return 'red';
      default:
        return 'gray';
    }
  };

  const { dir } = getAutoDirection(task.title);

  return (
    <div
      onClick={onClick}
      className="mapos-box mapos-box-hover"
      style={{
        padding: '12px 16px',
        marginBottom: '8px',
        cursor: onClick ? 'pointer' : 'default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div style={{ flex: '1 1 240px', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }} dir={dir}>
            {task.title}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: 'var(--text-secondary)' }}>
          <span>{task.projectName}</span>
          <span>•</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <User size={12} /> {task.assignee}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <Badge text={task.section} variant={getSectionBadgeVariant(task.section)} />
        <Badge text={task.status} variant={getStatusVariant(task.status)} />
        <span style={{ fontSize: '12px', color: task.priority === 'Critical' ? 'var(--status-critical-text)' : 'var(--text-muted)' }}>
          {task.priority}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
          <Calendar size={12} />
          <span>{task.dueDate}</span>
        </div>
      </div>
    </div>
  );
}
