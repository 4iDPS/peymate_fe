import React from 'react';

export interface Detail {
  title: string;
  subtitle: string;
}

interface CardProps {
  children: React.ReactNode;
}

export interface CardDetails {
  image: {
    url: string;
  };
  content: Detail;
  detail: Detail;
  children?: React.ReactNode;
}
function Card({ children }: CardProps) {
  return (
    <div className="flex gap-2.5 mb-2.5 py-2.5 px-4 bg-tg-background rounded-2xl">{children}</div>
  );
}

function CardIcon({ children }: CardProps) {
  return <div className="flex items-center">{children}</div>;
}
function CardBody({ children }: CardProps) {
  return <div className="w-full card-main-container">{children}</div>;
}

export { Card, CardIcon, CardBody };
