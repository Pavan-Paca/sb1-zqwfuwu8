import React from 'react';
import { clsx } from 'clsx';

interface BoltSkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  circle?: boolean;
}

export const BoltSkeleton: React.FC<BoltSkeletonProps> = ({
  className,
  width = 'w-full',
  height = 'h-4',
  circle = false,
}) => {
  return (
    <div
      className={clsx(
        'animate-pulse bg-neutral-200 dark:bg-neutral-700',
        circle ? 'rounded-full' : 'rounded',
        width,
        height,
        className
      )}
      style={{
        backgroundColor: 'var(--color-neutral-200)',
      }}
    />
  );
};