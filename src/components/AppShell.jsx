import React from 'react';
import Sidebar from './Sidebar';

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-bg-base text-text-primary flex flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 min-w-0 pt-20 pb-28 md:pt-8 md:pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
