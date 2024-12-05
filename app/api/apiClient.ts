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
    const { data, headers, ...fetchOptions } = options;

    const defaultHeaders = {
      'Content-Type': 'application/json',
      ...headers,
    };

    if (data) {
      const transformedData = this.settings.decamelizeRequestData
        ? decamelizeKeys(data)
        : data;

      return {
        ...fetchOptions,
        body: JSON.stringify(transformedData),
        headers: defaultHeaders,
      };
    }

    return { ...fetchOptions, headers: defaultHeaders };
  }

  private async transformResponse(response: Response): Promise<any> {
    let data: any;

    try {
      data = await response.json();
    } catch (error) {
      throw new Error(`Invalid JSON response: ${response.statusText}`);
    }

    if (!response.ok) {
      const errorMessage = data?.message || `Error ${response.status}: ${response.statusText}`;
      console.error(`API request failed at ${response.url}: ${errorMessage}`);
      throw new Error(errorMessage);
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
    try {
      const transformedOptions = await this.transformRequest(options);
      const response = await fetch(url.toString(), {
        ...transformedOptions,
        next: { revalidate: 60 },
      });

      return this.transformResponse(response);
    } catch (error) {
      console.error(`Request failed for ${url}:`, error);
      throw error;
    }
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
