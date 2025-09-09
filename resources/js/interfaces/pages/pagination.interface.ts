interface ILink {
    url: string | null;
    label: string;
    active: boolean;
}

interface IMeta {
    current_page: number;
    from: number | null;
    last_page: number;
    links: ILink[];
    path: string;
    per_page: number;
    to: number | null;
    total: number;
}

export interface IPaginatedResponse<T> {
    data: T[];
    meta: IMeta;
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
}
