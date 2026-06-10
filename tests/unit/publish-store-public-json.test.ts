import { PublishStorePublicJsonUseCase } from "../../src/application/use-case/PublishStorePublicJsonUseCase";
import { StoreRepository } from "../../src/application/repository/StoreRepository";
import { ProductGroupRepository } from "../../src/application/repository/ProductGroupRepository";
import { ProductRepository } from "../../src/application/repository/ProductRepository";
import { StorageService } from "../../src/application/service/StorageService";
import { Store } from "../../src/domain/Store";
import { ProductGroup } from "../../src/domain/ProductGroup";
import { Product } from "../../src/domain/Product";

describe("unit: publish store public json", () => {
  test("saves the public store json with store and catalog data", async () => {
    const store: Store = {
      id: "store-1",
      slug: "lanchonete-central",
      name: "Lanchonete Central",
      phone: "11999999999",
      address: "Rua X, 123",
      lat: -23.55,
      lng: -46.63,
      plan: "Cardápio no WhatsApp",
      photoUrl: "https://cdn.exemplo.com/loja.png",
    };

    const groups: ProductGroup[] = [
      {
        id: "group-2",
        storeId: "store-1",
        name: "Bebidas",
        order: 2,
      },
      {
        id: "group-1",
        storeId: "store-1",
        name: "Lanches",
        order: 1,
      },
    ];

    const products: Product[] = [
      {
        id: "product-3",
        storeId: "store-1",
        productGroupId: "group-1",
        name: "X-Salada",
        price: 28,
        order: 2,
        photoUrl: "https://cdn.exemplo.com/x-salada.png",
      },
      {
        id: "product-2",
        storeId: "store-1",
        productGroupId: "group-2",
        name: "Suco Natural",
        price: 12,
        order: 1,
      },
      {
        id: "product-1",
        storeId: "store-1",
        productGroupId: "group-1",
        name: "X-Burger",
        price: 25,
        order: 1,
      },
    ];

    const storeRepository: StoreRepository = {
      findById: jest.fn().mockResolvedValue(store),
      findBySlug: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    };

    const productGroupRepository: ProductGroupRepository = {
      findById: jest.fn(),
      findByName: jest.fn(),
      findLast: jest.fn(),
      findAll: jest.fn().mockResolvedValue(groups),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const productRepository: ProductRepository = {
      findById: jest.fn(),
      findByName: jest.fn(),
      findLast: jest.fn(),
      findAll: jest.fn().mockResolvedValue(products),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const storageService: StorageService = {
      savePublic: jest.fn().mockResolvedValue(undefined),
      savePrivate: jest.fn().mockResolvedValue(undefined),
    };

    const useCase = new PublishStorePublicJsonUseCase(
      storeRepository,
      productGroupRepository,
      productRepository,
      storageService
    );

    const payload = await useCase.exec("store-1");

    expect(storageService.savePublic).toHaveBeenCalledWith(
      "stores/lanchonete-central/public.json",
      JSON.stringify(payload, null, 2)
    );
    expect(payload).toMatchObject({
      store: {
        id: "store-1",
        slug: "lanchonete-central",
        name: "Lanchonete Central",
        phone: "11999999999",
        address: "Rua X, 123",
        lat: -23.55,
        lng: -46.63,
        photoUrl: "https://cdn.exemplo.com/loja.png",
      },
      groups: [
        {
          name: "Lanches",
          order: 1,
          products: [
            {
              name: "X-Burger",
              order: 1,
              price: 25,
            },
            {
              name: "X-Salada",
              order: 2,
              price: 28,
              photoUrl: "https://cdn.exemplo.com/x-salada.png",
            },
          ],
        },
        {
          name: "Bebidas",
          order: 2,
          products: [
            {
              name: "Suco Natural",
              order: 1,
              price: 12,
            },
          ],
        },
      ],
    });
  });
});
