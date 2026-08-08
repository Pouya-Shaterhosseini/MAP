import React from 'react';
import './globals.css';
import { FontProvider } from '@/context/FontContext';
import { DataProvider } from '@/context/DataContext';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'MAPOS Unified Productivity Workspace',
  description: 'MAPOS Project-Centric SaaS Platform with Auto RTL/LTR Direction and Dual-Language Typography.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <FontProvider>
          <DataProvider>
            <ToastProvider>
              <AuthProvider>
                <AppShell>{children}</AppShell>
              </AuthProvider>
            </ToastProvider>
          </DataProvider>
        </FontProvider>
      </body>
    </html>
  );
}
