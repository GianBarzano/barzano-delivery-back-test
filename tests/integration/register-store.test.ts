import { makeRegisterStoreController } from "../../src/presentation/factory/controller/makeRegisterStoreController";
import { makeUpdateStorePhotoController } from "../../src/presentation/factory/controller/makeUpdateStorePhotoController";
import { makeCreateProductGroupController } from "../../src/presentation/factory/controller/makeCreateProductGroupController";
import { makeCreateProductController } from "../../src/presentation/factory/controller/makeCreateProductController";
import { makeUpdateProductPhotoController } from "../../src/presentation/factory/controller/makeUpdateProductPhotoController";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { ProductGroupRepositoryMongo } from "../../src/infrastructure/repository/ProductGroupRepositoryMongo";
import { ProductRepositoryMongo } from "../../src/infrastructure/repository/ProductRepositoryMongo";
import { clearIntegrationData } from "./testHelpers";
import { closeMongoClient } from "../../src/infrastructure/mongodb/mongoConnection";

describe("integration: register store", () => {
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();
  const productGroupRepository = new ProductGroupRepositoryMongo();
  const productRepository = new ProductRepositoryMongo();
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

  test("registers a store with a plan and returns token", async () => {
    const controller = makeRegisterStoreController();

    const response = await controller.handle({
      body: {
        email: "loja@exemplo.com",
        storeName: "Lanchonete Central",
        password: "123456",
        plan: "Cardápio no WhatsApp",
      },
      headers: {},
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      name: "Lanchonete Central",
      slug: "lanchonete-central",
      email: "loja@exemplo.com",
      plan: "Cardápio no WhatsApp",
    });
    expect((response.body as { token: string }).token).toMatch(/^jwt:.+:.+$/);
  });

  test("generates a unique slug when names collide", async () => {
    const controller = makeRegisterStoreController();

    const first = await controller.handle({
      body: {
        email: "loja1@exemplo.com",
        storeName: "Minha Loja",
        password: "123456",
        plan: "Cardápio no WhatsApp",
      },
      headers: {},
    });

    const second = await controller.handle({
      body: {
        email: "loja2@exemplo.com",
        storeName: "Minha Loja",
        password: "123456",
        plan: "Cardápio no WhatsApp",
      },
      headers: {},
    });

    expect(first.body).toMatchObject({ slug: "minha-loja" });
    expect(second.body).toMatchObject({ slug: "minha-loja-2" });
  });

  test("updates store photo and product photo", async () => {
    const registerController = makeRegisterStoreController();
    const storePhotoController = makeUpdateStorePhotoController();
    const createGroupController = makeCreateProductGroupController();
    const createProductController = makeCreateProductController();
    const updateProductPhotoController = makeUpdateProductPhotoController();

    const registerResponse = await registerController.handle({
      body: {
        email: "loja@exemplo.com",
        storeName: "Lanchonete Central",
        password: "123456",
        plan: "Gestão de Pedidos",
      },
      headers: {},
    });

    const token = (registerResponse.body as { token: string }).token;

    const storePhotoResponse = await storePhotoController.handle({
      body: {
        photoUrl: "https://cdn.exemplo.com/loja.png",
      },
      headers: {
        authorization: token,
      },
    });

    expect(storePhotoResponse.statusCode).toBe(200);
    expect(storePhotoResponse.body).toMatchObject({
      name: "Lanchonete Central",
      plan: "Gestão de Pedidos",
      photoUrl: "https://cdn.exemplo.com/loja.png",
    });

    const groupResponse = await createGroupController.handle({
      body: { name: "Bebidas" },
      headers: {
        authorization: token,
      },
    });

    const productGroup = groupResponse.body as { id: string };

    const productResponse = await createProductController.handle({
      body: {
        productGroupId: productGroup.id,
        name: "Suco Natural",
        price: 12,
      },
      headers: {
        authorization: token,
      },
    });

    const product = productResponse.body as { id: string };

    const updateProductPhotoResponse = await updateProductPhotoController.handle({
      query: {
        productId: product.id,
      },
      body: {
        photoUrl: "https://cdn.exemplo.com/produto.png",
      },
      headers: {
        authorization: token,
      },
    });

    expect(updateProductPhotoResponse.statusCode).toBe(200);
    expect(updateProductPhotoResponse.body).toMatchObject({
      storeId: (registerResponse.body as { storeId: string }).storeId,
      productGroupId: productGroup.id,
      name: "Suco Natural",
      price: 12,
      photoUrl: "https://cdn.exemplo.com/produto.png",
    });
  });

  test("rejects invalid plan", async () => {
    const controller = makeRegisterStoreController();

    await expect(
      controller.handle({
        body: {
          email: "loja@exemplo.com",
          storeName: "Lanchonete Central",
          password: "123456",
          plan: "Plano inválido" as any,
        },
        headers: {},
      })
    ).rejects.toThrow("Plano inválido");
  });

  test("rejects missing fields in controller", async () => {
    const controller = makeRegisterStoreController();

    await expect(
      controller.handle({
        body: {
          storeName: "Lanchonete Central",
          password: "123456",
          plan: "Cardápio no WhatsApp",
        } as any,
        headers: {},
      })
    ).rejects.toThrow("Campo obrigatório: email");

    await expect(
      controller.handle({
        body: {
          email: "loja@exemplo.com",
          password: "123456",
          plan: "Cardápio no WhatsApp",
        } as any,
        headers: {},
      })
    ).rejects.toThrow("Campo obrigatório: storeName");

    await expect(
      controller.handle({
        body: {
          email: "loja@exemplo.com",
          storeName: "Lanchonete Central",
          plan: "Cardápio no WhatsApp",
        } as any,
        headers: {},
      })
    ).rejects.toThrow("Campo obrigatório: password");

    await expect(
      controller.handle({
        body: {
          email: "loja@exemplo.com",
          storeName: "Lanchonete Central",
          password: "123456",
        } as any,
        headers: {},
      })
    ).rejects.toThrow("Campo obrigatório: plan");
  });

  afterAll(async () => {
    await clearIntegrationData();
    await closeMongoClient();
  });
});
