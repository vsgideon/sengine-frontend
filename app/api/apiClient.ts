import { API_BASE_URL } from '@/configs/apiConfig';
import camelcaseKeys from 'camelcase-keys';
import decamelizeKeys from 'decamelize-keys';

export type CustomClientSettingsType = {
  decamelizeRequestData?: boolean;
  camelizeResponseData?: boolean;
  extractResponseData?: boolean;
};

type FetchOptions = RequestInit & {
  data?: any;
};

class ApiClient {
  private baseURL: string;
  private settings: Required<CustomClientSettingsType>;

  constructor(config: CustomClientSettingsType = {}) {
    this.baseURL = API_BASE_URL;
    this.settings = {
      decamelizeRequestData: config.decamelizeRequestData ?? true,
      camelizeResponseData: config.camelizeResponseData ?? true,
      extractResponseData: config.extractResponseData ?? false,
    };
  }

  private async transformRequest(options: FetchOptions): Promise<RequestInit> {
    const { data, ...fetchOptions } = options;

    if (data) {
      const transformedData = this.settings.decamelizeRequestData
        ? decamelizeKeys(data)
        : data;

      return {
        ...fetchOptions,
        body: JSON.stringify(transformedData),
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
      };
    }

    return fetchOptions;
  }

  private async transformResponse(response: Response): Promise<any> {
    const data = await response.json();

    if (!response.ok) {
      console.log(`API request failed at ${response.url}: ${data.message || 'Unknown error'}`);
      throw new Error(data.message || 'API request failed');
    }

    const transformedData = this.settings.camelizeResponseData
      ? camelcaseKeys(data, { deep: true })
      : data;

    return this.settings.extractResponseData
      ? transformedData
      : { data: transformedData, status: response.status, headers: response.headers };
  }

  async request<T>(path: string, options: FetchOptions = {}): Promise<T> {
    const url = new URL(path, this.baseURL);
    const transformedOptions = await this.transformRequest(options);

    const response = await fetch(url, {
      ...transformedOptions,
      next: { revalidate: 60 }, // Cache for 60 seconds by default
    });

    return this.transformResponse(response);
  }

  async get<T>(path: string, options: Omit<FetchOptions, 'method'> = {}) {
    return this.request<T>(path, { ...options, method: 'GET' });
  }

  async post<T>(path: string, data: any, options: Omit<FetchOptions, 'method' | 'data'> = {}) {
    return this.request<T>(path, { ...options, method: 'POST', data });
  }

  async put<T>(path: string, data: any, options: Omit<FetchOptions, 'method' | 'data'> = {}) {
    return this.request<T>(path, { ...options, method: 'PUT', data });
  }

  async delete<T>(path: string, options: Omit<FetchOptions, 'method'> = {}) {
    return this.request<T>(path, { ...options, method: 'DELETE' });
  }
}

export const createApiClient = (config?: CustomClientSettingsType) => {
  return new ApiClient(config);
};

export default createApiClient;
