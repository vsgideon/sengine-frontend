import { ProducerStatus } from '@/types/producer';

export type ChainType = 'mainnet' | 'testnet';

export type Guild = ProducerStatus & {
  logoSvg: string;
  logo256: string;
  top21: boolean;
  countryCode: string;
};
