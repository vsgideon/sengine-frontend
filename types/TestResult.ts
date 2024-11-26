export type TestResult = {
  id: number;
  producer_id: number;
  producer_service_id: number | null;
  chain: string;
  test_type: string;
  is_successful: boolean;
  url_called: string | null;
  response_time: number;
  status_code: number;
  error_message: string | null;
  curl_command: string | null;
  timestamp: string;
  test_timestamp: string;
  type: string;
  request_type: string;
  payload: string | null;
  version: string | null;
  validate_result_id: number;
  producer_name: string;
  ssl_endpoint: string | null;
  p2p_endpoint: string | null;
};

export type Section<T extends string> = {
  [key in T]: {
    [endpoint: string]: TestResult[];
  };
};

export type AdditionalServiceSections = {
  [sectionName: string]: Section<string>;
};


export type ValidateServiceResponse = {
  guild: Section<'null'>;
  pricefeed: Section<'null'>;
} & AdditionalServiceSections;
