'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Plus, FolderKanban, CheckSquare, Clock } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';

export default function ProjectsPage() {
  const { projects, addProject } = useData();
  const { addToast } = useToast();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('Level 1');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newProj = addProject(title, level);
    addToast(`Project "${newProj.title}" created successfully`);
    setIsModalOpen(false);
    setTitle('');
    setLevel('Level 1');
    router.push(`/projects/${newProj.id}`);
  };

  return (
    <PageContainer>
      <PageHeader
        title="Projects"
        subtitle="Manage workspace projects across Idea, Product, Marketing, and Develop stages."
        actions={
          <button onClick={() => setIsModalOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Project
          </button>
        }
      />

      {projects.length === 0 ? (
        <div className="mapos-box" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <FolderKanban size={40} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>No projects created yet</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Get started by creating your first workspace project.
          </p>
          <button onClick={() => setIsModalOpen(true)} className="mapos-btn mapos-btn-primary mapos-btn-sm">
            <Plus size={14} /> New Project
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => router.push(`/projects/${p.id}`)}
              className="mapos-box mapos-box-hover"
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '180px' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>{p.title}</h3>
                  <span className="mapos-badge mapos-badge-blue">{p.level}</span>
                </div>
                <p
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {p.productSummary || p.ideaSummary || 'No summary available.'}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckSquare size={14} />
                  <span>{p.openTasks} open tasks</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} />
                  <span>Updated {p.lastUpdated}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Centered Create Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
        description="Specify basic project details to set up the project workspace."
        footerActions={
          <>
            <button type="button" onClick={() => setIsModalOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleCreate} className="mapos-btn mapos-btn-primary">
              Create Project
            </button>
          </>
        }
      >
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Project Title
            </label>
            <AutoDirectionInput
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. MAPOS Mobile App"
              autoFocus
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Project Level
            </label>
            <select className="mapos-select" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="Level 1">Level 1 — Exploration</option>
              <option value="Level 2">Level 2 — Specification</option>
              <option value="Level 3">Level 3 — Development</option>
              <option value="Production">Production — Live</option>
            </select>
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
}
