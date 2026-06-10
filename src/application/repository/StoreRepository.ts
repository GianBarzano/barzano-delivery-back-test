import { Store } from "../../domain/Store";

export interface StoreRepository {
  findById(id: string): Promise<Store | undefined>;
  findBySlug(slug: string): Promise<Store | undefined>;
  create(store: Store): Promise<Store>;
  update(store: Store): Promise<Store>;
}
