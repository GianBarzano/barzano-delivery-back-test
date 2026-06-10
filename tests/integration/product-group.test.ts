import { makeCreateProductGroupController } from "../../src/presentation/factory/controller/makeCreateProductGroupController";
import { makeUpdateProductGroupController } from "../../src/presentation/factory/controller/makeUpdateProductGroupController";
import { makeDeleteProductGroupController } from "../../src/presentation/factory/controller/makeDeleteProductGroupController";
import { ProductGroupRepositoryMongo } from "../../src/infrastructure/repository/ProductGroupRepositoryMongo";
import {
  authHeaders,
  createTestStore,
  clearIntegrationData,
} from "./testHelpers";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { closeMongoClient } from "../../src/infrastructure/mongodb/mongoConnection";

describe("integration: product group", () => {
  const productGroupRepository = new ProductGroupRepositoryMongo();
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();
  let nowSeed = 1;

  beforeEach(async () => {
    nowSeed = 1;
    jest.spyOn(Date, "now").mockImplementation(() => nowSeed++);
    await userRepository.clear();
    await storeRepository.clear();
    await productGroupRepository.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("creates, updates and deletes a product group", async () => {
    const { storeId } = await createTestStore({
      email: "loja-produtos@exemplo.com",
      storeName: "Lanchonete Produtos",
    });
    const createController = makeCreateProductGroupController();
    const updateController = makeUpdateProductGroupController();
    const deleteController = makeDeleteProductGroupController();

    const createResponse = await createController.handle({
      body: { name: "Bebidas" },
      headers: authHeaders(storeId),
    });

    expect(createResponse.statusCode).toBe(200);
    expect(createResponse.body).toMatchObject({
      storeId,
      name: "Bebidas",
      order: 1,
    });

    const productGroup = createResponse.body as {
      id: string;
      storeId: string;
      name: string;
      order: number;
    };

    const updateResponse = await updateController.handle({
      body: { name: "Bebidas Geladas" },
      query: { productGroupId: productGroup.id },
      headers: authHeaders(storeId),
    });

    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body).toMatchObject({
      id: productGroup.id,
      storeId,
      name: "Bebidas Geladas",
      order: 1,
    });

    const deleteResponse = await deleteController.handle({
      query: { productGroupId: productGroup.id },
      headers: authHeaders(storeId),
    });

    expect(deleteResponse.statusCode).toBe(200);
    expect(deleteResponse.body).toMatchObject({
      storeId,
      name: "Bebidas Geladas",
    });
  });

  test("rejects missing name, duplicate name and unknown group", async () => {
    const { storeId } = await createTestStore({
      email: "loja-produtos-2@exemplo.com",
      storeName: "Lanchonete Produtos 2",
    });
    const createController = makeCreateProductGroupController();
    const updateController = makeUpdateProductGroupController();

    await expect(
      createController.handle({
        body: {},
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Campo obrigatório: name");

    await createController.handle({
      body: { name: "Bebidas" },
      headers: authHeaders(storeId),
    });

    await expect(
      createController.handle({
        body: { name: "Bebidas" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Grupo de produto já existe");

    await expect(
      updateController.handle({
        body: { name: "Lanches" },
        query: { productGroupId: "missing-id" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Grupo de produto não encontrado!");
  });

  test("rejects requests without token", async () => {
    const controller = makeCreateProductGroupController();

    const response = await controller.handle({
      body: { name: "Bebidas" },
      headers: {},
    });

    expect(response.statusCode).toBe(401);
    expect(response.body).toEqual({ message: "Não autorizado" });
  });

  afterAll(async () => {
    await clearIntegrationData();
    await closeMongoClient();
  });
});
