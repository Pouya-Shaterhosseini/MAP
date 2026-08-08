'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Plus, FileText, Filter, Folder } from 'lucide-react';
import Link from 'next/link';
import { SidePanel } from '@/components/ui/SidePanel';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { useToast } from '@/context/ToastContext';
import { useRouter } from 'next/navigation';

export default function ResearchListPage() {
  const { research, projects, addResearch } = useData();
  const { addToast } = useToast();
  const router = useRouter();

  const [filterProject, setFilterProject] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('User Study');
  const [status, setStatus] = useState<'Draft' | 'Active' | 'Completed'>('Active');
  const [question, setQuestion] = useState('');
  const [method, setMethod] = useState('');
  const [summary, setSummary] = useState('');

  const filteredResearch = research.filter((r) => {
    if (filterProject && !r.linkedProjectIds.includes(filterProject)) return false;
    if (filterStatus && r.status !== filterStatus) return false;
    if (filterType && r.type !== filterType) return false;
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newR = addResearch({
      title,
      type,
      status,
      question: question || 'Research question TBD',
      method: method || 'Methodology details TBD',
      findings: 'Findings summary TBD',
      summary: summary || 'Research summary TBD',
      limitations: 'Limitations TBD',
      linkedProjectIds: filterProject ? [filterProject] : [],
      updatedAt: new Date().toISOString().split('T')[0],
    });

    addToast(`Research item "${title}" created`);
    setIsPanelOpen(false);
    setTitle('');
    setQuestion('');
    setMethod('');
    setSummary('');
    router.push(`/research/${newR.id}`);
  };

  return (
    <PageContainer>
      <PageHeader
        title="Research"
        subtitle="Independent research items and user studies across workspace projects."
        actions={
          <button onClick={() => setIsPanelOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Research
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
          <option value="Draft">Draft</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          className="mapos-select"
          style={{ width: 'auto', minWidth: '140px', fontSize: '13px' }}
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="User Study">User Study</option>
          <option value="Technical Benchmark">Technical Benchmark</option>
          <option value="Market Analysis">Market Analysis</option>
        </select>
      </div>

      {/* Research List */}
      {filteredResearch.length === 0 ? (
        <div className="mapos-box" style={{ padding: '32px', textAlign: 'center' }}>
          <FileText size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No research items match the selected criteria.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredResearch.map((r) => (
            <Link
              key={r.id}
              href={`/research/${r.id}`}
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
                <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{r.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{r.question}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="mapos-badge mapos-badge-blue">{r.type}</span>
                <span className={`mapos-badge ${r.status === 'Completed' ? 'mapos-badge-green' : 'mapos-badge-amber'}`}>
                  {r.status}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Folder size={13} /> {r.linkedProjectIds.length} projects
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{r.updatedAt}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Create Research Side Panel */}
      <SidePanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        title="Create New Research"
        footerActions={
          <>
            <button type="button" onClick={() => setIsPanelOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleCreate} className="mapos-btn mapos-btn-primary">
              Create Research
            </button>
          </>
        }
      >
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Research Title
            </label>
            <AutoDirectionInput
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Dual-Language Navigation Benchmark"
              autoFocus
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Type
              </label>
              <select className="mapos-select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="User Study">User Study</option>
                <option value="Technical Benchmark">Technical Benchmark</option>
                <option value="Market Analysis">Market Analysis</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Status
              </label>
              <select className="mapos-select" value={status} onChange={(e) => setStatus(e.target.value as any)}>
                <option value="Draft">Draft</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Research Question
            </label>
            <AutoDirectionTextarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="What core question does this research answer?"
              rows={2}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Methodology
            </label>
            <AutoDirectionTextarea
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              placeholder="Describe research methods used..."
              rows={2}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Summary
            </label>
            <AutoDirectionTextarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief summary of findings..."
              rows={3}
            />
          </div>
        </form>
      </SidePanel>
    </PageContainer>
  );
}
