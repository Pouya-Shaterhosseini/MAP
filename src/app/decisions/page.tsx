'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Plus, GitCommit, Filter, Folder, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { SidePanel } from '@/components/ui/SidePanel';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { useToast } from '@/context/ToastContext';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';

export default function DecisionsListPage() {
  const { decisions, projects, addDecision } = useData();
  const { addToast } = useToast();
  const router = useRouter();

  const [filterProject, setFilterProject] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterCriticality, setFilterCriticality] = useState('');

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<'Proposed' | 'Accepted' | 'Deprecated'>('Accepted');
  const [criticality, setCriticality] = useState<'Normal' | 'Critical'>('Critical');
  const [context, setContext] = useState('');
  const [outcome, setOutcome] = useState('');
  const [rationale, setRationale] = useState('');
  const [reviewDate, setReviewDate] = useState('2026-12-01');

  const filteredDecisions = decisions.filter((d) => {
    if (filterProject && !d.linkedProjectIds.includes(filterProject)) return false;
    if (filterStatus && d.status !== filterStatus) return false;
    if (filterCriticality && d.criticality !== filterCriticality) return false;
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newD = addDecision({
      title,
      status,
      criticality,
      context: context || 'Decision context TBD',
      outcome: outcome || 'Outcome description TBD',
      rationale: rationale || 'Rationale details TBD',
      alternatives: 'Alternatives considered TBD',
      consequences: 'Consequences TBD',
      risks: 'Risks TBD',
      reviewDate: reviewDate || '2026-12-01',
      linkedProjectIds: filterProject ? [filterProject] : [],
      updatedAt: new Date().toISOString().split('T')[0],
    });

    addToast(`Decision "${title}" recorded`);
    setIsPanelOpen(false);
    setTitle('');
    setContext('');
    setOutcome('');
    setRationale('');
    router.push(`/decisions/${newD.id}`);
  };

  return (
    <PageContainer>
      <PageHeader
        title="Decisions"
        subtitle="Independent architectural and strategic decision log across the workspace."
        actions={
          <button onClick={() => setIsPanelOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Decision
          </button>
        }
      />

      {/* Toolbar / Filters */}
      <div
        className="mapos-box"
        style={{
          padding: '12px 16px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)' }}>
          <Filter size={14} /> Filters:
        </div>

        <select
          className="mapos-select"
          style={{ width: 'auto', minWidth: '160px', fontSize: '13px' }}
          value={filterProject}
          onChange={(e) => setFilterProject(e.target.value)}
        >
          <option value="">All Projects</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>

        <select
          className="mapos-select"
          style={{ width: 'auto', minWidth: '140px', fontSize: '13px' }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Proposed">Proposed</option>
          <option value="Accepted">Accepted</option>
          <option value="Deprecated">Deprecated</option>
        </select>

        <select
          className="mapos-select"
          style={{ width: 'auto', minWidth: '140px', fontSize: '13px' }}
          value={filterCriticality}
          onChange={(e) => setFilterCriticality(e.target.value)}
        >
          <option value="">All Criticality</option>
          <option value="Normal">Normal</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      {/* Decisions List */}
      {filteredDecisions.length === 0 ? (
        <div className="mapos-box" style={{ padding: '32px', textAlign: 'center' }}>
          <GitCommit size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No decision items match the selected criteria.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredDecisions.map((d) => (
            <Link
              key={d.id}
              href={`/decisions/${d.id}`}
              className="mapos-box mapos-box-hover"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{d.title}</h3>
                  {d.criticality === 'Critical' && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--status-critical-text)', fontSize: '11px', fontWeight: 600 }}>
                      <AlertTriangle size={12} /> Critical
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{d.outcome || d.context}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Badge text={d.status} variant={d.status === 'Accepted' ? 'green' : 'amber'} />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Folder size={13} /> {d.linkedProjectIds.length} projects
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Review: {d.reviewDate}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Create Decision Side Panel */}
      <SidePanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        title="Record New Decision"
        footerActions={
          <>
            <button type="button" onClick={() => setIsPanelOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleCreate} className="mapos-btn mapos-btn-primary">
              Record Decision
            </button>
          </>
        }
      >
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Decision Title
            </label>
            <AutoDirectionInput
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Adopt Next.js App Router for MAPOS"
              autoFocus
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Status
              </label>
              <select className="mapos-select" value={status} onChange={(e) => setStatus(e.target.value as any)}>
                <option value="Proposed">Proposed</option>
                <option value="Accepted">Accepted</option>
                <option value="Deprecated">Deprecated</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Criticality
              </label>
              <select className="mapos-select" value={criticality} onChange={(e) => setCriticality(e.target.value as any)}>
                <option value="Normal">Normal</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Context
            </label>
            <AutoDirectionTextarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Describe background context..."
              rows={2}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Decision / Outcome
            </label>
            <AutoDirectionTextarea
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              placeholder="What was decided?"
              rows={2}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Rationale
            </label>
            <AutoDirectionTextarea
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              placeholder="Why was this decision chosen?"
              rows={2}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Review Date
            </label>
            <input
              type="date"
              className="mapos-input"
              value={reviewDate}
              onChange={(e) => setReviewDate(e.target.value)}
            />
          </div>
        </form>
      </SidePanel>
    </PageContainer>
  );
}
