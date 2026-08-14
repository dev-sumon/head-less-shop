export interface Product {
    databaseId: number;
    name: string;
    slug: string;

    price: string | null;
    regularPrice: string | null;
    salePrice: string | null;

    stockStatus: string;

    image: {
        sourceUrl: string;
        altText: string | null;
    } | null;

    shortDescription: string | null;
    description: string | null;
}


export interface CartItem extends Product {
    quantity: number;
}