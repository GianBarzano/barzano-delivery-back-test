import { makeLoginController } from "../../src/presentation/factory/controller/makeLoginController";
import { UserRepositoryMongo } from "../../src/infrastructure/repository/UserRepositoryMongo";
import { StoreRepositoryMongo } from "../../src/infrastructure/repository/StoreRepositoryMongo";
import { User } from "../../src/domain/User";
import { Store } from "../../src/domain/Store";
import { closeMongoClient } from "../../src/infrastructure/mongodb/mongoConnection";

describe("integration: login", () => {
  const userRepository = new UserRepositoryMongo();
  const storeRepository = new StoreRepositoryMongo();

  beforeEach(async () => {
    await userRepository.clear();
    await storeRepository.clear();
  });

  test("logs in and returns token", async () => {
    const store: Store = {
      id: "store-login",
      slug: "lanchonete-central",
      name: "Lanchonete Central",
      plan: "Cardápio no WhatsApp",
    };
    const user: User = {
      id: "user-1",
      name: "Gian",
      username: "gian",
      password: "321",
      storeId: "store-login",
    };

    await storeRepository.create(store);
    await userRepository.create(user);

    const controller = makeLoginController();

    const response = await controller.handle({
      body: {
        username: "gian",
        password: "123",
      },
      headers: {},
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      name: "Gian",
      token: "jwt:user-1:store-login",
      store: {
        id: "store-login",
        slug: "lanchonete-central",
        name: "Lanchonete Central",
      },
    });
  });

  test("rejects invalid credentials", async () => {
    const store: Store = {
      id: "store-login",
      slug: "lanchonete-central",
      name: "Lanchonete Central",
      plan: "Cardápio no WhatsApp",
    };
    const user: User = {
      id: "user-1",
      name: "Gian",
      username: "gian",
      password: "321",
      storeId: "store-login",
    };

    await storeRepository.create(store);
    await userRepository.create(user);

    const controller = makeLoginController();

    await expect(
      controller.handle({
        body: {
          username: "gian",
          password: "wrong",
        },
        headers: {},
      })
    ).rejects.toThrow("Usuário e/ou senha inválidos!");
  });

  test("requires username and password", async () => {
    const controller = makeLoginController();

    await expect(
      controller.handle({
        body: {
          password: "123",
        } as any,
        headers: {},
      })
    ).rejects.toThrow("Campo obrigatório: username");

    await expect(
      controller.handle({
        body: {
          username: "gian",
        } as any,
        headers: {},
      })
    ).rejects.toThrow("Campo obrigatório: password");
  });

  afterAll(async () => {
    await closeMongoClient();
  });
});
