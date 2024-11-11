import getClient from '@/app/api/apiClient'; // Import getClient function
import { ValidateServiceResponse } from '@/types/TestResult';

const apiClient = getClient({
  camelizeResponseData: false,
  extractResponseData: true,
});

const validateService = async (serviceId: number): Promise<ValidateServiceResponse> => {
  const response = await apiClient.get(`/validate-services/${serviceId}`);
  return response as unknown as ValidateServiceResponse;
};

export default validateService;
