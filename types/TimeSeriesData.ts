export type DataPoint = {
    date: string;
    value: number | null;
};

export type TimeSeriesData = DataPoint[];