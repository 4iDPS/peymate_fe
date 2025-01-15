import React from 'react';

export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-tg-secondary-background flex h-screen w-full px-4 overflow-hidden">
      {children}
    </div>
  );
}
