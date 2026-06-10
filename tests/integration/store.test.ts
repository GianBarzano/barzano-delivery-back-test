import { makeRegisterStoreController } from "../../src/presentation/factory/controller/makeRegisterStoreController";
import { makeFindStoreController } from "../../src/presentation/factory/controller/makeFindStoreController";
import { makeUpdateStoreController } from "../../src/presentation/factory/controller/makeUpdateStoreController";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { closeMongoClient } from "../../src/infrastructure/mongodb/mongoConnection";

describe("integration: store", () => {
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();

  beforeEach(async () => {
    await userRepository.clear();
    await storeRepository.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await closeMongoClient();
  });

  test("finds the authenticated store data", async () => {
    const registerController = makeRegisterStoreController();
    const findController = makeFindStoreController();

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

    const response = await findController.handle({
      headers: {
        authorization: token,
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      id: (registerResponse.body as { storeId: string }).storeId,
      slug: "lanchonete-central",
      name: "Lanchonete Central",
      plan: "Cardápio no WhatsApp",
    });
  });

  test("updates store configuration", async () => {
    const registerController = makeRegisterStoreController();
    const updateController = makeUpdateStoreController();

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

    const response = await updateController.handle({
      body: {
        name: "Lanchonete Central 24h",
        phone: "11999999999",
        slug: "lanchonete-24h",
        address: "Rua X, 123",
        lat: -23.55,
        lng: -46.63,
      },
      headers: {
        authorization: token,
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      id: (registerResponse.body as { storeId: string }).storeId,
      slug: "lanchonete-24h",
      name: "Lanchonete Central 24h",
      phone: "11999999999",
      address: "Rua X, 123",
      lat: -23.55,
      lng: -46.63,
      plan: "Gestão de Pedidos",
    });
  });

  test("rejects duplicate slug on store update", async () => {
    const registerController = makeRegisterStoreController();
    const updateController = makeUpdateStoreController();

    await registerController.handle({
      body: {
        email: "loja1@exemplo.com",
        storeName: "Lanchonete Central",
        password: "123456",
        plan: "Cardápio no WhatsApp",
      },
      headers: {},
    });

    const secondRegisterResponse = await registerController.handle({
      body: {
        email: "loja2@exemplo.com",
        storeName: "Outra Loja",
        password: "123456",
        plan: "Cardápio no WhatsApp",
      },
      headers: {},
    });

    const token = (secondRegisterResponse.body as { token: string }).token;

    await expect(
      updateController.handle({
        body: {
          slug: "lanchonete-central",
        },
        headers: {
          authorization: token,
        },
      })
    ).rejects.toThrow("Slug já existe");
  });
});
