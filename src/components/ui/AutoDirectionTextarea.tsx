'use client';

import React from 'react';
import { getAutoDirection } from '@/utils/direction';

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value?: string;
  className?: string;
}

export const AutoDirectionTextarea = React.forwardRef<HTMLTextAreaElement, Props>(
  ({ value, onChange, className = '', style, ...props }, ref) => {
    const textValue = typeof value === 'string' ? value : '';
    const { dir, textAlign } = getAutoDirection(textValue);

    return (
      <textarea
        ref={ref}
        value={value}
        onChange={onChange}
        dir={dir}
        className={`mapos-textarea ${className}`}
        style={{
          textAlign,
          ...style,
        }}
        {...props}
      />
    );
  }
);

AutoDirectionTextarea.displayName = 'AutoDirectionTextarea';
