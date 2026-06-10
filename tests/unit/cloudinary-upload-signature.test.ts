import crypto from "crypto";
import { Store } from "../../src/domain/Store";
import { Product } from "../../src/domain/Product";
import { StoreRepository } from "../../src/application/repository/StoreRepository";
import { ProductRepository } from "../../src/application/repository/ProductRepository";
import { CloudinaryUploadSignatureService } from "../../src/infrastructure/service/CloudinaryUploadSignatureService";
import { CreateStorePhotoUploadSignatureUseCase } from "../../src/application/use-case/CreateStorePhotoUploadSignatureUseCase";
import { CreateProductPhotoUploadSignatureUseCase } from "../../src/application/use-case/CreateProductPhotoUploadSignatureUseCase";

describe("unit: cloudinary upload signature", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    delete process.env.STAGE;
  });

  test("builds the store photo upload signature", async () => {
    process.env.STAGE = "prod";
    jest.spyOn(Date, "now").mockReturnValue(1710000000000);

    const store: Store = {
      id: "store-1",
      slug: "lanchonete-central",
      name: "Lanchonete Central",
      plan: "Cardápio no WhatsApp",
    };

    const storeRepository: StoreRepository = {
      findById: jest.fn().mockResolvedValue(store),
      findBySlug: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    };

    const service = new CloudinaryUploadSignatureService({
      cloudName: "barzano",
      apiKey: "api-key",
      apiSecret: "api-secret",
    });

    const useCase = new CreateStorePhotoUploadSignatureUseCase(
      storeRepository,
      service
    );

    const result = await useCase.exec("store-1");

    expect(result).toMatchObject({
      apiKey: "api-key",
      uploadUrl: "https://api.cloudinary.com/v1_1/barzano/image/upload",
      timestamp: "1710000000",
      publicId: "prod/stores/lanchonete-central/store/image",
      assetFolder: "prod/stores/lanchonete-central/store",
      resourceType: "image",
      overwrite: "true",
    });

    const expectedSignature = crypto
      .createHash("sha1")
      .update(
        [
          "asset_folder=prod/stores/lanchonete-central/store",
          "overwrite=true",
          "public_id=prod/stores/lanchonete-central/store/image",
          "timestamp=1710000000",
        ].join("&") + "api-secret"
      )
      .digest("hex");

    expect(result.signature).toBe(expectedSignature);
  });

  test("builds the product photo upload signature", async () => {
    process.env.STAGE = "prod";
    jest.spyOn(Date, "now").mockReturnValue(1710000000000);

    const store: Store = {
      id: "store-1",
      slug: "lanchonete-central",
      name: "Lanchonete Central",
      plan: "Cardápio no WhatsApp",
    };

    const product: Product = {
      id: "product-1",
      storeId: "store-1",
      productGroupId: "group-1",
      name: "X-Burger",
      price: 25,
      order: 1,
    };

    const storeRepository: StoreRepository = {
      findById: jest.fn().mockResolvedValue(store),
      findBySlug: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    };

    const productRepository: ProductRepository = {
      findById: jest.fn().mockResolvedValue(product),
      findByName: jest.fn(),
      findLast: jest.fn(),
      findAll: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const service = new CloudinaryUploadSignatureService({
      cloudName: "barzano",
      apiKey: "api-key",
      apiSecret: "api-secret",
    });

    const useCase = new CreateProductPhotoUploadSignatureUseCase(
      storeRepository,
      productRepository,
      service
    );

    const result = await useCase.exec("store-1", "product-1");

    expect(result.publicId).toBe(
      "prod/stores/lanchonete-central/products/product-1/image"
    );
    expect(result.assetFolder).toBe(
      "prod/stores/lanchonete-central/products/product-1"
    );
    expect(result.uploadUrl).toBe(
      "https://api.cloudinary.com/v1_1/barzano/image/upload"
    );
  });
});
