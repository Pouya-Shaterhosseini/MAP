'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProjectNav } from '@/components/projects/ProjectNav';
import { useData, TaskPriority } from '@/context/DataContext';
import { useParams, useRouter } from 'next/navigation';
import { TaskRow } from '@/components/ui/TaskRow';
import { Plus, Package } from 'lucide-react';
import Link from 'next/link';
import { Modal } from '@/components/ui/Modal';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { useToast } from '@/context/ToastContext';

export default function ProjectProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : '';
  const { projects, tasks, addTask } = useData();
  const { addToast } = useToast();

  const project = projects.find((p) => p.id === id);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [assignee, setAssignee] = useState('Sarah');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [dueDate, setDueDate] = useState('2026-08-18');

  if (!project) {
    return (
      <PageContainer>
        <p>Project not found.</p>
      </PageContainer>
    );
  }

  const productTasks = tasks.filter((t) => t.projectId === project.id && t.section === 'Product');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    addTask({
      title: taskTitle,
      projectId: project.id,
      projectName: project.title,
      section: 'Product',
      status: 'Open',
      assignee,
      priority,
      dueDate,
      description: taskDesc,
    });

    addToast(`Product task "${taskTitle}" created`);
    setIsTaskModalOpen(false);
    setTaskTitle('');
    setTaskDesc('');
  };

  return (
    <PageContainer>
      <PageHeader
        title={`${project.title} — Product`}
        subtitle="Define Product specifications, scope, metrics, and roadmap."
        breadcrumb={<Link href="/projects">Projects</Link>}
        actions={
          <button onClick={() => setIsTaskModalOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Product Task
          </button>
        }
      />

      <ProjectNav projectId={project.id} />

      {/* Product Specification Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Package size={16} style={{ color: 'var(--accent-primary)' }} /> Product Summary
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {project.productSummary || 'Product summary not defined yet.'}
          </p>
        </div>

        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Users & Target Segment
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Product Managers, Tech Leads, and software teams collaborating in dual-language English/Persian environments.
          </p>
        </div>

        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Value Proposition & Scope
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Information-dense interface with zero clutter, strict 6-batch architectural consistency, and fast execution.
          </p>
        </div>

        <div className="mapos-box">
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Metrics & Success Criteria
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Sub-100ms page navigation, 100% text auto-direction accuracy, and zero broken interactive states.
          </p>
        </div>
      </div>

      {/* Product Tasks */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
          Product Tasks ({productTasks.length})
        </h3>
        <button onClick={() => setIsTaskModalOpen(true)} className="mapos-btn mapos-btn-secondary mapos-btn-sm">
          <Plus size={14} /> New Product Task
        </button>
      </div>

      {productTasks.length === 0 ? (
        <div className="mapos-box" style={{ padding: '24px', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No Product tasks created yet.</p>
        </div>
      ) : (
        productTasks.map((t) => <TaskRow key={t.id} task={t} onClick={() => router.push('/tasks')} />)
      )}

      {/* Task Creation Modal */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Create New Product Task"
        description={`This task will automatically be assigned to Project: "${project.title}" and Section: "Product".`}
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
              placeholder="e.g. Write user stories for Product section"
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
              placeholder="Provide details about this task..."
              rows={3}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Assignee
              </label>
              <select className="mapos-select" value={assignee} onChange={(e) => setAssignee(e.target.value)}>
                <option value="Sarah">Sarah K.</option>
                <option value="Pouya">Pouya N.</option>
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
