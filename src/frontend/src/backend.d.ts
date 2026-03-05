import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInquiry {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface Product {
    id: bigint;
    featured: boolean;
    name: string;
    description: string;
    category: string;
    price: bigint;
}
export interface backendInterface {
    addProduct(name: string, description: string, price: bigint, category: string, featured: boolean): Promise<void>;
    getCategories(): Promise<Array<string>>;
    getContactInquiries(): Promise<Array<ContactInquiry>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    isFeatured(category: string): Promise<boolean>;
    submitContactInquiry(name: string, email: string, phone: string, message: string): Promise<void>;
}
