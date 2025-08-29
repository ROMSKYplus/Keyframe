import { ReactNode } from 'react';
import { cn } from './ui/utils';

interface ContainerProps {
  children: ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full';
  className?: string;
}

export function Container({ children, size = '6xl', className }: ContainerProps) {
  return (
    <div className={cn(
      'container',
      size === 'xs' && 'container-xs',
      size === 'sm' && 'container-sm',
      size === 'md' && 'container-md',
      size === 'lg' && 'container-lg',
      size === 'xl' && 'container-xl',
      size === '2xl' && 'container-2xl',
      size === '3xl' && 'container-3xl',
      size === '4xl' && 'container-4xl',
      size === '5xl' && 'container-5xl',
      size === '6xl' && 'container-6xl',
      size === '7xl' && 'container-7xl',
      size === 'full' && 'container-full',
      className
    )}>
      {children}
    </div>
  );
}