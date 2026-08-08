'use client';

import React, { useState } from 'react';
import { useData } from '@/context/DataContext';
import { Folder, Plus, X } from 'lucide-react';
import Link from 'next/link';

type LinkedProjectsProps = {
  linkedProjectIds: string[];
  onToggleLink: (projectId: string) => void;
};

export function LinkedProjects({ linkedProjectIds, onToggleLink }: LinkedProjectsProps) {
  const { projects } = useData();
  const [isLinking, setIsLinking] = useState(false);
  const [selectedProjId, setSelectedProjId] = useState('');

  const linkedProjects = projects.filter((p) => linkedProjectIds.includes(p.id));
  const unlinkedProjects = projects.filter((p) => !linkedProjectIds.includes(p.id));

  const handleAdd = () => {
    if (selectedProjId) {
      onToggleLink(selectedProjId);
      setSelectedProjId('');
      setIsLinking(false);
    }
  };

  return (
    <div className="mapos-box" style={{ marginTop: '20px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
        }}
      >
        <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Folder size={16} /> Linked Projects ({linkedProjects.length})
        </h4>
        {!isLinking && unlinkedProjects.length > 0 && (
          <button
            onClick={() => setIsLinking(true)}
            className="mapos-btn mapos-btn-secondary mapos-btn-sm"
          >
            <Plus size={14} /> Link Project
          </button>
        )}
      </div>

      {isLinking && (
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
          <select
            className="mapos-select"
            value={selectedProjId}
            onChange={(e) => setSelectedProjId(e.target.value)}
            style={{ fontSize: '13px' }}
          >
            <option value="">Select a project to link...</option>
            {unlinkedProjects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.level})
              </option>
            ))}
          </select>
          <button onClick={handleAdd} className="mapos-btn mapos-btn-primary mapos-btn-sm">
            Link
          </button>
          <button onClick={() => setIsLinking(false)} className="mapos-btn mapos-btn-secondary mapos-btn-sm">
            Cancel
          </button>
        </div>
      )}

      {linkedProjects.length === 0 ? (
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          No projects linked yet. This item is independent and can connect to multiple projects.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {linkedProjects.map((p) => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                backgroundColor: 'var(--bg-muted)',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
              }}
            >
              <Link
                href={`/projects/${p.id}`}
                style={{ fontSize: '13px', fontWeight: 500, color: 'var(--accent-primary)' }}
              >
                {p.title} <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>({p.level})</span>
              </Link>
              <button
                onClick={() => onToggleLink(p.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
                title="Unlink Project"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
