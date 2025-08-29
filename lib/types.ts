//product type from fakestoreapi.com
export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating?: {
        rate: number;
        count: number;
    };
}

//cart item type
export interface CartItem extends Product {
    quantity: number;
}

export interface CartState {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
}

export interface ProductFilters {
    search: string;
    category: string;
    minPrice: number;
    maxPrice: number;
}