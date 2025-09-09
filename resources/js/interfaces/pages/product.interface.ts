import { IBasePage } from './base.interface';
import { IPaginatedResponse } from './pagination.interface';

interface IProduct extends IBasePage {
    name: string,
    price: string,
    image_path?: string,
    is_active?: number,
}

export interface IProductPage {
    product: IProduct
}

export interface IPaginateProductPage extends IPaginatedResponse<IProduct> {
    products: IPaginatedResponse<IProduct>;
    queryParams: Record<string, any>;
    success?: string;
}