'use client';

import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/layout/PageHeader';
import { useData } from '@/context/DataContext';
import { Send, Paperclip, Smile, Reply, RefreshCw, Trash2 } from 'lucide-react';
import { AutoDirectionTextarea } from '@/components/ui/AutoDirectionTextarea';
import { getAutoDirection } from '@/utils/direction';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';

type ChatMessage = {
  id: string;
  sender: string;
  avatar: string;
  time: string;
  content: string;
  reactions: string[];
};

export default function GeneralChatPage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const { addTask } = useData();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'Sarah K.',
      avatar: 'S',
      time: '09:42 AM',
      content: 'سلام دوستان! batch 0 و batch 1 آماده بررسی هستند.',
      reactions: ['👍', '🎉'],
    },
    {
      id: 'msg-2',
      sender: 'Pouya N.',
      avatar: 'P',
      time: '09:45 AM',
      content: 'Great! The automatic direction hook handles Persian and English text seamlessly.',
      reactions: ['🔥'],
    },
    {
      id: 'msg-3',
      sender: 'Reza M.',
      avatar: 'R',
      time: '10:05 AM',
      content: 'Marketing copy drafts are ready for review on the project overview page.',
      reactions: ['👌'],
    },
  ]);

  const [inputContent, setInputContent] = useState('');

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputContent.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: user?.displayName || 'Pouya N.',
      avatar: user?.avatar || 'P',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: inputContent,
      reactions: [],
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputContent('');
  };

  const handleConvertToTask = (msgContent: string) => {
    addTask({
      title: msgContent.slice(0, 40) + '...',
      projectId: 'proj-1',
      projectName: 'MAPOS Mobile Redesign',
      section: 'Idea',
      status: 'Open',
      assignee: 'Pouya',
      priority: 'Medium',
      dueDate: '2026-08-15',
      description: `Converted from chat message: "${msgContent}"`,
    });
    addToast('Message converted into Idea Task');
  };

  return (
    <PageContainer maxWidth="1000px">
      <PageHeader
        title="General Chat"
        subtitle="Workspace communication channel using dedicated dual-language Chat typography."
      />

      {/* Messages Window */}
      <div
        className="mapos-box"
        style={{
          height: '520px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px',
        }}
      >
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', paddingRight: '8px' }}>
          {messages.map((msg) => {
            const dirInfo = getAutoDirection(msg.content);
            const fontClass = dirInfo.dir === 'rtl' ? 'font-chat-fa' : 'font-chat-en';

            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-primary)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {msg.avatar}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{msg.sender}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{msg.time}</span>
                  </div>

                  <p className={fontClass} style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.5' }} dir={dirInfo.dir}>
                    {msg.content}
                  </p>

                  {/* Actions & Reactions */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {msg.reactions.map((r, i) => (
                        <span key={i} style={{ fontSize: '12px', backgroundColor: 'var(--bg-surface)', padding: '2px 6px', borderRadius: '10px' }}>
                          {r}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        onClick={() => handleConvertToTask(msg.content)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                        title="Convert to Task"
                      >
                        <RefreshCw size={12} /> Convert to Task
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Composer */}
        <form onSubmit={handleSend} style={{ marginTop: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
            <button
              type="button"
              style={{
                background: 'none',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                color: 'var(--text-secondary)',
                padding: '8px',
                cursor: 'pointer',
              }}
              title="Attach File"
            >
              <Paperclip size={18} />
            </button>

            <div style={{ flex: 1 }}>
              <AutoDirectionTextarea
                value={inputContent}
                onChange={(e) => setInputContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Type a message in Persian or English (Shift+Enter for line break)..."
                rows={2}
                style={{ resize: 'none' }}
              />
            </div>

            <button type="submit" className="mapos-btn mapos-btn-primary" style={{ padding: '10px 14px' }}>
              <Send size={16} /> Send
            </button>
          </div>
        </form>
      </div>
    </PageContainer>
  );
}
