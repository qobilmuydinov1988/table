import { CreateId } from "./createId";

interface ProductInterface {
  id: number;
  name: string;
  price: number;
}

export class Product implements ProductInterface {
  readonly name: string;
  readonly price: number;
  readonly id: number;

  constructor(name: string, price: number) {
    this.id = CreateId.getId();
    this.name = name;
    this.price = price;
  }
}
