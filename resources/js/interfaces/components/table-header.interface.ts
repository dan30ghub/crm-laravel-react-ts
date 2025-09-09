import type { ReactNode } from 'react';

export interface ITableHeaderComponent {
    name: any,
    isSortable?: boolean,
    sort_field?: string,
    sort_direction?: string,
    sortChanged: (name: string) => void,
    children?: ReactNode;
}