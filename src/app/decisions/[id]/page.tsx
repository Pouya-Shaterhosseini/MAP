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
import { AlertTriangle } from 'lucide-react';

export default function DecisionDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';
  const { decisions, toggleDecisionProjectLink } = useData();

  const item = decisions.find((d) => d.id === id);

  if (!item) {
    return (
      <PageContainer>
        <div className="mapos-box" style={{ padding: '32px', textAlign: 'center' }}>
          <h3>Decision Item Not Found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>The requested decision ID does not exist.</p>
          <Link href="/decisions" className="mapos-btn mapos-btn-primary mapos-btn-sm" style={{ marginTop: '16px', display: 'inline-flex' }}>
            Back to Decisions List
          </Link>
        </div>
      </PageContainer>
    );
  }

  const contextDir = getAutoDirection(item.context);
  const outcomeDir = getAutoDirection(item.outcome);
  const rationaleDir = getAutoDirection(item.rationale);

  return (
    <PageContainer>
      <PageHeader
        title={item.title}
        subtitle={`Review Date: ${item.reviewDate} • Updated ${item.updatedAt}`}
        breadcrumb={<Link href="/decisions">Decisions</Link>}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {item.criticality === 'Critical' && (
              <span className="mapos-badge mapos-badge-red" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <AlertTriangle size={12} /> Critical
              </span>
            )}
            <Badge
              text={item.status}
              variant={item.status === 'Accepted' ? 'green' : 'amber'}
            />
          </div>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', marginBottom: '24px' }}>
        {/* Context */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Context & Background
          </h4>
          <p style={{ fontSize: '14px', color: 'var(--text-primary)' }} dir={contextDir.dir}>
            {item.context}
          </p>
        </div>

        {/* Decision / Outcome */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Decision / Outcome
          </h4>
          <p style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 500 }} dir={outcomeDir.dir}>
            {item.outcome}
          </p>
        </div>

        {/* Rationale */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Rationale
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }} dir={rationaleDir.dir}>
            {item.rationale}
          </p>
        </div>

        {/* Alternatives */}
        <div className="mapos-box">
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Alternatives Considered
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {item.alternatives}
          </p>
        </div>

        {/* Consequences & Risks */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <div className="mapos-box">
            <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
              Consequences
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {item.consequences}
            </p>
          </div>

          <div className="mapos-box">
            <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
              Risks
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--status-critical-text)' }}>
              {item.risks}
            </p>
          </div>
        </div>
      </div>

      {/* Many-to-Many Linked Projects Component */}
      <LinkedProjects
        linkedProjectIds={item.linkedProjectIds}
        onToggleLink={(projId) => toggleDecisionProjectLink(item.id, projId)}
      />
    </PageContainer>
  );
}
