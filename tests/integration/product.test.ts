import { makeCreateProductGroupController } from "../../src/presentation/factory/controller/makeCreateProductGroupController";
import { makeCreateProductController } from "../../src/presentation/factory/controller/makeCreateProductController";
import { makeUpdateProductController } from "../../src/presentation/factory/controller/makeUpdateProductController";
import { makeDeleteProductController } from "../../src/presentation/factory/controller/makeDeleteProductController";
import { makeFindProductController } from "../../src/presentation/factory/controller/makeFindProductController";
import { ProductGroupRepositoryMongo } from "../../src/infrastructure/repository/ProductGroupRepositoryMongo";
import { ProductRepositoryMongo } from "../../src/infrastructure/repository/ProductRepositoryMongo";
import {
  authHeaders,
  createTestStore,
  clearIntegrationData,
} from "./testHelpers";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { closeMongoClient } from "../../src/infrastructure/mongodb/mongoConnection";

describe("integration: product", () => {
  const productGroupRepository = new ProductGroupRepositoryMongo();
  const productRepository = new ProductRepositoryMongo();
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();
  let nowSeed = 1;

  beforeEach(async () => {
    nowSeed = 1;
    jest.spyOn(Date, "now").mockImplementation(() => nowSeed++);
    await userRepository.clear();
    await storeRepository.clear();
    await productGroupRepository.clear();
    await productRepository.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("creates, finds, updates and deletes a product", async () => {
    const { storeId } = await createTestStore({
      email: "loja-produto@exemplo.com",
      storeName: "Lanchonete Produto",
    });
    const groupController = makeCreateProductGroupController();
    const createController = makeCreateProductController();
    const findController = makeFindProductController();
    const updateController = makeUpdateProductController();
    const deleteController = makeDeleteProductController();

    const groupResponse = await groupController.handle({
      body: { name: "Lanches" },
      headers: authHeaders(storeId),
    });

    const productGroup = groupResponse.body as { id: string };

    const createResponse = await createController.handle({
      body: {
        productGroupId: productGroup.id,
        name: "X-Burger",
        price: 25,
      },
      headers: authHeaders(storeId),
    });

    expect(createResponse.statusCode).toBe(200);
    expect(createResponse.body).toMatchObject({
      storeId,
      productGroupId: productGroup.id,
      name: "X-Burger",
      price: 25,
      order: 1,
    });

    const product = createResponse.body as {
      id: string;
      storeId: string;
      productGroupId: string;
      name: string;
      price: number;
      order: number;
    };

    const findResponse = await findController.handle({
      query: { productId: product.id },
      headers: authHeaders(storeId),
    });

    expect(findResponse.statusCode).toBe(200);
    expect(findResponse.body).toMatchObject({
      storeId,
      productGroupId: productGroup.id,
      name: "X-Burger",
      price: 25,
      order: 1,
    });

    const updateResponse = await updateController.handle({
      body: { name: "X-Burger Duplo", price: 30 },
      query: { productId: product.id },
      headers: authHeaders(storeId),
    });

    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body).toMatchObject({
      storeId,
      productGroupId: productGroup.id,
      name: "X-Burger Duplo",
      price: 30,
      order: 1,
    });

    const deleteResponse = await deleteController.handle({
      query: { productId: product.id },
      headers: authHeaders(storeId),
    });

    expect(deleteResponse.statusCode).toBe(200);
    expect(deleteResponse.body).toMatchObject({
      storeId,
      productGroupId: productGroup.id,
      name: "X-Burger Duplo",
      price: 30,
      order: 1,
    });
  });

  test("rejects missing data, unknown group and not found product", async () => {
    const { storeId } = await createTestStore({
      email: "loja-produto-2@exemplo.com",
      storeName: "Lanchonete Produto 2",
    });
    const groupController = makeCreateProductGroupController();
    const createController = makeCreateProductController();
    const updateController = makeUpdateProductController();
    const deleteController = makeDeleteProductController();
    const findController = makeFindProductController();

    await expect(
      createController.handle({
        body: { name: "X-Burger" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Campo obrigatório: productGroupId");

    await expect(
      createController.handle({
        body: { productGroupId: "missing-group", name: "X-Burger" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Grupo de produto não encontrado!");

    const groupResponse = await groupController.handle({
      body: { name: "Lanches" },
      headers: authHeaders(storeId),
    });

    const productGroup = groupResponse.body as { id: string };

    const createdProduct = await createController.handle({
      body: {
        productGroupId: productGroup.id,
        name: "X-Burger",
        price: 25,
      },
      headers: authHeaders(storeId),
    });

    const product = createdProduct.body as { id: string };

    await expect(
      createController.handle({
        body: {
          productGroupId: productGroup.id,
          name: "X-Burger",
          price: 30,
        },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Produto já existe");

    await expect(
      updateController.handle({
        body: {},
        query: { productId: product.id },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Informe ao menos um campo para atualizar");

    await expect(
      updateController.handle({
        body: { name: "Inexistente" },
        query: { productId: "missing-product" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Produto não encontrado!");

    await expect(
      findController.handle({
        query: { productId: "missing-product" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Produto não encontrado!");

    await expect(
      deleteController.handle({
        query: { productId: "missing-product" },
        headers: authHeaders(storeId),
      })
    ).rejects.toThrow("Produto não encontrado!");
  });

  test("rejects unauthenticated requests", async () => {
    const controller = makeCreateProductController();

    const response = await controller.handle({
      body: {
        productGroupId: "group-id",
        name: "Sem token",
        price: 10,
      },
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
