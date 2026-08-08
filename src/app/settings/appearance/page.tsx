'use client';

import React from 'react';
import { useFont } from '@/context/FontContext';
import { useToast } from '@/context/ToastContext';

export default function SettingsAppearancePage() {
  const { fonts, updateFont } = useFont();
  const { addToast } = useToast();

  const handleFontChange = (key: keyof typeof fonts, val: string) => {
    updateFont(key, val);
    addToast(`Updated font category for ${key}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* General Appearance */}
      <div className="mapos-box">
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '14px' }}>
          Theme & Sidebar Default
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Theme
            </label>
            <select className="mapos-select" defaultValue="Dark SaaS">
              <option value="Dark SaaS">Dark SaaS (MAPOS Default)</option>
              <option value="Light SaaS" disabled>Light SaaS (Product Spec Locked)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Sidebar Default State
            </label>
            <select className="mapos-select" defaultValue="Expanded">
              <option value="Expanded">Expanded by default</option>
              <option value="Collapsed">Collapsed by default</option>
            </select>
          </div>
        </div>
      </div>

      {/* Font Customization by Category */}
      <div className="mapos-box">
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
          Font Customization by Category
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Configure specific typography categories for English and Persian content with live preview cards.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* English Stylish / Display */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                English Stylish / Display Font
              </label>
              <select
                className="mapos-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={fonts.enStylish}
                onChange={(e) => handleFontChange('enStylish', e.target.value)}
              >
                <option value="Century">Century (Default)</option>
                <option value="Georgia">Georgia</option>
                <option value="Times New Roman">Times New Roman</option>
              </select>
            </div>
            <div className="mapos-box" style={{ padding: '10px 14px', backgroundColor: 'var(--bg-muted)' }}>
              <span className="font-display-en" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--accent-primary)' }}>
                MAPOS Unified Productivity Workspace Overview
              </span>
            </div>
          </div>

          {/* English Technical / Code */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                English Technical / Code-like Font
              </label>
              <select
                className="mapos-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={fonts.enTechnical}
                onChange={(e) => handleFontChange('enTechnical', e.target.value)}
              >
                <option value="Console">Console / Consolas (Default)</option>
                <option value="Courier New">Courier New</option>
                <option value="Monaco">Monaco</option>
              </select>
            </div>
            <div className="mapos-box" style={{ padding: '10px 14px', backgroundColor: 'var(--bg-muted)' }}>
              <span className="font-tech-en" style={{ fontSize: '13px', color: 'var(--status-completed-text)' }}>
                npm run dev --port 3000 --arch x64
              </span>
            </div>
          </div>

          {/* English Chat */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                English Chat Font
              </label>
              <select
                className="mapos-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={fonts.enChat}
                onChange={(e) => handleFontChange('enChat', e.target.value)}
              >
                <option value="Comic Sans MS">Comic Sans MS (Default)</option>
                <option value="MV Boli">MV Boli (Alternative)</option>
              </select>
            </div>
            <div className="mapos-box" style={{ padding: '10px 14px', backgroundColor: 'var(--bg-muted)' }}>
              <span className="font-chat-en" style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                Hey team! Project overview updates are live in General Chat.
              </span>
            </div>
          </div>

          {/* English Login */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Login Display Font
              </label>
              <select
                className="mapos-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={fonts.enLogin}
                onChange={(e) => handleFontChange('enLogin', e.target.value)}
              >
                <option value="Segoe Script">Segoe Script (Default)</option>
                <option value="Brush Script MT">Brush Script MT</option>
              </select>
            </div>
            <div className="mapos-box" style={{ padding: '10px 14px', backgroundColor: 'var(--bg-muted)' }}>
              <span className="font-login-en" style={{ fontSize: '20px', color: 'var(--accent-primary)' }}>
                MAPOS Sign In Wordmark
              </span>
            </div>
          </div>

          {/* Persian Stylish / Display */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Persian Stylish / Display Font
              </label>
              <select
                className="mapos-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={fonts.faStylish}
                onChange={(e) => handleFontChange('faStylish', e.target.value)}
              >
                <option value="Calibri">Calibri (Default)</option>
                <option value="Tahoma">Tahoma</option>
              </select>
            </div>
            <div className="mapos-box" style={{ padding: '10px 14px', backgroundColor: 'var(--bg-muted)' }} dir="rtl">
              <span className="font-display-fa" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--accent-primary)' }}>
                تمرکز محصول مپوس: مدیریت یکپارچه پروژه‌ها
              </span>
            </div>
          </div>

          {/* Persian Chat */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Persian Chat Font
              </label>
              <select
                className="mapos-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={fonts.faChat}
                onChange={(e) => handleFontChange('faChat', e.target.value)}
              >
                <option value="Calibri">Calibri (Default)</option>
                <option value="MRT_Ghalam-2">MRT_Ghalam-2 (Alternative)</option>
              </select>
            </div>
            <div className="mapos-box" style={{ padding: '10px 14px', backgroundColor: 'var(--bg-muted)' }} dir="rtl">
              <span className="font-chat-fa" style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                سلام! وظایف بخش Idea با موفقیت در پروژه‌ها ثبت شدند.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
