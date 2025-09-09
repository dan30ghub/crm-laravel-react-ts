import type { FC } from 'react';
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/16/solid';
import type { ITableHeaderComponent } from '@/interfaces/components/table-header.interface';

const TableHeader: FC<ITableHeaderComponent> = ({ name, isSortable = true, sort_field = null, sort_direction = null, sortChanged, children }) => {
    return (
        <th onClick={(e) => sortChanged(name)}>
            <div className="px-3 py-3 flex items-center justify-between gap-1 cursor-pointer">
                {children}
                {isSortable && (
                    <div>
                        <ChevronUpIcon
                            className={
                                "w-4 " +
                                (sort_field === name && sort_direction === "asc"
                                    ? "text-fuchsia-600"
                                    : "")
                            }
                        />
                        <ChevronDownIcon
                            className={
                                "w-4 -mt-2 " +
                                (sort_field === name && sort_direction === "desc"
                                    ? "text-fuchsia-600"
                                    : "")
                            }
                        />
                    </div>
                )}
            </div>
        </th>
    );
}
export default TableHeader;