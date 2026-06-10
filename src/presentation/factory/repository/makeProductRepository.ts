import { ProductRepository } from "../../../application/repository/ProductRepository";
import { ProductRepositoryMongo } from "../../../infrastructure/repository/ProductRepositoryMongo";

export function makeProductRepository(): ProductRepository {
  return new ProductRepositoryMongo();
}
