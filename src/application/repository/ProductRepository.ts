import { Product } from "../../domain/Product";

export interface ProductRepository {
  findById(storeId: string, id: string): Promise<Product | undefined>;
  findByName(
    storeId: string,
    productGroupId: string,
    name: string
  ): Promise<Product | undefined>;
  findLast(
    storeId: string,
    productGroupId: string
  ): Promise<Product | undefined>;
  findAll(storeId: string): Promise<Product[]>;
  create(product: Product): Promise<Product>;
  update(product: Product): Promise<Product>;
  delete(storeId: string, id: string): Promise<void>;
}
