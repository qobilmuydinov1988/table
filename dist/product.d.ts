interface ProductInterface {
    id: number;
    name: string;
    price: number;
}
export declare class Product implements ProductInterface {
    readonly name: string;
    readonly price: number;
    readonly id: number;
    constructor(name: string, price: number);
}
export {};
//# sourceMappingURL=product.d.ts.map