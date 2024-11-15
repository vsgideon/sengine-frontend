'use client';

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

interface DateRangePickerProps {
    startDate: string;
    endDate: string;
    onChange: (startDate: string, endDate: string) => void;
}

export default function DateRangePicker({ startDate, endDate, onChange }: DateRangePickerProps) {
    const [dateRange, setDateRange] = useState([
        new Date(startDate),
        new Date(endDate)
    ]);
    const [start, end] = dateRange;

    return (
        <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Date Range:</span>
            <DatePicker
                selectsRange={true}
                startDate={start}
                endDate={end}
                onChange={(update: [Date, Date]) => {
                    setDateRange(update);
                    if (update[0] && update[1]) {
                        onChange(update[0].toISOString(), update[1].toISOString());
                    }
                }}
                className="border p-2 rounded"
            />
        </div>
    );
}
