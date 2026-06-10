import { ProductGroup } from "../../domain/ProductGroup";

export interface ProductGroupRepository {
  findById(storeId: string, id: string): Promise<ProductGroup | undefined>;
  findByName(storeId: string, name: string): Promise<ProductGroup | undefined>;
  findLast(storeId: string): Promise<ProductGroup | undefined>;
  findAll(storeId: string): Promise<ProductGroup[]>;
  create(productGroup: ProductGroup): Promise<ProductGroup>;
  update(productGroup: ProductGroup): Promise<ProductGroup>;
  delete(storeId: string, id: string): Promise<void>;
}
