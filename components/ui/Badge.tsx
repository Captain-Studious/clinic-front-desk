import React from 'react';
import { AppointmentStatus, QueueStatus } from '../../types';

interface BadgeProps {
  status: AppointmentStatus | QueueStatus;
}

const statusColors: Record<string, string> = {
  [AppointmentStatus.BOOKED]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  [AppointmentStatus.COMPLETED]: 'bg-green-500/10 text-green-400 border-green-500/20',
  [AppointmentStatus.CANCELLED]: 'bg-red-500/10 text-red-400 border-red-500/20',
  [AppointmentStatus.RESCHEDULED]: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  [QueueStatus.WAITING]: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  [QueueStatus.WITH_DOCTOR]: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
};

const Badge: React.FC<BadgeProps> = ({ status }) => {
  const colorClass = statusColors[status] || 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  return (
    <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full inline-flex items-center border ${colorClass}`}>
      {status}
    </span>
  );
};

export default Badge;