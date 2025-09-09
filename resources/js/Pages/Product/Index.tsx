import Pagination from '@/Components/Pagination';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import type { FC } from 'react';
import TableHeader from '@/Components/TableHeader';
import type { IPaginateProductPage } from '@/interfaces/pages/product.interface';

const Index: FC<IPaginateProductPage> = ({ products, queryParams, success }: IPaginateProductPage) => {
    queryParams = queryParams || {};

    const searchFieldChanged = (name: string, value: any) => {
        if (value) {
            queryParams[name] = value;
        } else {
            delete queryParams[name];
        }
        router.get(route("product.index"), queryParams);
    };

    const handleDeleteKeyDown = (name: string, event: any) => {
        if (event.key !== "Enter") return;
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
        router.get(route("product.index"), queryParams);
    };

    const { processing, delete: destroy } = useForm();

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Do you want to delete a product - ${id}. ${name}`)) {
            destroy(route("product.destroy", id));
        }
    }

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        All Products
                    </h2>
                    <Link href={route("product.create")} className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600">
                        Add new
                    </Link>
                </div>
            }
        >
            <Head title="Products" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {success && (
                        <div className="bg-emerald-500 py-2 px-4 text-white rounded mb-4">
                            {success}
                        </div>
                    )}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="overflow-auto">
                                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase-vorder-b-2 border-gray-500">
                                        <tr className="text-nowrap">
                                            <th className="px-3 py-2"></th>
                                            <th className="px-3 py-2">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.name}
                                                    placeholder="Product"
                                                    onBlur={e => searchFieldChanged('name', e.target.value)}
                                                    onKeyDown={e => handleDeleteKeyDown('name', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-2"></th>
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
                                                name="price"
                                                sort_field={queryParams.sort_field}
                                                sort_direction={queryParams.sort_direction}
                                                sortChanged={sortChanged}
                                            >
                                                Price
                                            </TableHeader>
                                            <th>
                                                <div className="px-3 py-3 flex items-center justify-between gap-1 cursor-pointer">
                                                    Image
                                                </div>
                                            </th>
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
                                        {products.data.map((product: any) => (
                                            <tr key={product.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                <td className="px-3 py-2"> {product.id} </td>
                                                {/* <td className="px-3 py-2"> {product.name} </td> */}
                                                <th className="px-3 py-2 text-blue-800 hover:underline text-nowrap">
                                                    <Link href={route("product.show", product)}>
                                                        {product.name}
                                                    </Link>
                                                </th>
                                                <td className="px-3 py-2"> {product.price} </td>
                                                <td className="px-3 py-2">
                                                    <img src={product.image} alt="" />
                                                </td>
                                                <td className="px-3 py-2"> {product.created_at} </td>
                                                <td className="px-3 py-2">
                                                    <Link href={route("product.edit", product.id)}
                                                        className="font-medium text-blue-600 dark:item-blue-500 hover:underline mx-1"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button disabled={processing}
                                                        onClick={() => handleDelete(product.id, product.name)}
                                                        className="font-medium text-red-600 dark:text-red-500 hover:underline mx-1"
                                                    >
                                                        {/* <Button disabled={processing} onClick={() => handleDelete(product.id, product.name)} className="bg-red-500 hover:bg-red-700">Delete</Button> */}
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <Pagination links={products.meta.links} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};
export default Index;