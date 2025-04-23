import { AvailabilityData } from '@/types/availability';

export const calculateAvailability = (data: AvailabilityData[]): string => {
  if (data.length === 0) return '0.00';
  const total = data.reduce((sum, d) => sum + d.value, 0);
  return (total / data.length).toFixed(2);
};
