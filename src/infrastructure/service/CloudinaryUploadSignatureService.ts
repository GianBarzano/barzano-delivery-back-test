import crypto from "crypto";
import { SignedUploadSignatureDto } from "../../application/dto/SignedUploadSignatureDto";
import {
  CreateUploadSignatureInput,
  SignedUploadSignatureService,
} from "../../application/service/SignedUploadSignatureService";

type CloudinaryUploadSignatureServiceConfig = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
};

export class CloudinaryUploadSignatureService
  implements SignedUploadSignatureService
{
  private readonly cloudName: string;
  private readonly apiKey: string;
  private readonly apiSecret: string;

  constructor(config: CloudinaryUploadSignatureServiceConfig) {
    this.cloudName = config.cloudName;
    this.apiKey = config.apiKey;
    this.apiSecret = config.apiSecret;
  }

  createUploadSignature(
    input: CreateUploadSignatureInput
  ): SignedUploadSignatureDto {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const publicId = this.buildStorageKey(input.publicId);
    const assetFolder = this.buildStorageKey(input.assetFolder);
    const overwrite = "true";
    const signature = this.buildSignature({
      asset_folder: assetFolder,
      overwrite,
      public_id: publicId,
      timestamp,
    });

    return {
      apiKey: this.apiKey,
      uploadUrl: `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
      timestamp,
      signature,
      publicId,
      assetFolder,
      resourceType: "image",
      overwrite,
    };
  }

  private buildStorageKey(key: string): string {
    const stage = process.env.STAGE?.trim();

    if (!stage) {
      return key;
    }

    return `${stage}/${key}`;
  }

  private buildSignature(params: Record<string, string>): string {
    const payload = Object.entries(params)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, value]) => `${key}=${value}`)
      .join("&");

    return crypto.createHash("sha1").update(payload + this.apiSecret).digest("hex");
  }
}
