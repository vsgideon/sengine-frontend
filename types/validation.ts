export type ValidationResultType = {
  id: number;
  producer_id: number;
  producer_service_id: number | null;
  chain: string;
  test_type: string;
  is_successful: boolean;
  url_called: string;
  response_time: number;
  status_code: number;
  error_message: string | null;
  curl_command: string | null;
  timestamp: string;
  type: string;
  request_type: 'GET' | 'POST' | 'PUT' | 'DELETE';
  payload: string | null;
  version: string | null;
  validate_result_id: number;
  producer_name: string;
  ssl_endpoint: string | null;
  p2p_endpoint: string | null;
};

export type ValidationResultsByUrlType = {
  [url: string]: ValidationResultType[];
};
