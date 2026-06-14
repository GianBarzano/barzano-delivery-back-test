import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeCreateStorePhotoUploadSignatureController } from "../src/presentation/factory/controller/makeCreateStorePhotoUploadSignatureController";

export default adaptVercelRoute(
  makeCreateStorePhotoUploadSignatureController(),
  ["get", "options"]
);
