import { StorageService } from "../../../application/service/StorageService";
import { CloudinaryStorageService } from "../../../infrastructure/service/CloudinaryStorageService";
import { NoopStorageService } from "../../../infrastructure/service/NoopStorageService";

export function makeStorageService(): StorageService {
  if (process.env.STAGE !== "prod" && process.env.STAGE !== "test") {
    return new NoopStorageService();
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary storage environment variables are required: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET"
    );
  }

  return new CloudinaryStorageService({
    cloudName,
    apiKey,
    apiSecret,
  });
}
