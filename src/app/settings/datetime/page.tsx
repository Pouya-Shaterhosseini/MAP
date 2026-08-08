'use client';

import React, { useState } from 'react';
import { useToast } from '@/context/ToastContext';

export default function SettingsDateTimePage() {
  const { addToast } = useToast();
  const [timezone, setTimezone] = useState('UTC+02:00 (Tehran / Berlin)');
  const [calendar, setCalendar] = useState('Gregorian');
  const [weekStart, setWeekStart] = useState('Sunday');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Date & Time preferences saved');
  };

  return (
    <div className="mapos-box">
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>
        Date & Time Settings
      </h3>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Primary Timezone
          </label>
          <select className="mapos-select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
            <option value="UTC+02:00 (Tehran / Berlin)">UTC+02:00 (Tehran / Berlin)</option>
            <option value="UTC+00:00 (London)">UTC+00:00 (London / UTC)</option>
            <option value="UTC-05:00 (New York)">UTC-05:00 (New York / EST)</option>
            <option value="UTC+03:30 (Tehran Standard)">UTC+03:30 (Tehran Standard)</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Primary Calendar System
          </label>
          <select className="mapos-select" value={calendar} onChange={(e) => setCalendar(e.target.value)}>
            <option value="Gregorian">Gregorian Calendar</option>
            <option value="Jalali (Solar Hijri)">Jalali (Solar Hijri)</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Week Starts On
          </label>
          <select className="mapos-select" value={weekStart} onChange={(e) => setWeekStart(e.target.value)}>
            <option value="Sunday">Sunday</option>
            <option value="Monday">Monday</option>
            <option value="Saturday">Saturday</option>
          </select>
        </div>

        {/* Live Date Preview */}
        <div style={{ marginTop: '8px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Live Calendar & Date Format Preview
          </label>
          <div
            style={{
              padding: '12px 16px',
              borderRadius: '6px',
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-color)',
              fontSize: '13px',
              color: 'var(--text-primary)',
            }}
          >
            Today: <strong>Saturday, August 8, 2026</strong> • Timezone: <strong>{timezone}</strong>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
          <button type="submit" className="mapos-btn mapos-btn-primary">
            Save Date & Time Settings
          </button>
        </div>
      </form>
    </div>
  );
}
