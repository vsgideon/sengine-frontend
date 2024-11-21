interface ServiceItem {
    icon: string;
    name: string;
    availibilty?: boolean;
    status?: boolean;
    value?: number | null;
    unit?: string;
}
export type { ServiceItem };