import { Controller } from "../../../presentation/protocol/Controller";
import { VercelRequest, VercelResponse } from "@vercel/node";

type FunctionMethods = "get" | "post" | "put" | "patch" | "delete" | "options";

export function adaptVercelRoute(
  controller: Controller,
  method: FunctionMethods
) {
  return async (req: VercelRequest, res: VercelResponse) => {
		if (req.method?.toLowerCase() !== method) {
			return res.status(404).json({ message: 'API não encontrada' });
		}

    const response = await controller.handle({
      body: req.body,
      params: req.query as any,
      query: req.query,
      headers: req.headers,
    });

    return res.status(response.statusCode).json(response.body);
  };
}
