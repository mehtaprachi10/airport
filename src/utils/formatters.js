export const formatTime = (timeString) => {
  if (!timeString) return 'N/A';
  const date = new Date(timeString);
  return isNaN(date.getTime()) ? timeString : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const getStatusBadgeColor = (status) => {
  switch (String(status).toLowerCase()) {
    case 'on time':
    case 'ontime':
    case 'boarded':
    case 'loaded':
    case 'completed':
      return 'bg-emerald-900/60 text-emerald-300 border-emerald-700';
    case 'boarding':
    case 'in progress':
    case 'delayed':
      return 'bg-amber-900/60 text-amber-300 border-amber-700';
    case 'cancelled':
    case 'critical':
    case 'conflict':
      return 'bg-rose-900/60 text-rose-300 border-rose-700';
    default:
      return 'bg-slate-800 text-slate-300 border-slate-700';
  }
};