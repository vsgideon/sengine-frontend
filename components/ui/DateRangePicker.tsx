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
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Date Range:</span>
            <DatePicker
                selectsRange={true}
                startDate={start}
                endDate={end}
                maxDate={new Date()}
                onChange={(update: [Date, Date]) => {
                    setDateRange(update);
                    if (update[0] && update[1]) {
                        onChange(update[0].toISOString(), update[1].toISOString());
                    }
                }}
                className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 
                          text-gray-900 dark:text-gray-100 text-sm rounded-lg 
                          focus:ring-blue-500 focus:border-blue-500 
                          block p-2.5 hover:border-blue-400 transition-colors
                          shadow-sm min-w-[180px]"
                dayClassName={date =>
                    "hover:bg-blue-100 dark:hover:bg-blue-800 rounded-full"
                }
                wrapperClassName="!block"
            />
        </div>
    );
}
