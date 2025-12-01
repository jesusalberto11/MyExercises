export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

export const formatDateDisplay = (date: string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
};

export const getToday = (): string => {
  return formatDate(new Date());
};

export const getStartOfYear = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-01-01`;
};

export const getEndOfYear = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-12-31`;
};
