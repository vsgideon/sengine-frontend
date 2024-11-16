import Icon from "../ui/Icon";

export interface PercentageCardProps {
    icon: string;
    name: string;
    value: number;
}
const PercentageCard = ({ icon, name, value }: PercentageCardProps) => {

    return (
        <div className="flex flex-col items-center p-4 rounded-lg border-2 transition-all hover:scale-105">
            <Icon icon={icon} className="w-10 h-10 mb-3" />
            <div className="font-medium mb-1">{name}</div>
            <div className="text-sm font-semibold">{value}%</div>
        </div>
    );
};

export default PercentageCard;