import ContentDivOperation from '@/Components/ContentDivOperation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import type { IProductPage } from '@/interfaces/pages/product.interface';
import type { FC } from 'react';

const Show: FC<IProductPage> = ({ product }: IProductPage) => {

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Product - {product.name}
                </h2>
            }
        >
            <Head title={product.name} />
            <ContentDivOperation>
                <div className="grid gap-1 grid-cols-2 mt-2">
                    <div>
                        <div>
                            <label className="font-bold text-lg">Category ID</label>
                            <p className="mt-1">{product.id}</p>
                        </div>
                        <div className="mt-4">
                            <label className="font-bold text-lg">Category Name</label>
                            <p className="mt-1">{product.name}</p>
                        </div>
                    </div>
                    <div>
                        <div className="mt-4">
                            <label className="font-bold text-lg">Create Date</label>
                            <p className="mt-1">{product.created_at}</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <label className="font-bold text-lg">Price</label>
                    <p className="mt-1">{product.price}</p>
                </div>
            </ContentDivOperation>
        </AuthenticatedLayout>
    );
}

export default Show;