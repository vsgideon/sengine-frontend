export interface AvailabilityData {
  value: number;
}

export type CardData = {
  producerId: number;
  title: string;
  serviceName: string;
  data: any;
  icon?: string;
  isServiceProvided: boolean;
};
