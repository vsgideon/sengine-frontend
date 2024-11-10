import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { API_BASE_URL } from '@/configs/apiConfig';
import camelcaseKeys from 'camelcase-keys';
import decamelizeKeys from 'decamelize-keys';

export type CustomClientSettingsType = {
  decamelizeRequestData?: boolean;
  camelizeResponseData?: boolean;
  extractResponseData?: boolean;
};

export const interceptors = {
  request: {
    decamelizeData(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
      if (config.data) {
        return {
          ...config,
          data: decamelizeKeys(config.data),
        };
      }
      return config;
    },
  },
  response: {
    camelizeData(response: AxiosResponse): AxiosResponse {
      if (response.data) {
        return {
          ...response,
          data: camelcaseKeys(response.data),
        } as AxiosResponse;
      }
      return response;
    },
    extractData(response: AxiosResponse): any {
      return response.data;
    },
  },
} as const;

const getClient = (config: CustomClientSettingsType = {}): AxiosInstance => {
  const { decamelizeRequestData, camelizeResponseData, extractResponseData } = parseConfig(config);

  const instance = axios.create({
    baseURL: API_BASE_URL,
  });

  const reject = (error: unknown) => Promise.reject(error);

  if (decamelizeRequestData) {
    instance.interceptors.request.use(interceptors.request.decamelizeData, reject);
  }

  if (camelizeResponseData) {
    instance.interceptors.response.use(interceptors.response.camelizeData, reject);
  }

  if (extractResponseData) {
    instance.interceptors.response.use(interceptors.response.extractData, reject);
  }

  return instance;
};

export default getClient;

function parseConfig(config: CustomClientSettingsType) {
  const { decamelizeRequestData = true, camelizeResponseData = true, extractResponseData = false } = config;

  const id =
    toFlagBit(decamelizeRequestData, 1) + toFlagBit(camelizeResponseData, 2) + toFlagBit(extractResponseData, 4);

  return {
    id,
    decamelizeRequestData,
    camelizeResponseData,
    extractResponseData,
  } as const;

  function toFlagBit(value: boolean, bit: number) {
    return value ? bit : 0;
  }
}
