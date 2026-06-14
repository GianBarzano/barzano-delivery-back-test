import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeUpdateStorePhotoController } from "../src/presentation/factory/controller/makeUpdateStorePhotoController";

export default adaptVercelRoute(
  makeUpdateStorePhotoController(),
  ["patch", "options"]
);
