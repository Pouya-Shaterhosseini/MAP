'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProjectNav } from '@/components/projects/ProjectNav';
import { useData } from '@/context/DataContext';
import { useParams, useRouter } from 'next/navigation';
import { TaskRow } from '@/components/ui/TaskRow';
import { Lightbulb, Package, Megaphone, Code, ArrowRight, FileText, GitCommit, Plus } from 'lucide-react';
import Link from 'next/link';

export default function ProjectOverviewPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : '';
  const { projects, tasks, research, decisions } = useData();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <PageContainer>
        <div className="mapos-box" style={{ padding: '40px', textAlign: 'center' }}>
          <h3>Project Not Found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>The requested project ID does not exist.</p>
          <Link href="/projects" className="mapos-btn mapos-btn-primary mapos-btn-sm" style={{ marginTop: '16px', display: 'inline-flex' }}>
            Back to Projects
          </Link>
        </div>
      </PageContainer>
    );
  }

  const projectTasks = tasks.filter((t) => t.projectId === project.id);
  const linkedResearch = research.filter((r) => r.linkedProjectIds.includes(project.id));
  const linkedDecisions = decisions.filter((d) => d.linkedProjectIds.includes(project.id));

  const sections = [
    {
      name: 'Idea',
      summary: project.ideaSummary || 'Define core problem, competitive advantages, and market needs.',
      path: `/projects/${project.id}/idea`,
      icon: Lightbulb,
      taskCount: projectTasks.filter((t) => t.section === 'Idea').length,
    },
    {
      name: 'Product',
      summary: project.productSummary || 'Scope, user value proposition, metrics, and roadmap.',
      path: `/projects/${project.id}/product`,
      icon: Package,
      taskCount: projectTasks.filter((t) => t.section === 'Product').length,
    },
    {
      name: 'Marketing',
      summary: project.marketingSummary || 'Target audience, positioning, channels, and campaign notes.',
      path: `/projects/${project.id}/marketing`,
      icon: Megaphone,
      taskCount: projectTasks.filter((t) => t.section === 'Marketing').length,
    },
    {
      name: 'Develop',
      summary: project.developSummary || 'Technical architecture, frontend/backend stack, and technical risks.',
      path: `/projects/${project.id}/develop`,
      icon: Code,
      taskCount: projectTasks.filter((t) => t.section === 'Develop').length,
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title={project.title}
        subtitle={`Level: ${project.level} • Updated ${project.lastUpdated}`}
        breadcrumb={<Link href="/projects">Projects</Link>}
        actions={
          <span className="mapos-badge mapos-badge-blue" style={{ fontSize: '13px', padding: '6px 12px' }}>
            {project.level}
          </span>
        }
      />

      <ProjectNav projectId={project.id} />

      {/* SECTION A: SECTION SUMMARIES */}
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
        Section Summaries
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '16px',
          marginBottom: '32px',
        }}
      >
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.name}
              className="mapos-box mapos-box-hover"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '160px' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon size={18} style={{ color: 'var(--accent-primary)' }} />
                    <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{sec.name}</h4>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{sec.taskCount} tasks</span>
                </div>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {sec.summary}
                </p>
              </div>

              <Link
                href={sec.path}
                className="mapos-btn mapos-btn-secondary mapos-btn-sm"
                style={{ alignSelf: 'flex-start', marginTop: '12px', fontSize: '12px' }}
              >
                Open {sec.name} <ArrowRight size={12} />
              </Link>
            </div>
          );
        })}
      </div>

      {/* SECTION B: ALL PROJECT TASKS */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
          All Project Tasks ({projectTasks.length})
        </h3>
      </div>
      {projectTasks.length === 0 ? (
        <div className="mapos-box" style={{ padding: '20px', textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No tasks found for this project yet.</p>
        </div>
      ) : (
        <div style={{ marginBottom: '32px' }}>
          {projectTasks.map((t) => (
            <TaskRow key={t.id} task={t} onClick={() => router.push('/tasks')} />
          ))}
        </div>
      )}

      {/* SECTION C & D: LINKED RESEARCH & DECISIONS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Linked Research */}
        <div className="mapos-box">
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <FileText size={16} /> Linked Research ({linkedResearch.length})
          </h4>
          {linkedResearch.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No research items linked to this project.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {linkedResearch.map((r) => (
                <Link
                  key={r.id}
                  href={`/research/${r.id}`}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{r.title}</span>
                  <span className="mapos-badge mapos-badge-blue" style={{ fontSize: '11px' }}>
                    {r.status}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Linked Decisions */}
        <div className="mapos-box">
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <GitCommit size={16} /> Linked Decisions ({linkedDecisions.length})
          </h4>
          {linkedDecisions.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No decision items linked to this project.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {linkedDecisions.map((d) => (
                <Link
                  key={d.id}
                  href={`/decisions/${d.id}`}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{d.title}</span>
                  <span className="mapos-badge mapos-badge-amber" style={{ fontSize: '11px' }}>
                    {d.status}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
