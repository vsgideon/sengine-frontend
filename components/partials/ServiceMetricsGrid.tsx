'use client';

import MetricChart from "@/components/partials/ServiceMetricsSection";
import { EndpointMetrics } from "@/types/serviceMetrics";
import { useEffect, useState, useMemo } from "react";
import { SimpleCard } from "../ui/SimpleCard";
import { TestResult } from "@/types/TestResult";
import { Icon } from "@iconify/react";
import Code from "../ui/Code";

interface ServiceMetricsGridProps {
    dailyUptime: Array<{
        date: string;
        percentages: Record<string, number>;
    }>;
    endpoints: { [endpointUrl: string]: EndpointMetrics };
}


interface TestResultProps {
    result: TestResult;
}
const TestResultCard = ({ result }: TestResultProps) => {
    const { is_successful, ssl_endpoint, status_code, timestamp, error_message } = result;
    return (
        <SimpleCard className="grid grid-cols-1 md:grid-cols-8 gap-4 items-center p-4 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center gap-2 col-span-1 md:col-span-2">
                {is_successful ? (
                    <Icon
                        icon="heroicons:check-circle-16-solid"
                        width={28}
                        className="text-success-500"
                    />
                ) : (
                    <Icon
                        icon="mdi:cross-circle"
                        width={28}
                        className="text-danger-500"
                    />
                )}

                <span className="text-sm">{new Date(timestamp).toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between gap-2 col-span-1 md:col-span-3">
                <div className="flex gap-2">
                    <Icon
                        icon="heroicons:globe-alt-solid"
                        className="text-gray-400"
                        width={20}
                    />
                    <span className="font-medium truncate" title={ssl_endpoint}>
                        {ssl_endpoint}
                    </span>
                </div>
                <div className="flex gap-2">
                    <Icon
                        icon="heroicons:signal-solid"
                        className="text-gray-400"
                        width={20}
                    />
                    <span className={`font-mono ${is_successful ? "text-success-700" : "text-danger-700"}`}>
                        {status_code}
                    </span>
                </div>
            </div>
            <div className="flex items-center justify-between gap-2 col-span-1 md:col-span-3">

                <div>
                    {error_message}
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${is_successful ? "bg-success-100 text-success-700" : "bg-danger-100 text-danger-700"
                    }`}>
                    {is_successful ? "Success" : "Failed"}
                </div>
            </div>

        </SimpleCard>
    );
};
const ServiceMetricsGrid = ({ dailyUptime, endpoints }: ServiceMetricsGridProps) => {
    const [selectedTest, setSelectedTest] = useState<{
        name: string;
        date: string;
    } | null>(null);
    const [selectedTestResult, setSelectedTestResult] = useState<TestResult[]>([]);

    const metricsToShow = useMemo(() => [...new Set(
        dailyUptime.flatMap(item => Object.keys(item.percentages))
    )], [dailyUptime]);

    const handleBarClick = async (data: { name: string; date: string }) => {
        setSelectedTest(data);

        await new Promise(resolve => setTimeout(resolve, 0));

        const element = document.getElementById('selected-metric');
        if (element) {
            const offset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        if (!selectedTest) return;

        try {
            const keys = Object.keys(endpoints);
            if (!keys.length) {
                console.warn('No endpoints available');
                return;
            }

            const endpointData = endpoints[keys[0]][selectedTest.name];
            if (!endpointData) {
                console.warn(`No data found for test: ${selectedTest.name}`);
                return;
            }

            const filteredResults = endpointData.filter(test => {
                try {
                    const testDate = test["test_timestamp"].split('T')[0];
                    return testDate === selectedTest.date;
                } catch (error) {
                    console.error('Error parsing test timestamp:', error);
                    return false;
                }
            });

            setSelectedTestResult(filteredResults);

            if (!filteredResults.length) {
                console.warn(`No test results found for date: ${selectedTest.date}`);
                return;
            }
        } catch (error) {
            console.error('Error processing test data:', error);
        }
    }, [selectedTest, endpoints]);
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {metricsToShow.map(metric => (
                    <MetricChart
                        key={metric}
                        data={dailyUptime}
                        metricName={metric}
                        onBarClick={handleBarClick}
                    />
                ))}
            </div>
            {selectedTest && (
                <section id="selected-metric" className="space-y-4">
                    <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-200 pb-4 mb-6">
                        <div className="flex items-center gap-3 mb-4 md:mb-0">
                            <Icon
                                icon="heroicons:clipboard-document-check"
                                className="text-primary-500"
                                width={24}
                            />
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900">
                                    Test Results
                                </h3>
                                <p className="text-lg text-gray-600 mt-1">
                                    {selectedTest.name} • {selectedTest.date}
                                </p>
                            </div>
                        </div>
                        {selectedTestResult && selectedTestResult.length > 0 && (
                            <div className="flex flex-col gap-1 mb-4 md:mb-0">
                                <div className="flex items-center gap-2">
                                    <Icon
                                        icon="heroicons:link"
                                        className="text-gray-400"
                                        width={20}
                                    />
                                    <span className="font-medium text-gray-800">{selectedTestResult[0].ssl_endpoint}</span>
                                </div>
                                {selectedTestResult[0].payload && <Code className="p-0">{selectedTestResult[0].payload}</Code>}
                            </div>
                        )}
                        <div className="text-sm text-gray-500">
                            {selectedTestResult.length} {selectedTestResult.length === 1 ? 'result' : 'results'}
                        </div>
                    </div>
                    {selectedTestResult.length === 0 ? (
                        <div className="text-gray-500 text-center py-8">
                            No test results found for this selection
                        </div>
                    ) : (
                        selectedTestResult.map(result => (
                            <TestResultCard key={result.id} result={result} />
                        ))
                    )}
                </section>
            )}
        </div>
    );
};

export default ServiceMetricsGrid;