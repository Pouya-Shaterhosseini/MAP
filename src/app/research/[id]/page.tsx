'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { LinkedProjects } from '@/components/ui/LinkedProjects';
import { Badge } from '@/components/ui/Badge';
import { getAutoDirection } from '@/utils/direction';

export default function ResearchDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';
  const { research, toggleResearchProjectLink } = useData();

  const item = research.find((r) => r.id === id);

  if (!item) {
    return (
      <PageContainer>
        <div className="mapos-box" style={{ padding: '32px', textAlign: 'center' }}>
          <h3>Research Item Not Found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>The requested research ID does not exist.</p>
          <Link href="/research" className="mapos-btn mapos-btn-primary mapos-btn-sm" style={{ marginTop: '16px', display: 'inline-flex' }}>
            Back to Research List
          </Link>
        </div>
      </PageContainer>
    );
  }

  const questionDir = getAutoDirection(item.question);
  const summaryDir = getAutoDirection(item.summary);
  const findingsDir = getAutoDirection(item.findings);

  return (
    <PageContainer>
      <PageHeader
        title={item.title}
        subtitle={`Type: ${item.type} • Updated ${item.updatedAt}`}
        breadcrumb={<Link href="/research">Research</Link>}
        actions={
          <Badge
            text={item.status}
            variant={item.status === 'Completed' ? 'green' : 'amber'}
          />
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', marginBottom: '24px' }}>
        {/* Research Question */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Research Question
          </h4>
          <p style={{ fontSize: '15px', color: 'var(--text-primary)', fontWeight: 500 }} dir={questionDir.dir}>
            {item.question}
          </p>
        </div>

        {/* Method */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Methodology
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {item.method}
          </p>
        </div>

        {/* Findings */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Findings
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }} dir={findingsDir.dir}>
            {item.findings}
          </p>
        </div>

        {/* Summary */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Summary
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }} dir={summaryDir.dir}>
            {item.summary}
          </p>
        </div>

        {/* Limitations */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Limitations
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            {item.limitations}
          </p>
        </div>
      </div>

      {/* Many-to-Many Linked Projects Component */}
      <LinkedProjects
        linkedProjectIds={item.linkedProjectIds}
        onToggleLink={(projId) => toggleResearchProjectLink(item.id, projId)}
      />
    </PageContainer>
  );
}
