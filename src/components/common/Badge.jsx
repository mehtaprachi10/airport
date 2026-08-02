import React from 'react';
import { getStatusBadgeColor } from '../../utils/formatters';

export const Badge = ({ children, status }) => {
  const colorClass = getStatusBadgeColor(status || children);
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      {children}
    </span>
  );
};