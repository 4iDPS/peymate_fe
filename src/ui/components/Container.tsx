import React from 'react';

export function Container({ children }: { children: React.ReactNode }) {
  return <div className="py-4 px-4">{children}</div>;
}
