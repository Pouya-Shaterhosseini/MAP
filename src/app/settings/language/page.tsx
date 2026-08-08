'use client';

import React, { useState } from 'react';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { getAutoDirection } from '@/utils/direction';

export default function SettingsLanguagePage() {
  const [testText, setTestText] = useState('سلام Hello MAPOS test');
  const dirInfo = getAutoDirection(testText);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Interface Language */}
      <div className="mapos-box">
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Interface Language
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
          MAPOS system chrome remains English / LTR.
        </p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <span className="mapos-badge mapos-badge-blue">English (System Default)</span>
        </div>
      </div>

      {/* Auto Direction Rules */}
      <div className="mapos-box">
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
          User-Generated Text Direction Logic
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          All editable fields automatically adjust alignment and direction based on character ratios:
        </p>

        <ul style={{ paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <li>
            <strong>Majority Persian letters:</strong> RTL direction + Right alignment.
          </li>
          <li>
            <strong>Majority English letters:</strong> LTR direction + Left alignment.
          </li>
          <li>
            <strong>Equal character counts:</strong> Direction determined by the last entered letter.
          </li>
          <li>
            <strong>Placeholder text:</strong> Never influences direction detection.
          </li>
        </ul>
      </div>

      {/* Interactive Direction Tester */}
      <div className="mapos-box">
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Auto Direction Interactive Tester
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
          Type mixed Persian/English text in the box below to test live direction detection.
        </p>

        <div style={{ marginBottom: '14px' }}>
          <AutoDirectionInput
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            placeholder="Type Persian or English text here..."
          />
        </div>

        <div
          style={{
            padding: '12px 16px',
            borderRadius: '6px',
            backgroundColor: 'var(--bg-muted)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '13px',
          }}
        >
          <div>
            Direction: <strong style={{ color: 'var(--accent-primary)' }}>{dirInfo.dir.toUpperCase()}</strong>
          </div>
          <div>
            Text Alignment: <strong style={{ color: 'var(--accent-primary)' }}>{dirInfo.textAlign.toUpperCase()}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
