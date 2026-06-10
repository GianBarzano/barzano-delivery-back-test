import { CloudinaryStorageService } from "../../src/infrastructure/service/CloudinaryStorageService";

describe("unit: cloudinary storage service", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    delete process.env.STAGE;
  });

  test("uploads public raw json content to Cloudinary", async () => {
    process.env.STAGE = "prod";
    const fetchMock = jest.spyOn(globalThis as any, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      text: jest.fn().mockResolvedValue(""),
    } as never);

    const service = new CloudinaryStorageService({
      cloudName: "barzano",
      apiKey: "api-key",
      apiSecret: "api-secret",
    });

    await service.savePublic("stores/lanchonete-central/public.json", "{\"ok\":true}");

    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0] as [string, any];
    expect(url).toBe("https://api.cloudinary.com/v1_1/barzano/raw/upload");
    expect(options?.method).toBe("POST");
    expect(options?.headers?.Authorization).toBe("Basic YXBpLWtleTphcGktc2VjcmV0");

    const formData = options?.body as FormData;
    expect(formData.get("public_id")).toBe("prod/stores/lanchonete-central/public.json");
    expect(formData.get("asset_folder")).toBe("prod/stores/lanchonete-central");

    const file = formData.get("file");
    expect(file).toBeInstanceOf(Blob);
  });

  test("uploads private raw json content to Cloudinary", async () => {
    process.env.STAGE = "prod";
    const fetchMock = jest.spyOn(globalThis as any, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      text: jest.fn().mockResolvedValue(""),
    } as never);

    const service = new CloudinaryStorageService({
      cloudName: "barzano",
      apiKey: "api-key",
      apiSecret: "api-secret",
    });

    await service.savePrivate("stores/lanchonete-central/private.json", "{\"ok\":true}");

    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0] as [string, any];
    expect(url).toBe("https://api.cloudinary.com/v1_1/barzano/raw/private");
    expect(options?.headers?.Authorization).toBe("Basic YXBpLWtleTphcGktc2VjcmV0");

    const formData = options?.body as FormData;
    expect(formData.get("public_id")).toBe("prod/stores/lanchonete-central/private.json");
    expect(formData.get("asset_folder")).toBe("prod/stores/lanchonete-central");
  });
});
