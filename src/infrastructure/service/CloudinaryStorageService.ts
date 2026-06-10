import { StorageService } from "../../application/service/StorageService";

type CloudinaryStorageServiceConfig = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
};

type CloudinaryDeliveryType = "upload" | "private";

export class CloudinaryStorageService implements StorageService {
  private readonly cloudName: string;
  private readonly apiKey: string;
  private readonly apiSecret: string;

  constructor(config: CloudinaryStorageServiceConfig) {
    this.cloudName = config.cloudName;
    this.apiKey = config.apiKey;
    this.apiSecret = config.apiSecret;
  }

  async savePublic(key: string, content: string): Promise<void> {
    return this.upload(key, content, "upload");
  }

  async savePrivate(key: string, content: string): Promise<void> {
    return this.upload(key, content, "private");
  }

  private async upload(
    key: string,
    content: string,
    deliveryType: CloudinaryDeliveryType
  ): Promise<void> {
    const storageKey = this.buildStorageKey(key);
    const assetFolder = this.buildAssetFolder(storageKey);
    const form = new FormData();
    form.append(
      "file",
      new Blob([content], { type: "application/json; charset=utf-8" }),
      storageKey
    );
    form.append("public_id", storageKey);
    if (assetFolder) {
      form.append("asset_folder", assetFolder);
    }

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${this.cloudName}/raw/${deliveryType}`,
      {
        method: "POST",
        headers: {
          Authorization: this.buildBasicAuthHeader(),
        },
        body: form,
      }
    );

    if (!response.ok) {
      const responseBody = await response.text();
      throw new Error(
        `Cloudinary storage save failed (${response.status}): ${responseBody}`
      );
    }
  }

  private buildBasicAuthHeader(): string {
    const token = Buffer.from(`${this.apiKey}:${this.apiSecret}`, "utf8").toString(
      "base64"
    );

    return `Basic ${token}`;
  }

  private buildAssetFolder(key: string): string | undefined {
    const lastSlash = key.lastIndexOf("/");

    if (lastSlash <= 0) {
      return undefined;
    }

    return key.slice(0, lastSlash);
  }

  private buildStorageKey(key: string): string {
    const stage = process.env.STAGE?.trim();

    if (!stage) {
      return key;
    }

    return `${stage}/${key}`;
  }
}
