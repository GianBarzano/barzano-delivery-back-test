
import { TokenService } from "../../application/service/TokenService";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class AuthMiddleware implements Controller {
  constructor(
    private readonly controller: Controller,
		private readonly tokenService: TokenService
  ) {}

  async handle(
    request: HttpRequest,
  ): Promise<HttpResponse> {
		const authorization = (request.headers?.authorization ??
      request.headers?.Authorization ??
      "") as string;
		const userFromToken = await this.tokenService.getUser(authorization);

		if (!userFromToken) {
			return {
				statusCode: 401,
				body: { message: 'Não autorizado' },
			};
		}

		request.user = userFromToken;

    return this.controller.handle(request);
  }
}
