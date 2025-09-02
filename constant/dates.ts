import { dayjs } from '@/utils/dates';

export const getCurrentDate = () => dayjs();
export const getLast30Days = () => getCurrentDate().subtract(30, 'day');
