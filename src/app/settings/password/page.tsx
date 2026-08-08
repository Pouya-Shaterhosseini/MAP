'use client';

import React, { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { Eye, EyeOff, Check, X } from 'lucide-react';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';

export default function SettingsPasswordPage() {
  const { addToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Password criteria verification
  const hasLength = newPassword.length >= 8;
  const hasUppercase = /[A-Z]/.test(newPassword);
  const hasLowercase = /[a-z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSymbol = /[^A-Za-z0-9]/.test(newPassword);

  const score = [hasLength, hasUppercase, hasLowercase, hasNumber, hasSymbol].filter(Boolean).length;

  const getScoreColor = () => {
    if (score <= 2) return 'var(--status-critical-text)';
    if (score <= 4) return 'var(--status-progress-text)';
    return 'var(--status-completed-text)';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setError('Please enter your current password');
      return;
    }
    if (score < 4) {
      setError('Please choose a stronger new password matching the criteria below');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match');
      return;
    }

    setError('');
    addToast('Password updated successfully');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="mapos-box">
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>
        Change Password
      </h3>

      {error && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: '6px',
            backgroundColor: 'var(--status-critical-bg)',
            color: 'var(--status-critical-text)',
            fontSize: '13px',
            marginBottom: '16px',
            border: '1px solid rgba(239, 68, 68, 0.3)',
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Current Password
          </label>
          <AutoDirectionInput
            type={showPassword ? 'text' : 'password'}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            New Password
          </label>
          <div style={{ position: 'relative' }}>
            <AutoDirectionInput
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '2px',
              }}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Password Strength Criteria Meter */}
        {newPassword && (
          <div className="mapos-box" style={{ padding: '12px', backgroundColor: 'var(--bg-muted)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '12px' }}>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Password Strength</span>
              <span style={{ color: getScoreColor(), fontWeight: 700 }}>
                {score <= 2 ? 'Weak' : score <= 4 ? 'Moderate' : 'Strong'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px' }}>
              <div style={{ color: hasLength ? 'var(--status-completed-text)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {hasLength ? <Check size={12} /> : <X size={12} />} At least 8 characters
              </div>
              <div style={{ color: hasUppercase ? 'var(--status-completed-text)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {hasUppercase ? <Check size={12} /> : <X size={12} />} Uppercase letter
              </div>
              <div style={{ color: hasLowercase ? 'var(--status-completed-text)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {hasLowercase ? <Check size={12} /> : <X size={12} />} Lowercase letter
              </div>
              <div style={{ color: hasNumber ? 'var(--status-completed-text)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {hasNumber ? <Check size={12} /> : <X size={12} />} Number (0-9)
              </div>
              <div style={{ color: hasSymbol ? 'var(--status-completed-text)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {hasSymbol ? <Check size={12} /> : <X size={12} />} Special symbol
              </div>
            </div>
          </div>
        )}

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Confirm New Password
          </label>
          <AutoDirectionInput
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
          <button type="submit" className="mapos-btn mapos-btn-primary">
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
