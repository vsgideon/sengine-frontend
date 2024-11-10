import getClient from '@/app/api/apiClient'; // Import getClient function
import { ValidateServiceResponse } from '@/types/TestResult';

const apiClient = getClient({
  camelizeResponseData: false,
  extractResponseData: true,
});

const validateService = (serviceId: number): Promise<ValidateServiceResponse> => {
  console.log('serviceId :', serviceId);

  return apiClient.get(`/validate-services/${serviceId}`).then((response) => response);
};

export default validateService;
