import { UserRepository } from "../../../application/repository/UserRepository";
import { UserRepositoryMongo } from "../../../infrastructure/repository/UserRepositoryMongo";

export function makeUserRepository(): UserRepository {
  return new UserRepositoryMongo();
}
