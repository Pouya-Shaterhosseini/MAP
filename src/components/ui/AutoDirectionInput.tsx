'use client';

import React from 'react';
import { getAutoDirection } from '@/utils/direction';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string;
  className?: string;
}

export const AutoDirectionInput = React.forwardRef<HTMLInputElement, Props>(
  ({ value, onChange, className = '', style, ...props }, ref) => {
    const textValue = typeof value === 'string' ? value : '';
    const { dir, textAlign } = getAutoDirection(textValue);

    return (
      <input
        ref={ref}
        value={value}
        onChange={onChange}
        dir={dir}
        className={`mapos-input ${className}`}
        style={{
          textAlign,
          ...style,
        }}
        {...props}
      />
    );
  }
);

AutoDirectionInput.displayName = 'AutoDirectionInput';
