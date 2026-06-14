import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeFindProductController } from "../src/presentation/factory/controller/makeFindProductController";

export default adaptVercelRoute(
  makeFindProductController(),
  ["get", "options"]
);
