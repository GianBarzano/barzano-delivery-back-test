import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeHelloController } from "../src/presentation/factory/makeHelloController";

export default adaptVercelRoute(
  makeHelloController(),
	'get'
);