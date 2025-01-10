import React from 'react';

export interface Detail {
  title: string;
  subtitle: string;
}

interface CardProps {
  children: React.ReactNode;
}

function Card({ children }: CardProps) {
  return <div className="flex gap-2.5 rounded-2xl bg-tg-background py-3 px-4">{children}</div>;
}

function CardIcon({ children }: CardProps) {
  return <div className="flex items-center">{children}</div>;
}
function CardBody({ children }: CardProps) {
  return <div className="w-full card-main-container">{children}</div>;
}

export { Card, CardIcon, CardBody };
