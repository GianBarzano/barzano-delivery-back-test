import { makeRegisterStoreController } from "../../src/presentation/factory/controller/makeRegisterStoreController";
import { makeCreateProductGroupController } from "../../src/presentation/factory/controller/makeCreateProductGroupController";
import { makeCreateProductController } from "../../src/presentation/factory/controller/makeCreateProductController";
import { makeFindCatalogController } from "../../src/presentation/factory/controller/makeFindCatalogController";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { ProductGroupRepositoryMongo } from "../../src/infrastructure/repository/ProductGroupRepositoryMongo";
import { ProductRepositoryMongo } from "../../src/infrastructure/repository/ProductRepositoryMongo";
import { clearIntegrationData } from "./testHelpers";
import { closeMongoClient } from "../../src/infrastructure/mongodb/mongoConnection";

describe("integration: catalog", () => {
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();
  const productGroupRepository = new ProductGroupRepositoryMongo();
  const productRepository = new ProductRepositoryMongo();

  beforeEach(async () => {
    await userRepository.clear();
    await storeRepository.clear();
    await productGroupRepository.clear();
    await productRepository.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await clearIntegrationData();
    await closeMongoClient();
  });

  test("returns store catalog grouped and ordered", async () => {
    const registerController = makeRegisterStoreController();
    const createGroupController = makeCreateProductGroupController();
    const createProductController = makeCreateProductController();
    const catalogController = makeFindCatalogController();

    const registerResponse = await registerController.handle({
      body: {
        email: "loja@exemplo.com",
        storeName: "Lanchonete Central",
        password: "123456",
        plan: "Cardápio no WhatsApp",
      },
      headers: {},
    });

    const token = (registerResponse.body as { token: string }).token;

    const drinksGroupResponse = await createGroupController.handle({
      body: { name: "Bebidas" },
      headers: { authorization: token },
    });

    const foodGroupResponse = await createGroupController.handle({
      body: { name: "Lanches" },
      headers: { authorization: token },
    });

    const drinksGroup = drinksGroupResponse.body as { id: string };
    const foodGroup = foodGroupResponse.body as { id: string };

    await createProductController.handle({
      body: {
        productGroupId: foodGroup.id,
        name: "X-Burger",
        price: 25,
      },
      headers: { authorization: token },
    });

    await createProductController.handle({
      body: {
        productGroupId: foodGroup.id,
        name: "X-Salada",
        price: 28,
      },
      headers: { authorization: token },
    });

    await createProductController.handle({
      body: {
        productGroupId: drinksGroup.id,
        name: "Suco Natural",
        price: 12,
      },
      headers: { authorization: token },
    });

    const response = await catalogController.handle({
      headers: { authorization: token },
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      groups: [
        {
          name: "Bebidas",
          order: 1,
          products: [
            {
              name: "Suco Natural",
              price: 12,
              order: 1,
            },
          ],
        },
        {
          name: "Lanches",
          order: 2,
          products: [
            {
              name: "X-Burger",
              price: 25,
              order: 1,
            },
            {
              name: "X-Salada",
              price: 28,
              order: 2,
            },
          ],
        },
      ],
    });
  });
});
