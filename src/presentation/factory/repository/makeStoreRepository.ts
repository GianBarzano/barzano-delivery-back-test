import { StoreRepository } from "../../../application/repository/StoreRepository";
import { StoreRepositoryMongo } from "../../../infrastructure/repository/StoreRepositoryMongo";

export function makeStoreRepository(): StoreRepository {
  return new StoreRepositoryMongo();
}
