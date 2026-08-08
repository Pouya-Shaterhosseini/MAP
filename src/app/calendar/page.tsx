'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData, CalendarEvent, TaskItem } from '@/context/DataContext';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Plus, CheckSquare } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { AutoDirectionInput } from '@/components/ui/AutoDirectionInput';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { useToast } from '@/context/ToastContext';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export default function CalendarPage() {
  const { events, tasks, addEvent } = useData();
  const { addToast } = useToast();

  // Dynamic Month & Year state (Default: August 2026)
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(7); // August (0-indexed: 7)

  // Event modal state
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  // New Event Form State
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('2026-08-14T10:00');
  const [end, setEnd] = useState('2026-08-14T11:00');
  const [allDay, setAllDay] = useState(false);
  const [timezone, setTimezone] = useState('UTC+02:00 (Tehran / Berlin)');
  const [type, setType] = useState('Meeting');
  const [reminder, setReminder] = useState('15 minutes before');
  const [description, setDescription] = useState('');

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonthIndex((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonthIndex((prev) => prev + 1);
    }
  };

  const handleToday = () => {
    setCurrentYear(2026);
    setCurrentMonthIndex(7);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addEvent({
      title,
      start,
      end,
      allDay,
      timezone,
      type,
      reminder,
      description,
    });

    addToast(`Event "${title}" created`);
    setIsEventModalOpen(false);
    setTitle('');
    setDescription('');
  };

  // Calculate days & weekday offset for active month
  const totalDaysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const startDayOfWeek = new Date(currentYear, currentMonthIndex, 1).getDay();

  const daysInMonth = Array.from({ length: totalDaysInMonth }, (_, i) => i + 1);
  const paddingDays = Array.from({ length: startDayOfWeek }, (_, i) => i);

  const formatMonthNum = (currentMonthIndex + 1).toString().padStart(2, '0');

  const getEventsForDay = (day: number) => {
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    const datePrefix = `${currentYear}-${formatMonthNum}-${dayStr}`;
    return events.filter((e) => e.start.startsWith(datePrefix));
  };

  const getTasksForDay = (day: number) => {
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    const datePrefix = `${currentYear}-${formatMonthNum}-${dayStr}`;
    return tasks.filter((t) => t.dueDate === datePrefix);
  };

  return (
    <PageContainer>
      <PageHeader
        title="Calendar"
        subtitle="Manage upcoming events and track project task due dates."
        actions={
          <button onClick={() => setIsEventModalOpen(true)} className="mapos-btn mapos-btn-primary">
            <Plus size={16} /> New Event
          </button>
        }
      />

      {/* Controls Header */}
      <div
        className="mapos-box"
        style={{
          padding: '12px 16px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={handlePrevMonth} className="mapos-btn mapos-btn-secondary mapos-btn-sm" title="Previous Month">
            <ChevronLeft size={16} />
          </button>
          <button onClick={handleToday} className="mapos-btn mapos-btn-secondary mapos-btn-sm">
            Today
          </button>
          <button onClick={handleNextMonth} className="mapos-btn mapos-btn-secondary mapos-btn-sm" title="Next Month">
            <ChevronRight size={16} />
          </button>

          {/* Month & Year Selectors */}
          <div style={{ display: 'flex', gap: '6px', marginLeft: '8px' }}>
            <select
              className="mapos-select"
              style={{ width: 'auto', fontSize: '13px', fontWeight: 600 }}
              value={currentMonthIndex}
              onChange={(e) => setCurrentMonthIndex(parseInt(e.target.value))}
            >
              {MONTH_NAMES.map((m, idx) => (
                <option key={m} value={idx}>
                  {m}
                </option>
              ))}
            </select>

            <select
              className="mapos-select"
              style={{ width: 'auto', fontSize: '13px', fontWeight: 600 }}
              value={currentYear}
              onChange={(e) => setCurrentYear(parseInt(e.target.value))}
            >
              {[2025, 2026, 2027, 2028].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>Event</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--status-progress-text)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>Task Due Date</span>
          </div>
        </div>
      </div>

      {/* Month Calendar Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '8px',
        }}
      >
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div
            key={d}
            style={{
              padding: '8px',
              textAlign: 'center',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            {d}
          </div>
        ))}

        {/* Start Day Padding Cells */}
        {paddingDays.map((pad) => (
          <div
            key={`pad-${pad}`}
            className="mapos-box"
            style={{
              minHeight: '100px',
              padding: '8px',
              opacity: 0.3,
              backgroundColor: 'var(--bg-muted)',
            }}
          />
        ))}

        {/* Calendar Days */}
        {daysInMonth.map((day) => {
          const dayEvents = getEventsForDay(day);
          const dayTasks = getTasksForDay(day);
          const isToday = currentYear === 2026 && currentMonthIndex === 7 && day === 8;

          return (
            <div
              key={day}
              className="mapos-box"
              style={{
                minHeight: '100px',
                padding: '8px',
                backgroundColor: isToday ? 'rgba(59, 130, 246, 0.08)' : 'var(--bg-surface)',
                borderColor: isToday ? 'var(--accent-primary)' : 'var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: isToday ? 700 : 500, color: isToday ? 'var(--accent-primary)' : 'var(--text-secondary)', marginBottom: '6px' }}>
                {day}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, overflowY: 'auto' }}>
                {/* Events */}
                {dayEvents.map((evt) => (
                  <div
                    key={evt.id}
                    onClick={() => setSelectedEvent(evt)}
                    style={{
                      padding: '3px 6px',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(59, 130, 246, 0.2)',
                      borderLeft: '3px solid var(--accent-primary)',
                      fontSize: '11px',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                    title={evt.title}
                  >
                    <CalendarIcon size={10} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {evt.title}
                    </span>
                  </div>
                ))}

                {/* Tasks */}
                {dayTasks.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      padding: '3px 6px',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(245, 158, 11, 0.2)',
                      borderLeft: '3px solid var(--status-progress-text)',
                      fontSize: '11px',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                    title={`Task due: ${t.title}`}
                  >
                    <CheckSquare size={10} style={{ color: 'var(--status-progress-text)', flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {t.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* New Event Modal */}
      <Modal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        title="Schedule New Event"
        footerActions={
          <>
            <button type="button" onClick={() => setIsEventModalOpen(false)} className="mapos-btn mapos-btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleCreateEvent} className="mapos-btn mapos-btn-primary">
              Save Event
            </button>
          </>
        }
      >
        <form onSubmit={handleCreateEvent} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Event Title
            </label>
            <AutoDirectionInput
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. MAPOS Architecture Review"
              autoFocus
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Start
              </label>
              <input
                type="datetime-local"
                className="mapos-input"
                value={start}
                onChange={(e) => setStart(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                End
              </label>
              <input
                type="datetime-local"
                className="mapos-input"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Event Type
              </label>
              <select className="mapos-select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Architecture Review">Architecture Review</option>
                <option value="Sync">Sync</option>
                <option value="Sprint Planning">Sprint Planning</option>
                <option value="Demo">Demo</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Timezone
              </label>
              <select className="mapos-select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option value="UTC+02:00 (Tehran / Berlin)">UTC+02:00 (Tehran / Berlin)</option>
                <option value="UTC+00:00 (London)">UTC+00:00 (London)</option>
                <option value="UTC-05:00 (New York)">UTC-05:00 (New York)</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Description
            </label>
            <AutoDirectionTextarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Event notes and agenda..."
              rows={3}
            />
          </div>
        </form>
      </Modal>

      {/* Selected Event Detail Modal */}
      {selectedEvent && (
        <Modal
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title="Event Detail"
          footerActions={
            <button onClick={() => setSelectedEvent(null)} className="mapos-btn mapos-btn-secondary">
              Close
            </button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {selectedEvent.title}
              </h3>
              <span className="mapos-badge mapos-badge-blue">{selectedEvent.type}</span>
            </div>

            <div className="mapos-box" style={{ padding: '12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Clock size={14} /> Start: {selectedEvent.start.replace('T', ' ')}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} /> End: {selectedEvent.end.replace('T', ' ')}
              </div>
              <div style={{ marginTop: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                Timezone: {selectedEvent.timezone}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Description
              </label>
              <div className="mapos-box" style={{ padding: '12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {selectedEvent.description || 'No description provided.'}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </PageContainer>
  );
}
