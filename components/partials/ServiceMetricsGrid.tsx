'use client';

import MetricChart from "@/components/partials/ServiceMetricsSection";
import { EndpointMetrics } from "@/types/serviceMetrics";
import { useEffect, useState } from "react";

interface ServiceMetricsGridProps {
    dailyUptime: Array<{
        date: string;
        percentages: Record<string, number>;
    }>;
    endpoints: { [endpointUrl: string]: EndpointMetrics };
}

const ServiceMetricsGrid = ({ dailyUptime, endpoints }: ServiceMetricsGridProps) => {
    const [selectedTest, setSelectedTest] = useState<{
        name: string;
        date: string;
    } | null>(null);

    const metricsToShow = [...new Set(
        dailyUptime.flatMap(item => Object.keys(item.percentages))
    )];

    const handleBarClick = (data: { name: string; date: string }) => {
        setSelectedTest(data);
        document.getElementById('selected-metric')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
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

            const selectedTestResult = endpointData.filter(test => {
                try {
                    const testDate = test["test_timestamp"].split('T')[0];
                    return testDate === selectedTest.date;
                } catch (error) {
                    console.error('Error parsing test timestamp:', error);
                    return false;
                }
            });

            if (!selectedTestResult.length) {
                console.warn(`No test results found for date: ${selectedTest.date}`);
                return;
            }

            console.log('Selected test results:', selectedTestResult);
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
            <section id="selected-metric">
                {selectedTest && selectedTest.name && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Selected: {selectedTest.name} on {selectedTest.date}
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default ServiceMetricsGrid;