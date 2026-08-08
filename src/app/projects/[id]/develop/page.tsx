'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProjectNav } from '@/components/projects/ProjectNav';
import { useData, TaskPriority } from '@/context/DataContext';
import { useParams, useRouter } from 'next/navigation';
import { TaskRow } from '@/components/ui/TaskRow';
import { Plus, Code } from 'lucide-react';
import Link from 'next/link';
import { Modal } from '@/components/ui/Modal';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { useToast } from '@/context/ToastContext';

export default function ProjectDevelopPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : '';
  const { projects, tasks, addTask } = useData();
  const { addToast } = useToast();

  const project = projects.find((p) => p.id === id);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [assignee, setAssignee] = useState('Pouya');
  const [priority, setPriority] = useState<TaskPriority>('High');
  const [dueDate, setDueDate] = useState('2026-08-22');

  if (!project) {
    return (
      <PageContainer>
        <p>Project not found.</p>
      </PageContainer>
    );
  }

  const developTasks = tasks.filter((t) => t.projectId === project.id && t.section === 'Develop');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    addTask({
      title: taskTitle,
      projectId: project.id,
      projectName: project.title,
      section: 'Develop',
      status: 'Open',
      assignee,
      priority,
      dueDate,
      description: taskDesc,
    });

    addToast(`Develop task "${taskTitle}" created`);
    setIsTaskModalOpen(false);
    setTaskTitle('');
    setTaskDesc('');
  };

  return (
    <PageContainer>
      <PageHeader
        title={`${project.title} — Develop`}
        subtitle="Manage technical architecture, infrastructure, dependencies, and code development."
        breadcrumb={<Link href="/projects">Projects</Link>}
        actions={
          <button onClick={() => setIsTaskModalOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Develop Task
          </button>
        }
      />

      <ProjectNav projectId={project.id} />

      {/* Develop Specification Cards with Technical Font */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Code size={16} style={{ color: 'var(--accent-primary)' }} /> Technical Overview
          </h4>
          <p className="font-tech-en" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {project.developSummary || 'Technical overview not defined yet.'}
          </p>
        </div>

        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Architecture & Tech Stack
          </h4>
          <p className="font-tech-en" style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Frontend: Next.js 14 (App Router), React, TypeScript<br />
            Icons: Lucide-react<br />
            Styling: CSS Variables & Modules<br />
            State: Context API (Font, Data, Toast, Auth)
          </p>
        </div>

        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Infrastructure & Dependencies
          </h4>
          <p className="font-tech-en" style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Node.js runtime v20+<br />
            Zero external UI libraries introduced<br />
            Automatic text direction detection hook (RTL/LTR)
          </p>
        </div>

        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Technical Risks
          </h4>
          <p className="font-tech-en" style={{ fontSize: '12px', color: 'var(--status-critical-text)', lineHeight: '1.6' }}>
            - Text overflow in narrow tablet viewports<br />
            - Font fallback rendering across legacy browsers
          </p>
        </div>
      </div>

      {/* Develop Tasks */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
          Develop Tasks ({developTasks.length})
        </h3>
        <button onClick={() => setIsTaskModalOpen(true)} className="mapos-btn mapos-btn-secondary mapos-btn-sm">
          <Plus size={14} /> New Develop Task
        </button>
      </div>

      {developTasks.length === 0 ? (
        <div className="mapos-box" style={{ padding: '24px', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No Develop tasks created yet.</p>
        </div>
      ) : (
        developTasks.map((t) => <TaskRow key={t.id} task={t} onClick={() => router.push('/tasks')} />)
      )}

      {/* Task Creation Modal */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Create New Develop Task"
        description={`This task will automatically be assigned to Project: "${project.title}" and Section: "Develop".`}
        footerActions={
          <>
            <button type="button" onClick={() => setIsTaskModalOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleCreateTask} className="mapos-btn mapos-btn-primary">
              Create Task
            </button>
          </>
        }
      >
        <form onSubmit={handleCreateTask} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Task Title
            </label>
            <AutoDirectionInput
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="e.g. Implement API endpoint for Develop tasks"
              autoFocus
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Description
            </label>
            <AutoDirectionTextarea
              value={taskDesc}
              onChange={(e) => setTaskDesc(e.target.value)}
              placeholder="Provide technical details..."
              rows={3}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Assignee
              </label>
              <select className="mapos-select" value={assignee} onChange={(e) => setAssignee(e.target.value)}>
                <option value="Pouya">Pouya N.</option>
                <option value="Sarah">Sarah K.</option>
                <option value="Reza">Reza M.</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Priority
              </label>
              <select className="mapos-select" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Due Date
            </label>
            <input
              type="date"
              className="mapos-input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
}
