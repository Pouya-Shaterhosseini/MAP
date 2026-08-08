'use client';

import React from 'react';

type PageContainerProps = {
  children: React.ReactNode;
  maxWidth?: string;
};

export function PageContainer({ children, maxWidth = '1200px' }: PageContainerProps) {
  return (
    <div
      style={{
        maxWidth,
        margin: '0 auto',
        padding: '24px 20px',
        width: '100%',
      }}
    >
      {children}
    </div>
  );
}
