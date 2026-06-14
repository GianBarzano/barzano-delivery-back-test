import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeUpdateProductPhotoController } from "../src/presentation/factory/controller/makeUpdateProductPhotoController";

export default adaptVercelRoute(
  makeUpdateProductPhotoController(),
  ["patch", "options"]
);
