'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Search as SearchIcon, Filter, FolderKanban, FileText, GitCommit, CheckSquare, Calendar } from 'lucide-react';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import Link from 'next/link';
import { getAutoDirection } from '@/utils/direction';

export default function SearchPage() {
  const { projects, tasks, research, decisions, events } = useData();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterProject, setFilterProject] = useState('');

  const searchResults = React.useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const results: Array<{
      id: string;
      type: 'Project' | 'Task' | 'Research' | 'Decision' | 'Event';
      title: string;
      excerpt: string;
      link: string;
    }> = [];

    // Projects
    if (filterType === 'All' || filterType === 'Project') {
      projects.forEach((p) => {
        if (p.title.toLowerCase().includes(q) || p.productSummary?.toLowerCase().includes(q)) {
          results.push({
            id: p.id,
            type: 'Project',
            title: p.title,
            excerpt: p.productSummary || `Level: ${p.level}`,
            link: `/projects/${p.id}`,
          });
        }
      });
    }

    // Tasks
    if (filterType === 'All' || filterType === 'Task') {
      tasks.forEach((t) => {
        if (filterProject && t.projectId !== filterProject) return;
        if (t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q)) {
          results.push({
            id: t.id,
            type: 'Task',
            title: t.title,
            excerpt: `Project: ${t.projectName} • Section: ${t.section} • Status: ${t.status}`,
            link: `/tasks`,
          });
        }
      });
    }

    // Research
    if (filterType === 'All' || filterType === 'Research') {
      research.forEach((r) => {
        if (filterProject && !r.linkedProjectIds.includes(filterProject)) return;
        if (r.title.toLowerCase().includes(q) || r.question.toLowerCase().includes(q)) {
          results.push({
            id: r.id,
            type: 'Research',
            title: r.title,
            excerpt: r.question,
            link: `/research/${r.id}`,
          });
        }
      });
    }

    // Decisions
    if (filterType === 'All' || filterType === 'Decision') {
      decisions.forEach((d) => {
        if (filterProject && !d.linkedProjectIds.includes(filterProject)) return;
        if (d.title.toLowerCase().includes(q) || d.context.toLowerCase().includes(q)) {
          results.push({
            id: d.id,
            type: 'Decision',
            title: d.title,
            excerpt: d.context,
            link: `/decisions/${d.id}`,
          });
        }
      });
    }

    // Events
    if (filterType === 'All' || filterType === 'Event') {
      events.forEach((e) => {
        if (e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)) {
          results.push({
            id: e.id,
            type: 'Event',
            title: e.title,
            excerpt: `Start: ${e.start.replace('T', ' ')} • ${e.type}`,
            link: `/calendar`,
          });
        }
      });
    }

    return results;
  }, [query, filterType, filterProject, projects, tasks, research, decisions, events]);

  const queryDir = getAutoDirection(query);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Project':
        return <FolderKanban size={16} className="text-blue-400" />;
      case 'Task':
        return <CheckSquare size={16} className="text-amber-400" />;
      case 'Research':
        return <FileText size={16} className="text-green-400" />;
      case 'Decision':
        return <GitCommit size={16} className="text-purple-400" />;
      default:
        return <Calendar size={16} className="text-blue-400" />;
    }
  };

  return (
    <PageContainer>
      <PageHeader
        title="Search"
        subtitle="Global search across MAPOS projects, tasks, research, decisions, and calendar events."
      />

      {/* Main Search Bar */}
      <div className="mapos-box" style={{ padding: '16px', marginBottom: '20px' }}>
        <div style={{ position: 'relative', marginBottom: '14px' }}>
          <SearchIcon size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <AutoDirectionInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your search query in Persian or English..."
            style={{ paddingLeft: '38px', fontSize: '15px' }}
            autoFocus
          />
        </div>

        {/* Compact Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <Filter size={14} /> Filter by:
          </div>

          <select
            className="mapos-select"
            style={{ width: 'auto', fontSize: '12px' }}
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Project">Projects</option>
            <option value="Task">Tasks</option>
            <option value="Research">Research</option>
            <option value="Decision">Decisions</option>
            <option value="Event">Events</option>
          </select>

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
        </div>
      </div>

      {/* Results Header */}
      {query.trim() && (
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
          Found <strong>{searchResults.length}</strong> results for &quot;{query}&quot;
        </div>
      )}

      {/* Search Results List */}
      {!query.trim() ? (
        <div className="mapos-box" style={{ padding: '40px', textAlign: 'center' }}>
          <SearchIcon size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Start typing to search across all workspace resources.</p>
        </div>
      ) : searchResults.length === 0 ? (
        <div className="mapos-box" style={{ padding: '32px', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No resources matched your search query.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {searchResults.map((r) => (
            <Link
              key={`${r.type}-${r.id}`}
              href={r.link}
              className="mapos-box mapos-box-hover"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                  {getTypeIcon(r.type)}
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{r.title}</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{r.excerpt}</p>
              </div>
              <span className="mapos-badge mapos-badge-blue" style={{ fontSize: '11px' }}>{r.type}</span>
            </Link>
          ))}
        </div>
      )}
    </PageContainer>
  );
}
