import { TestResult } from "./TestResult";

export interface ServicesStatsResponse {
    [serviceName: string]: ServiceMetrics;
}

export interface ServiceMetrics {
    daily_uptime: UptimeMetrics[];
    endpoints: {
        [endpointUrl: string]: EndpointMetrics;
    };
}

export interface UptimeMetrics {
    date: string;
    percentages: {
        [metricName: string]: number;
    };
}

interface EndpointMetrics {
    [testName: string]: TestResult[];
}

