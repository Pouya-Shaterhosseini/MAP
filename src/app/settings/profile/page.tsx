'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';

export default function SettingsProfilePage() {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [displayName, setDisplayName] = useState(user?.displayName || 'Pouya N.');
  const [username, setUsername] = useState(user?.username || 'pouya');
  const [workEmail] = useState('pouya@mapos.internal');
  const [tags, setTags] = useState('Lead Architect, Frontend Dev');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Profile changes saved successfully');
  };

  return (
    <div className="mapos-box">
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>
        Profile Information
      </h3>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-primary)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: 600,
            }}
          >
            {user?.avatar || 'P'}
          </div>
          <div>
            <button type="button" className="mapos-btn mapos-btn-secondary mapos-btn-sm">
              Change Avatar
            </button>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Display Name
          </label>
          <AutoDirectionInput
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Username
          </label>
          <AutoDirectionInput
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Work Email (Private)
          </label>
          <input
            type="email"
            className="mapos-input"
            value={workEmail}
            disabled
            style={{ opacity: 0.7, cursor: 'not-allowed' }}
          />
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
            Work email is private and never visible in the public Members list.
          </span>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Responsibility Tags (comma separated)
          </label>
          <AutoDirectionInput
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
          <button type="submit" className="mapos-btn mapos-btn-primary">
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}
