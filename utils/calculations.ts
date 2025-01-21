import { AvailabilityData } from '@/types/availability';

export const calculateAvailability = (data: AvailabilityData[]): string | number => {
  if (!data) return 0;
  const totalValue = data.reduce((sum, entry) => sum + entry.value, 0);
  const maxPossibleValue = 100 * data.length;
  return ((totalValue / maxPossibleValue) * 100).toFixed(2);
};
