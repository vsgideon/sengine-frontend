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

        <SimpleCard className="p-0 shadow-lg" id={sectionId}>
            <SimpleCardHeadline className="mb-0 text-2xl p-6 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-800 rounded-t-sm border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <Icon icon={icon} className="w-6 h-6 text-primary-500" />
                    {title}
                </div>
            </SimpleCardHeadline>
            {Array.isArray(results) ? (
                <div className="flex flex-col gap-4 ">
                    {results.map((validation, index) => (
                        <GuildValidationItem key={index} validation={validation} />
                    ))}
                </div>
            ) : (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {Object.keys(results).map((url) => (
                        <div key={url} className="bg-gray-50 dark:bg-slate-900">
                            <div className="flex flex-col gap-2 p-6">
                                <h3 className="text-xl font-semibold">{nodeType} Node</h3>
                                <div className="text-gray-500 dark:text-gray-400 text-sm font-mono break-all">
                                    {url}
                                </div>
                            </div>
                            <div className="bg-white dark:bg-slate-800 flex flex-col gap-4">
                                {results[url].map((validation, index) => (
                                    <GuildValidationItem key={index} validation={validation} />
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