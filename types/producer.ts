import { ChainType } from '@/types/guild';

export type ProducerStatus = {
  id: number;
  producerId: number;
  guild: boolean;
  guildOk: boolean;
  api: boolean;
  apiOk: boolean;
  history: boolean;
  historyOk: boolean;
  hyperion: boolean;
  hyperionOk: boolean;
  p2P: boolean;
  p2pOk: boolean;
  atomicassets: boolean;
  atomicassetsOk: boolean;
  pricefeed: boolean;
  pricefeedOk: boolean;
  lightApi: boolean;
  lightApiOk: boolean;
  ipfs: boolean;
  ipfsOk: boolean;
  cpu: number | null;
  serverFullVersionString: string | null;
  chain: ChainType;
  timestamp: string;
  producerName: string;
};

export type Producer = {
  id: number;
  name: string;
  website: string;
  chainJsonUrl: string;
  jsonUrl: string;
  logoSvg: string;
  logo256: string;
  chain: string;
  top21: boolean;
  countryCode: string;
};

type State = {
  date: string;
  value: number | number[];
};

interface DateValue {
  date: string;
  value: number[];
}

export type ProducerStats = {
  guild: State[];
  api: State[];
  history: State[];
  hyperion: State[];
  p2p: State[];
  atomicassets: State[];
  pricefeed: State[];
  total_tests: State[];
  ids: DateValue[];
};
