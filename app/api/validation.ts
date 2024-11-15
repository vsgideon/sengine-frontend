import validateService from './validateService';
import getMissingBlocks from './getMissingBlocks';
import validateProducer from './validateProducer';
import getCpuForProducer from './getCpuForProducer';

interface ValidationParams {
    testId: number;
    producerId: number;
    ownerName: string;
    startDate: string;
    endDate: string;
}

export async function fetchValidationData({
    testId,
    producerId,
    ownerName,
    startDate,
    endDate
}: ValidationParams) {
    const [
        serviceValidationResponse,
        missingBlocks,
        producerValidationResult,
        cpuData
    ] = await Promise.all([
        validateService(testId),
        getMissingBlocks({ ownerName, startDate, endDate }),
        validateProducer({ id: producerId, startDate, endDate }),
        getCpuForProducer({ id: producerId, startDate, endDate })
    ]);

    return {
        serviceValidationResponse,
        missingBlocks,
        producerValidationResult,
        cpuData
    };
} 