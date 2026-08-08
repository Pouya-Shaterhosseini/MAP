'use client';

import React, { createContext, useContext, useState } from 'react';

export type TaskSection = 'Idea' | 'Product' | 'Marketing' | 'Develop';
export type TaskStatus = 'Open' | 'In Progress' | 'Completed' | 'Blocked';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type TaskItem = {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  section: TaskSection;
  status: TaskStatus;
  assignee: string;
  priority: TaskPriority;
  dueDate: string;
  description?: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  level: string;
  openTasks: number;
  lastUpdated: string;
  ideaSummary?: string;
  productSummary?: string;
  marketingSummary?: string;
  developSummary?: string;
};

export type ResearchItem = {
  id: string;
  title: string;
  type: string;
  status: 'Draft' | 'Active' | 'Completed';
  question: string;
  method: string;
  findings: string;
  summary: string;
  limitations: string;
  linkedProjectIds: string[];
  updatedAt: string;
};

export type DecisionItem = {
  id: string;
  title: string;
  status: 'Proposed' | 'Accepted' | 'Deprecated';
  criticality: 'Normal' | 'Critical';
  context: string;
  outcome: string;
  rationale: string;
  alternatives: string;
  consequences: string;
  risks: string;
  reviewDate: string;
  linkedProjectIds: string[];
  updatedAt: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  allDay: boolean;
  timezone: string;
  type: string;
  reminder: string;
  description: string;
};

export type MemberItem = {
  id: string;
  avatar: string;
  displayName: string;
  username: string;
  workEmail: string;
  responsibilityTags: string[];
  status: 'Active' | 'Away' | 'Offline';
};

export type NotificationItem = {
  id: string;
  type: string;
  actor: string;
  description: string;
  relatedResource: string;
  resourceId?: string;
  time: string;
  read: boolean;
};

export type MapFocus = {
  title: string;
  description: string;
};

type DataContextType = {
  projects: ProjectItem[];
  tasks: TaskItem[];
  research: ResearchItem[];
  decisions: DecisionItem[];
  events: CalendarEvent[];
  members: MemberItem[];
  notifications: NotificationItem[];
  mapFocus: MapFocus;
  addProject: (title: string, level: string) => ProjectItem;
  addTask: (task: Omit<TaskItem, 'id'>) => TaskItem;
  updateTask: (id: string, updates: Partial<TaskItem>) => void;
  addResearch: (research: Omit<ResearchItem, 'id'>) => ResearchItem;
  updateResearch: (id: string, updates: Partial<ResearchItem>) => void;
  toggleResearchProjectLink: (researchId: string, projectId: string) => void;
  addDecision: (decision: Omit<DecisionItem, 'id'>) => DecisionItem;
  updateDecision: (id: string, updates: Partial<DecisionItem>) => void;
  toggleDecisionProjectLink: (decisionId: string, projectId: string) => void;
  addEvent: (event: Omit<CalendarEvent, 'id'>) => CalendarEvent;
  updateMapFocus: (title: string, description: string) => void;
  markNotificationRead: (id: string) => void;
};

const initialProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'MAPOS Mobile Redesign',
    level: 'Phase 2',
    openTasks: 5,
    lastUpdated: '2026-08-08',
    ideaSummary: 'Mobile-first productivity experience focusing on seamless task execution.',
    productSummary: 'Unified workflow UI with auto-direction text inputs & dark theme.',
    marketingSummary: 'Targeting tech leads and product managers seeking fast workspace tools.',
    developSummary: 'Next.js 14, React 18, CSS Custom Properties & Lucide Icons.',
  },
  {
    id: 'proj-2',
    title: 'AI Workflow Engine',
    level: 'Beta Test',
    openTasks: 3,
    lastUpdated: '2026-08-07',
    ideaSummary: 'Automated agentic workflow execution across workspace tasks.',
    productSummary: 'Subagent orchestration panel and task dependency graphs.',
    marketingSummary: 'Enterprise productivity enhancement showcase.',
    developSummary: 'Python microservices communicating via WebSocket and REST APIs.',
  },
];

const initialTasks: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Design RTL / LTR text auto-direction logic',
    projectId: 'proj-1',
    projectName: 'MAPOS Mobile Redesign',
    section: 'Idea',
    status: 'In Progress',
    assignee: 'Pouya',
    priority: 'High',
    dueDate: '2026-08-10',
    description: 'Implement character counting for Persian vs English letters.',
  },
  {
    id: 'task-2',
    title: 'Finalize Product scope and user stories',
    projectId: 'proj-1',
    projectName: 'MAPOS Mobile Redesign',
    section: 'Product',
    status: 'Open',
    assignee: 'Sarah',
    priority: 'Medium',
    dueDate: '2026-08-12',
    description: 'Review product scope and validate with engineering leads.',
  },
  {
    id: 'task-3',
    title: 'Prepare launch campaign copy in English & Persian',
    projectId: 'proj-1',
    projectName: 'MAPOS Mobile Redesign',
    section: 'Marketing',
    status: 'Open',
    assignee: 'Reza',
    priority: 'Low',
    dueDate: '2026-08-15',
    description: 'Draft marketing copy highlighting dual-language support.',
  },
  {
    id: 'task-4',
    title: 'Optimize Next.js CSS font variable loader',
    projectId: 'proj-1',
    projectName: 'MAPOS Mobile Redesign',
    section: 'Develop',
    status: 'Completed',
    assignee: 'Pouya',
    priority: 'Critical',
    dueDate: '2026-08-08',
    description: 'Ensure custom font categories render without FOUT.',
  },
  {
    id: 'task-5',
    title: 'Benchmark agent execution throughput',
    projectId: 'proj-2',
    projectName: 'AI Workflow Engine',
    section: 'Develop',
    status: 'In Progress',
    assignee: 'David',
    priority: 'High',
    dueDate: '2026-08-11',
    description: 'Run stress tests with multi-threading.',
  },
];

const initialResearch: ResearchItem[] = [
  {
    id: 'res-1',
    title: 'Dual-Language Typography Performance Study',
    type: 'User Study',
    status: 'Active',
    question: 'How do users react to dynamic Persian/English text direction switching?',
    method: 'Interactive prototype usability tests with 15 bilingual participants.',
    findings: '94% preferred automatic direction switching over manual toggles.',
    summary: 'Auto direction significantly reduces friction when writing mixed language notes.',
    limitations: 'Limited sample size for complex RTL formatting in tables.',
    linkedProjectIds: ['proj-1'],
    updatedAt: '2026-08-06',
  },
];

const initialDecisions: DecisionItem[] = [
  {
    id: 'dec-1',
    title: 'Adopt Next.js App Router for MAPOS Frontend',
    status: 'Accepted',
    criticality: 'Critical',
    context: 'Evaluating frontend architecture for long-term scalability and performance.',
    outcome: 'Use Next.js 14 App Router with React Server Components & CSS variables.',
    rationale: 'Clean routing, server-side performance, and simplicity.',
    alternatives: 'SPA with React Router, Remix.',
    consequences: 'Requires server-side consideration for localStorage contexts.',
    risks: 'Minor migration effort for legacy hooks.',
    reviewDate: '2026-12-01',
    linkedProjectIds: ['proj-1', 'proj-2'],
    updatedAt: '2026-08-05',
  },
];

const initialEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'MAPOS Batch 0-5 UI Architecture Review',
    start: '2026-08-09T10:00',
    end: '2026-08-09T11:30',
    allDay: false,
    timezone: 'UTC+02:00 (Tehran / Berlin)',
    type: 'Architecture Review',
    reminder: '15 minutes before',
    description: 'Review batch implementations, responsive behavior, and Persian typography.',
  },
  {
    id: 'evt-2',
    title: 'Product Sync & Design Critique',
    start: '2026-08-12T14:00',
    end: '2026-08-12T15:00',
    allDay: false,
    timezone: 'UTC+02:00 (Tehran / Berlin)',
    type: 'Sync',
    reminder: '30 minutes before',
    description: 'Weekly team critique on marketing positioning and develop tasks.',
  },
];

const initialMembers: MemberItem[] = [
  {
    id: 'mem-1',
    avatar: 'P',
    displayName: 'Pouya N.',
    username: 'pouya',
    workEmail: 'pouya@mapos.internal',
    responsibilityTags: ['Lead Architect', 'Frontend Dev'],
    status: 'Active',
  },
  {
    id: 'mem-2',
    avatar: 'S',
    displayName: 'Sarah K.',
    username: 'sarah_k',
    workEmail: 'sarah@mapos.internal',
    responsibilityTags: ['Product Manager', 'UX Lead'],
    status: 'Active',
  },
  {
    id: 'mem-3',
    avatar: 'R',
    displayName: 'Reza M.',
    username: 'reza_m',
    workEmail: 'reza@mapos.internal',
    responsibilityTags: ['Marketing Lead'],
    status: 'Away',
  },
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'Task Assigned',
    actor: 'Sarah K.',
    description: 'assigned task "Finalize Product scope and user stories" to you',
    relatedResource: 'Task',
    resourceId: 'task-2',
    time: '10m ago',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'Decision Review',
    actor: 'Pouya N.',
    description: 'updated Decision "Adopt Next.js App Router for MAPOS Frontend"',
    relatedResource: 'Decision',
    resourceId: 'dec-1',
    time: '1h ago',
    read: true,
  },
];

const initialMapFocus: MapFocus = {
  title: 'MAPOS Unified Productivity Workspace',
  description: 'Building an information-dense, Persian & English intelligent SaaS platform with project-centric execution.',
};

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [research, setResearch] = useState<ResearchItem[]>(initialResearch);
  const [decisions, setDecisions] = useState<DecisionItem[]>(initialDecisions);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [members] = useState<MemberItem[]>(initialMembers);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [mapFocus, setMapFocus] = useState<MapFocus>(initialMapFocus);

  const addProject = (title: string, level: string) => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title,
      level,
      openTasks: 0,
      lastUpdated: new Date().toISOString().split('T')[0],
      ideaSummary: 'Idea summary for ' + title,
      productSummary: 'Product overview and specifications.',
      marketingSummary: 'Target market and launch strategy.',
      developSummary: 'Architecture & tech stack details.',
    };
    setProjects((prev) => [newProj, ...prev]);
    return newProj;
  };

  const addTask = (taskData: Omit<TaskItem, 'id'>) => {
    const newTask: TaskItem = {
      ...taskData,
      id: `task-${Date.now()}`,
    };
    setTasks((prev) => [newTask, ...prev]);
    setProjects((prev) =>
      prev.map((p) =>
        p.id === taskData.projectId ? { ...p, openTasks: p.openTasks + 1, lastUpdated: new Date().toISOString().split('T')[0] } : p
      )
    );
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<TaskItem>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const addResearch = (rData: Omit<ResearchItem, 'id'>) => {
    const newR: ResearchItem = { ...rData, id: `res-${Date.now()}` };
    setResearch((prev) => [newR, ...prev]);
    return newR;
  };

  const updateResearch = (id: string, updates: Partial<ResearchItem>) => {
    setResearch((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };

  const toggleResearchProjectLink = (researchId: string, projectId: string) => {
    setResearch((prev) =>
      prev.map((r) => {
        if (r.id !== researchId) return r;
        const exists = r.linkedProjectIds.includes(projectId);
        const linkedProjectIds = exists
          ? r.linkedProjectIds.filter((p) => p !== projectId)
          : [...r.linkedProjectIds, projectId];
        return { ...r, linkedProjectIds };
      })
    );
  };

  const addDecision = (dData: Omit<DecisionItem, 'id'>) => {
    const newD: DecisionItem = { ...dData, id: `dec-${Date.now()}` };
    setDecisions((prev) => [newD, ...prev]);
    return newD;
  };

  const updateDecision = (id: string, updates: Partial<DecisionItem>) => {
    setDecisions((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  };

  const toggleDecisionProjectLink = (decisionId: string, projectId: string) => {
    setDecisions((prev) =>
      prev.map((d) => {
        if (d.id !== decisionId) return d;
        const exists = d.linkedProjectIds.includes(projectId);
        const linkedProjectIds = exists
          ? d.linkedProjectIds.filter((p) => p !== projectId)
          : [...d.linkedProjectIds, projectId];
        return { ...d, linkedProjectIds };
      })
    );
  };

  const addEvent = (eData: Omit<CalendarEvent, 'id'>) => {
    const newE: CalendarEvent = { ...eData, id: `evt-${Date.now()}` };
    setEvents((prev) => [newE, ...prev]);
    return newE;
  };

  const updateMapFocus = (title: string, description: string) => {
    setMapFocus({ title, description });
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <DataContext.Provider
      value={{
        projects,
        tasks,
        research,
        decisions,
        events,
        members,
        notifications,
        mapFocus,
        addProject,
        addTask,
        updateTask,
        addResearch,
        updateResearch,
        toggleResearchProjectLink,
        addDecision,
        updateDecision,
        toggleDecisionProjectLink,
        addEvent,
        updateMapFocus,
        markNotificationRead,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
