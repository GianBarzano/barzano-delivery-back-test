import { ProductGroupRepository } from "../../../application/repository/ProductGroupRepository";
import { ProductGroupRepositoryMongo } from "../../../infrastructure/repository/ProductGroupRepositoryMongo";

export function makeProductGroupRepository(): ProductGroupRepository {
  return new ProductGroupRepositoryMongo();
}
