'use client';

import React from 'react';

type BadgeProps = {
  text: string;
  variant?: 'blue' | 'amber' | 'green' | 'red' | 'gray';
};

export function Badge({ text, variant = 'blue' }: BadgeProps) {
  let className = 'mapos-badge mapos-badge-blue';
  if (variant === 'amber') className = 'mapos-badge mapos-badge-amber';
  if (variant === 'green') className = 'mapos-badge mapos-badge-green';
  if (variant === 'red') className = 'mapos-badge mapos-badge-red';
  if (variant === 'gray') {
    return (
      <span
        className="mapos-badge"
        style={{ backgroundColor: 'rgba(148, 163, 184, 0.15)', color: '#94a3b8' }}
      >
        {text}
      </span>
    );
  }

  return <span className={className}>{text}</span>;
}
