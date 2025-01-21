import { DATE_LAST_30_DAYS } from '@/constant/dates';
import { CURRENT_DATE } from '@/constant/dates';

const startDate = DATE_LAST_30_DAYS.toDate().toISOString();
const endDate = CURRENT_DATE.toDate().toISOString();

export const topNavbar = [
  {
    title: 'Guild Validations',
    icon: 'material-symbols:home-outline',
    link: '/',
  },
  {
    title: 'Guild Statistics',
    icon: 'bx:stats',
    link: `/statistics?startDate=${startDate}&endDate=${endDate}`,
  },
];
