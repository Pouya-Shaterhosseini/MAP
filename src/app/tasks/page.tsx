'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData, TaskItem, TaskStatus, TaskPriority, TaskSection } from '@/context/DataContext';
import { TaskRow } from '@/components/ui/TaskRow';
import { Filter, Search, CheckSquare, Plus } from 'lucide-react';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { SidePanel } from '@/components/ui/SidePanel';
import { Modal } from '@/components/ui/Modal';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';

export default function TasksListPage() {
  const { tasks, projects, updateTask, addTask } = useData();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<'Open' | 'Mine' | 'All' | 'Completed'>('Open');

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterProject, setFilterProject] = useState('');
  const [filterSection, setFilterSection] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  // Task Detail Side Panel State
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);

  // New Task Modal State
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProjectId, setNewProjectId] = useState(projects[0]?.id || '');
  const [newSection, setNewSection] = useState<TaskSection>('Idea');
  const [newAssignee, setNewAssignee] = useState('Pouya');
  const [newPriority, setNewPriority] = useState<TaskPriority>('Medium');
  const [newDueDate, setNewDueDate] = useState('2026-08-15');
  const [newDesc, setNewDesc] = useState('');

  const filteredTasks = tasks.filter((t) => {
    // Tab filters
    if (activeTab === 'Open' && t.status === 'Completed') return false;
    if (activeTab === 'Completed' && t.status !== 'Completed') return false;
    if (activeTab === 'Mine' && user?.displayName && !t.assignee.toLowerCase().includes(user.username.toLowerCase())) {
      if (!t.assignee.includes('Pouya')) return false;
    }

    // Explicit Dropdown & Search Filters
    if (searchQuery.trim() && !t.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterProject && t.projectId !== filterProject) return false;
    if (filterSection && t.section !== filterSection) return false;
    if (filterAssignee && t.assignee !== filterAssignee) return false;
    if (filterStatus && t.status !== filterStatus) return false;
    if (filterPriority && t.priority !== filterPriority) return false;

    return true;
  });

  const handleUpdateTaskStatus = (newStatus: TaskStatus) => {
    if (!selectedTask) return;
    updateTask(selectedTask.id, { status: newStatus });
    setSelectedTask({ ...selectedTask, status: newStatus });
    addToast(`Task "${selectedTask.title}" updated to ${newStatus}`);
  };

  const handleCreateNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const proj = projects.find((p) => p.id === newProjectId) || projects[0];

    addTask({
      title: newTitle,
      projectId: proj.id,
      projectName: proj.title,
      section: newSection,
      status: 'Open',
      assignee: newAssignee,
      priority: newPriority,
      dueDate: newDueDate,
      description: newDesc,
    });

    addToast(`Task "${newTitle}" created successfully`);
    setIsNewTaskModalOpen(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <PageContainer>
      <PageHeader
        title="Tasks"
        subtitle="Workspace-wide task execution matrix filtered by Project and Section."
        actions={
          <button onClick={() => setIsNewTaskModalOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Task
          </button>
        }
      />

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '20px',
        }}
      >
        {(['Open', 'Mine', 'All', 'Completed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? 'var(--accent-primary)' : 'var(--text-secondary)',
              borderBottom: activeTab === tab ? '2px solid var(--accent-primary)' : '2px solid transparent',
              background: 'none',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              cursor: 'pointer',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Toolbar / Search & Filters */}
      <div
        className="mapos-box"
        style={{
          padding: '12px 16px',
          marginBottom: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <AutoDirectionInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Tasks across projects and sections..."
            style={{ paddingLeft: '36px' }}
          />
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <Filter size={14} /> Filter by:
          </div>

          <select
            className="mapos-select"
            style={{ width: 'auto', fontSize: '12px' }}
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
            style={{ width: 'auto', fontSize: '12px' }}
            value={filterSection}
            onChange={(e) => setFilterSection(e.target.value)}
          >
            <option value="">All Sections</option>
            <option value="Idea">Idea</option>
            <option value="Product">Product</option>
            <option value="Marketing">Marketing</option>
            <option value="Develop">Develop</option>
          </select>

          <select
            className="mapos-select"
            style={{ width: 'auto', fontSize: '12px' }}
            value={filterAssignee}
            onChange={(e) => setFilterAssignee(e.target.value)}
          >
            <option value="">All Assignees</option>
            <option value="Pouya">Pouya N.</option>
            <option value="Sarah">Sarah K.</option>
            <option value="Reza">Reza M.</option>
          </select>

          <select
            className="mapos-select"
            style={{ width: 'auto', fontSize: '12px' }}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Blocked">Blocked</option>
          </select>

          <select
            className="mapos-select"
            style={{ width: 'auto', fontSize: '12px' }}
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <div className="mapos-box" style={{ padding: '32px', textAlign: 'center' }}>
          <CheckSquare size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No tasks match the specified filters.</p>
        </div>
      ) : (
        filteredTasks.map((t) => <TaskRow key={t.id} task={t} onClick={() => setSelectedTask(t)} />)
      )}

      {/* Global New Task Modal */}
      <Modal
        isOpen={isNewTaskModalOpen}
        onClose={() => setIsNewTaskModalOpen(false)}
        title="Create New Task"
        description="Add a new task assigned to a Project and Section."
        footerActions={
          <>
            <button type="button" onClick={() => setIsNewTaskModalOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleCreateNewTask} className="mapos-btn mapos-btn-primary">
              Create Task
            </button>
          </>
        }
      >
        <form onSubmit={handleCreateNewTask} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Task Title
            </label>
            <AutoDirectionInput
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Conduct usability testing"
              autoFocus
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Project
              </label>
              <select className="mapos-select" value={newProjectId} onChange={(e) => setNewProjectId(e.target.value)}>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Project Section
              </label>
              <select className="mapos-select" value={newSection} onChange={(e) => setNewSection(e.target.value as TaskSection)}>
                <option value="Idea">Idea</option>
                <option value="Product">Product</option>
                <option value="Marketing">Marketing</option>
                <option value="Develop">Develop</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Assignee
              </label>
              <select className="mapos-select" value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)}>
                <option value="Pouya">Pouya N.</option>
                <option value="Sarah">Sarah K.</option>
                <option value="Reza">Reza M.</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Priority
              </label>
              <select className="mapos-select" value={newPriority} onChange={(e) => setNewPriority(e.target.value as TaskPriority)}>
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
              value={newDueDate}
              onChange={(e) => setNewDueDate(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Description
            </label>
            <AutoDirectionTextarea
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Task details..."
              rows={3}
            />
          </div>
        </form>
      </Modal>

      {/* Task Detail Side Panel */}
      {selectedTask && (
        <SidePanel
          isOpen={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          title="Task Detail"
          footerActions={
            <button onClick={() => setSelectedTask(null)} className="mapos-btn mapos-btn-secondary">
              Close
            </button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
                {selectedTask.title}
              </h3>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Badge text={selectedTask.section} variant="blue" />
                <Badge text={selectedTask.status} variant={selectedTask.status === 'Completed' ? 'green' : 'amber'} />
                <Badge text={`Priority: ${selectedTask.priority}`} variant={selectedTask.priority === 'Critical' ? 'red' : 'gray'} />
              </div>
            </div>

            <div className="mapos-box" style={{ padding: '12px 16px' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Project Context</div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--accent-primary)' }}>
                {selectedTask.projectName}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Status Action
                </label>
                <select
                  className="mapos-select"
                  value={selectedTask.status}
                  onChange={(e) => handleUpdateTaskStatus(e.target.value as TaskStatus)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Blocked">Blocked</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Assignee
                </label>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', paddingTop: '6px' }}>
                  {selectedTask.assignee}
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Description
              </label>
              <div className="mapos-box" style={{ padding: '12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {selectedTask.description || 'No description provided for this task.'}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Due Date
              </label>
              <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{selectedTask.dueDate}</div>
            </div>
          </div>
        </SidePanel>
      )}
    </PageContainer>
  );
}
