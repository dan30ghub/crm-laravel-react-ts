import Pagination from '@/Components/Pagination';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { FC, useState } from 'react';
import TableHeader from '@/Components/TableHeader';

const Index: FC<any> = ({ categories, queryParams = null, success }: any) => {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    queryParams = queryParams || {};

    const searchFieldChanged = (name: string, value: any) => {
        if (value) {
            queryParams[name] = value;
        } else {
            delete queryParams[name];
        }
        router.get(route("category.index"), queryParams);
    };

    const onKeyDown = (name: string, event: any) => {
        if (event.key !== 'Enter') return;
        searchFieldChanged(name, event.target.value);
    };

    const sortChanged = (name: string) => {
        if (name === queryParams.sort_field) {
            if (queryParams.sort_direction == "asc") {
                queryParams.sort_direction = "desc";
            } else {
                queryParams.sort_direction = "asc";
            }
        } else {
            queryParams.sort_field = name;
            queryParams.sort_direction = "asc";
        }
        router.get(route("category.index"), queryParams);
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Categories
                </h2>
            }
        >
            <Head title="Categories" />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="overflow-auto">
                                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase-vorder-b-2 border-gray-500">
                                        <tr className="text-nowrap">
                                            <th className="px-3 py-2"></th>
                                            <th className="px-3 py-2">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.name}
                                                    placeholder="Category"
                                                    onBlur={e => searchFieldChanged('name', e.target.value)}
                                                    onKeyDown={e => onKeyDown('name', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-2"> </th>
                                            <th className="px-3 py-2"></th>
                                        </tr>
                                    </thead>
                                    <thead className="text-xs text-gray-700 uppercase-vorder-b-2 border-gray-500">
                                        <tr className="text-nowrap">
                                            <TableHeader
                                                name="id"
                                                sort_field={queryParams.sort_field}
                                                sort_direction={queryParams.sort_direction}
                                                sortChanged={sortChanged}
                                            >
                                                ID
                                            </TableHeader>
                                            <TableHeader
                                                name="name"
                                                sort_field={queryParams.sort_field}
                                                sort_direction={queryParams.sort_direction}
                                                sortChanged={sortChanged}
                                            >
                                                Name
                                            </TableHeader>
                                            <TableHeader
                                                name="created_at"
                                                sort_field={queryParams.sort_field}
                                                sort_direction={queryParams.sort_direction}
                                                sortChanged={sortChanged}
                                            >
                                                Created Date
                                            </TableHeader>
                                            <th className="px-3 py-2 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categories.data.map((category: any) => (
                                            <tr key={category.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                <td className="px-3 py-2"> {category.id} </td>
                                                <th className="px-3 py-2 text-blue-800 hover:underline text-nowrap">
                                                    <Link href={route("category.show", category)}>
                                                        {category.name}
                                                    </Link>
                                                </th>
                                                <td className="px-3 py-2"> {category.created_at} </td>
                                                <td className="px-3 py-2">
                                                    <Link href={route("category.edit", category.id)}
                                                        className="font-medium text-blue-600 dark:item-blue-500 hover:underline mx-1"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <Link href={route("category.destroy", category.id)}
                                                        className="font-medium text-red-600 dark:item-blue-500 hover:underline mx-1"
                                                    >
                                                        Delete
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <Pagination links={categories.meta.links} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};
export default Index;