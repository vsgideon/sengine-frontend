'use client';
import { twMerge } from "tailwind-merge";
import { SimpleCard, SimpleCardHeadline } from "../ui/SimpleCard";
import GuildValidationItem from "./guilds/GuildValidationItem";
import Icon from "@/components/ui/Icon";
import { useState } from 'react';

interface ValidationSectionProps {
    title: string;
    results: any;
    sectionId: string;
    nodeType?: string;
    icon?: string;
    isOpen?: boolean;
}

const ValidationSection = ({
    title,
    results,
    nodeType,
    sectionId,
    icon = "mdi:clipboard-check",
    isOpen: defaultIsOpen = false
}: ValidationSectionProps) => {
    const [isOpen, setIsOpen] = useState(defaultIsOpen);

    if (!results || results.length === 0) return null;

    return (
        <SimpleCard
            className="p-0"
            id={sectionId}
        >
            <SimpleCardHeadline className="mb-0 text-xl sm:text-2xl p-4 sm:p-6 lg:p-8 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-700/50 rounded-t-lg border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="bg-white dark:bg-slate-700 p-2 sm:p-3 rounded-lg shadow-sm">
                            <Icon
                                icon={icon}
                                className={twMerge("w-5 h-5 sm:w-6 sm:h-6", defaultIsOpen ? 'text-danger-500 dark:text-danger-400' : 'text-success-500 dark:text-success-400')}
                            />
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                                {title}
                            </h2>
                            {nodeType && (
                                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                                    {nodeType} Validation Results
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2  hover:bg-white/50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            aria-expanded={isOpen}
                            aria-controls={`${sectionId}-content`}
                            aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${title} section`}
                        >
                            <Icon
                                icon={isOpen ? "mdi:chevron-up" : "mdi:chevron-down"}
                                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500 dark:text-gray-400"
                            />
                        </button>
                    </div>
                </div>
            </SimpleCardHeadline>

            {isOpen && <div>
                {Array.isArray(results) ? (
                    <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-700/50">
                        {results.map((validation, index) => (
                            <div key={index} className="p-4 sm:p-6">
                                <GuildValidationItem validation={validation} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
                        {Object.keys(results).map((url) => (
                            <div key={url} className="group">
                                <div className="flex flex-col gap-2 sm:gap-3 p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-slate-800/50">
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                                        {nodeType} Node
                                    </h3>
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                                        <div className="w-full font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-slate-800 p-2 sm:p-3 rounded-lg border border-gray-200 dark:border-gray-700 break-all">
                                            {url}
                                        </div>
                                        {/* Optional: Add copy button here */}
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-800 divide-y divide-gray-100 dark:divide-gray-700/50">
                                    {results[url].map((validation, index) => (
                                        <div key={index} className="p-4 sm:p-6">
                                            <GuildValidationItem validation={validation} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            }
        </SimpleCard>
    );
};

export default ValidationSection;