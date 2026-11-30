import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import type { WeaknessStatus } from '../../mobile/types/performance';

interface StatusBadgeProps {
  status: WeaknessStatus | string;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  switch (status) {
    case 'STRONG':
      return <Badge variant="success" className={`font-semibold ${className}`}>Strong</Badge>;
    case 'GOOD':
      return <Badge variant="info" className={`font-semibold ${className}`}>Good</Badge>;
    case 'NEEDS_PRACTICE':
      return <Badge variant="warning" className={`font-semibold ${className}`}>Needs Practice</Badge>;
    case 'CRITICAL':
      return <Badge variant="danger" className={`font-semibold ${className}`}>Critical Weakness</Badge>;
    default:
      return <Badge variant="neutral" className={`font-semibold ${className}`}>New Topic</Badge>;
  }
}
