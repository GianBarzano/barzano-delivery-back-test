import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeCreateProductGroupController } from "../src/presentation/factory/controller/makeCreateProductGroupController";

export default adaptVercelRoute(
  makeCreateProductGroupController(),
	["post", "options"]
);