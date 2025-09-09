import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import type { FC } from 'react';

const Show: FC<any> = ({ category }: any) => {

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Category - {category.name}
                </h2>
            }
        >
            <Head title={category.name} />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                                <div className="p-6 text-gray-900 dark:text-gray-100">
                                    <div className="grid gap-1 grid-cols-2 mt-2">
                                        <div>
                                            <div>
                                                <label className="font-bold text-lg">Category ID</label>
                                                <p className="mt-1">{category.id}</p>
                                            </div>
                                            <div className="mt-4">
                                                <label className="font-bold text-lg">Category Name</label>
                                                <p className="mt-1">{category.name}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="mt-4">
                                                <label className="font-bold text-lg">Create Date</label>
                                                <p className="mt-1">{category.created_at}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <label className="font-bold text-lg"></label>
                                        <p className="mt-1"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}


export default Show;