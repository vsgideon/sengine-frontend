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
    chain?: string;
}

export async function fetchValidationData({
    testId,
    producerId,
    ownerName,
    startDate,
    endDate,
    chain = 'mainnet'
}: ValidationParams) {
    const [
        serviceValidationResponse,
        missingBlocks,
        producerValidationResult,
        cpuData
    ] = await Promise.all([
        validateService(testId),
        getMissingBlocks({ ownerName, startDate, endDate, chain }),
        validateProducer({ id: producerId, startDate, endDate, chain }),
        getCpuForProducer({ id: producerId, startDate, endDate, chain })
    ]);

    return {
        serviceValidationResponse,
        missingBlocks,
        producerValidationResult,
        cpuData
    };
} 