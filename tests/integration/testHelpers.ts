import { makeRegisterStoreController } from "../../src/presentation/factory/controller/makeRegisterStoreController";
import { StorePlan } from "../../src/domain/Store";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { ProductGroupRepositoryMongo } from "../../src/infrastructure/repository/ProductGroupRepositoryMongo";
import { ProductRepositoryMongo } from "../../src/infrastructure/repository/ProductRepositoryMongo";

export function authHeaders(storeId: string) {
  return {
    authorization: `jwt:user-1:${storeId}`,
  };
}

export async function createTestStore(input?: {
  email?: string;
  storeName?: string;
  password?: string;
  plan?: string;
}) {
  const controller = makeRegisterStoreController();

  const response = await controller.handle({
    body: {
      email: input?.email ?? "loja@exemplo.com",
      storeName: input?.storeName ?? "Lanchonete Central",
      password: input?.password ?? "123456",
      plan: (input?.plan ?? "Cardápio no WhatsApp") as StorePlan,
    },
    headers: {},
  });

  return {
    storeId: (response.body as { storeId: string }).storeId,
    token: (response.body as { token: string }).token,
    response,
  };
}

export async function clearIntegrationData() {
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();
  const productGroupRepository = new ProductGroupRepositoryMongo();
  const productRepository = new ProductRepositoryMongo();

  await userRepository.clear();
  await storeRepository.clear();
  await productGroupRepository.clear();
  await productRepository.clear();
}
