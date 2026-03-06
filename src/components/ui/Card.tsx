import React from 'react';

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', ...props }: CardProps) {
  return <div className={`px-6 py-4 border-b border-gray-100 ${className}`} {...props}>{children}</div>;
}

export function CardTitle({ children, className = '', ...props }: CardProps) {
  return <h3 className={`text-lg font-semibold text-gray-900 ${className}`} {...props}>{children}</h3>;
}

export function CardContent({ children, className = '', ...props }: CardProps) {
  return <div className={`p-6 ${className}`} {...props}>{children}</div>;
}
