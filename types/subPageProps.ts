export type SubPageProps = {
  params: {
    name: string;
  };
  searchParams: {
    id?: string;
    producer_id?: string;
    startDate?: string | string[];
    endDate?: string | string[];
  };
};
