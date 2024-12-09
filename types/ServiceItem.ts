import { ReactElement } from "react";

interface ServiceItem {
    icon: ReactElement;
    name: string;
    availability?: boolean;
    status?: boolean;
    value?: number | null;
    unit?: string;
}
export type { ServiceItem };
