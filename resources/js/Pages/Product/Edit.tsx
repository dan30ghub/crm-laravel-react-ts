import ContentDivOperation from '@/Components/ContentDivOperation';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import type { IProductPage } from '@/interfaces/pages/product.interface';
import type { FC, FormEvent } from 'react';

const Edit: FC<IProductPage> = ({ product }: IProductPage) => {
    const { data, setData, put, processing, errors } = useForm({
        image: "",
        name: product.name || "",
        price: product.price || "",
        _method: "PUT",
    });

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        put(route("product.update", product.id));
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Edit project "{product.name}"
                </h2>
            }
        >
            <Head title="Products" />
            <ContentDivOperation>
                <form
                    onSubmit={onSubmit}
                    className="p-4 sm:p-8 bg-white dark:bg-gray-800 shadow sm:rounded-lg"
                >
                    <div>
                        <InputLabel
                            htmlFor="product_image_path"
                            value="product Image"
                        />
                        <TextInput
                            id="product_image_path"
                            type="file"
                            name="image_path"
                            className="mt-1 block w-full"
                            onChange={(e) => setData("image", e.target.value)} //  e.target.files[0] )} 
                        />
                        <InputError message={errors.image} className="mt-2" />
                    </div>
                    <div className="mt-4">
                        <InputLabel htmlFor="product_name" value="product Name" />

                        <TextInput
                            id="product_name"
                            type="text"
                            name="name"
                            value={data.name}
                            className="mt-1 block w-full"
                            isFocused={true}
                            onChange={(e) => setData("name", e.target.value)}
                        />

                        <InputError message={errors.name} className="mt-2" />
                    </div>
                    <div className="mt-4">
                        <InputLabel
                            htmlFor="product_price"
                            value="product price"
                        />
                        <TextInput
                            id="product_price"
                            type="text"
                            name="price"
                            value={data.price}
                            className="mt-1 block w-full"
                            onChange={(e) => setData("price", e.target.value)}
                        />

                        <InputError message={errors.price} className="mt-2" />
                    </div>
                    <div className="mt-4 text-right">
                        <Link
                            href={route("product.index")}
                            className="bg-gray-100 py-1 px-3 text-gray-800 rounded shadow transition-all hover:bg-gray-200 mr-2"
                        >
                            Cancel
                        </Link>
                        <button disabled={processing} className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600">
                            Submit
                        </button>
                    </div>

                </form>
            </ContentDivOperation>
        </AuthenticatedLayout>
    );
}

export default Edit;