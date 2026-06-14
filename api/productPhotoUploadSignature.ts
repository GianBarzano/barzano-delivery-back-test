import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeCreateProductPhotoUploadSignatureController } from "../src/presentation/factory/controller/makeCreateProductPhotoUploadSignatureController";

export default adaptVercelRoute(
  makeCreateProductPhotoUploadSignatureController(),
  ["get", "options"]
);
