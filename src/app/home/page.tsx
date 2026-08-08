'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Pencil, FolderKanban, CheckSquare, Calendar as CalendarIcon, FileText, GitCommit, Activity } from 'lucide-react';
import Link from 'next/link';
import { Modal } from '@/components/ui/Modal';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { useToast } from '@/context/ToastContext';
import { getAutoDirection } from '@/utils/direction';
import { TaskRow } from '@/components/ui/TaskRow';

export default function HomePage() {
  const { mapFocus, projects, tasks, research, decisions, events, updateMapFocus } = useData();
  const { addToast } = useToast();

  const [isEditFocusModalOpen, setIsEditFocusModalOpen] = useState(false);
  const [focusTitle, setFocusTitle] = useState(mapFocus.title);
  const [focusDesc, setFocusDesc] = useState(mapFocus.description);

  const handleSaveFocus = (e: React.FormEvent) => {
    e.preventDefault();
    updateMapFocus(focusTitle, focusDesc);
    addToast('MAP Focus updated successfully');
    setIsEditFocusModalOpen(false);
  };

  const titleDir = getAutoDirection(mapFocus.title);
  const descDir = getAutoDirection(mapFocus.description);

  const userTasks = tasks.slice(0, 4);

  return (
    <PageContainer>
      <PageHeader
        title="Home Workspace"
        subtitle="Overview of MAP Focus, active projects, tasks, and recent activity."
      />

      {/* SECTION 1 — MAP FOCUS */}
      <div className="mapos-box" style={{ marginBottom: '24px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-primary)', letterSpacing: '0.05em' }}>
            MAP FOCUS
          </span>
          <button
            onClick={() => {
              setFocusTitle(mapFocus.title);
              setFocusDesc(mapFocus.description);
              setIsEditFocusModalOpen(true);
            }}
            style={{
              background: 'none',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '6px 10px',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Pencil size={14} /> Edit Focus
          </button>
        </div>

        <h2
          className={titleDir.dir === 'rtl' ? 'font-display-fa' : 'font-display-en'}
          style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}
          dir={titleDir.dir}
        >
          {mapFocus.title}
        </h2>
        <p
          className={descDir.dir === 'rtl' ? 'font-display-fa' : 'font-display-en'}
          style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}
          dir={descDir.dir}
        >
          {mapFocus.description}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
        {/* SECTION 2 — PROJECTS */}
        <div className="mapos-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FolderKanban size={16} /> Active Projects
            </h3>
            <Link href="/projects" style={{ fontSize: '12px', color: 'var(--accent-primary)' }}>
              View All
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {projects.slice(0, 3).map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                style={{
                  padding: '10px 14px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{p.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.openTasks} open tasks</div>
                </div>
                <span className="mapos-badge mapos-badge-blue">{p.level}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* SECTION 3 — MY TASKS */}
        <div className="mapos-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckSquare size={16} /> My Tasks
            </h3>
            <Link href="/tasks" style={{ fontSize: '12px', color: 'var(--accent-primary)' }}>
              View All
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {userTasks.map((t) => (
              <TaskRow key={t.id} task={t} />
            ))}
          </div>
        </div>

        {/* SECTION 4 — UPCOMING EVENTS & DUE DATES */}
        <div className="mapos-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CalendarIcon size={16} /> Upcoming Events & Due Dates
            </h3>
            <Link href="/calendar" style={{ fontSize: '12px', color: 'var(--accent-primary)' }}>
              Calendar
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {events.map((e) => (
              <div
                key={e.id}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-muted)',
                  borderLeft: '3px solid var(--accent-primary)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>{e.title}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{e.start.split('T')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5 — RECENT RESEARCH & DECISIONS */}
        <div className="mapos-box">
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FileText size={16} /> Recent Research & Decisions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {research.slice(0, 2).map((r) => (
              <Link
                key={r.id}
                href={`/research/${r.id}`}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
                  <FileText size={12} style={{ display: 'inline', marginRight: '4px' }} /> {r.title}
                </div>
                <span className="mapos-badge mapos-badge-blue" style={{ fontSize: '11px' }}>Research</span>
              </Link>
            ))}
            {decisions.slice(0, 2).map((d) => (
              <Link
                key={d.id}
                href={`/decisions/${d.id}`}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
                  <GitCommit size={12} style={{ display: 'inline', marginRight: '4px' }} /> {d.title}
                </div>
                <span className="mapos-badge mapos-badge-amber" style={{ fontSize: '11px' }}>Decision</span>
              </Link>
            ))}
          </div>
        </div>

        {/* SECTION 6 — RECENT ACTIVITY */}
        <div className="mapos-box" style={{ gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={16} /> Workspace Recent Activity
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <span>Pouya created project <strong>MAPOS Mobile Redesign</strong></span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Today</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <span>Sarah assigned task <strong>Finalize Product scope</strong> to Pouya</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>1 hour ago</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span>Reza updated marketing notes for <strong>AI Workflow Engine</strong></span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Yesterday</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit MAP Focus Centered Modal */}
      <Modal
        isOpen={isEditFocusModalOpen}
        onClose={() => setIsEditFocusModalOpen(false)}
        title="Edit MAP Focus"
        description="Update the global workspace product focus statement."
        footerActions={
          <>
            <button type="button" onClick={() => setIsEditFocusModalOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleSaveFocus} className="mapos-btn mapos-btn-primary">
              Save Focus
            </button>
          </>
        }
      >
        <form onSubmit={handleSaveFocus} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Focus Title
            </label>
            <AutoDirectionInput
              value={focusTitle}
              onChange={(e) => setFocusTitle(e.target.value)}
              style={{ minHeight: '44px' }}
              autoFocus
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Focus Description
            </label>
            <AutoDirectionTextarea
              value={focusDesc}
              onChange={(e) => setFocusDesc(e.target.value)}
              rows={4}
            />
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
}
