import { AvailabilityData } from '@/types/availability';

export const calculateAvailability = (data: AvailabilityData[]): string => {
  const totalValue = data.reduce((sum, entry) => sum + entry.value, 0);
  const maxPossibleValue = 100 * data.length;
  return ((totalValue / maxPossibleValue) * 100).toFixed(2);
};
