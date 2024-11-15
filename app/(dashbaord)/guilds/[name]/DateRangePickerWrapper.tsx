'use client';

import DateRangePicker from '@/components/ui/DateRangePicker';

export default function DateRangePickerWrapper({
    startDate,
    endDate
}: {
    startDate: string;
    endDate: string;
}) {
    return (
        <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onChange={(start, end) => {
                const url = new URL(window.location.href);
                url.searchParams.set('startDate', start);
                url.searchParams.set('endDate', end);
                window.location.href = url.toString();
            }}
        />
    );
} 