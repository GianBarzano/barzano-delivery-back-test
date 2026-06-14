import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeLoginController } from "../src/presentation/factory/controller/makeLoginController";

export default adaptVercelRoute(makeLoginController(), ["post", "options"]);
