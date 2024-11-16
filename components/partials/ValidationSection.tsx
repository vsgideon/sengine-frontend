import { SimpleCard, SimpleCardHeadline } from "../ui/SimpleCard";
import GuildValidationItem from "./guilds/GuildValidationItem";
import Icon from "@/components/ui/Icon";

interface ValidationSectionProps {
    title: string;
    results: any;
    sectionId: string;
    nodeType?: string;
    icon?: string;
}

const ValidationSection = ({
    title,
    results,
    nodeType,
    sectionId,
    icon = "mdi:clipboard-check"
}: ValidationSectionProps) => {
    if (!results || results.length === 0) return null;

    return (
        <SimpleCard
            className="p-0 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700/50"
            id={sectionId}
        >
            <SimpleCardHeadline className="mb-0 text-2xl p-8 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-700/50 rounded-t-lg border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-4">
                    <div className="bg-white dark:bg-slate-700 p-3 rounded-lg shadow-sm">
                        <Icon icon={icon} className="w-6 h-6 text-primary-500 dark:text-primary-400" />
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {title}
                        </h2>
                        {nodeType && (
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                {nodeType} Validation Results
                            </span>
                        )}
                    </div>
                </div>
            </SimpleCardHeadline>

            {Array.isArray(results) ? (
                <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-700/50">
                    {results.map((validation, index) => (
                        <div key={index} className="p-6">
                            <GuildValidationItem validation={validation} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
                    {Object.keys(results).map((url) => (
                        <div key={url} className="group">
                            <div className="flex flex-col gap-3 p-8 bg-gray-50 dark:bg-slate-800/50">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {nodeType} Node
                                </h3>
                                <div className="flex items-center gap-2 group/url">
                                    <div className="flex-1 font-mono text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-slate-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700 break-all">
                                        {url}
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-slate-800 divide-y divide-gray-100 dark:divide-gray-700/50">
                                {results[url].map((validation, index) => (
                                    <div key={index} className="p-6">
                                        <GuildValidationItem validation={validation} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </SimpleCard>
    );
};

export default ValidationSection;