
import { ValidationError } from "../../application/error/ValidationError";
import { LoginUseCase } from "../../application/use-case/LoginUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class LoginController implements Controller<{username: string, password: string}> {
  constructor(
    private readonly loginUseCase: LoginUseCase,
  ) {}

  async handle(
    request: HttpRequest<{username: string, password: string}>,
  ): Promise<HttpResponse> {
		const { username, password } = request.body ?? {};

		if (!username){
			throw new ValidationError('Campo obrigatório: username');
		}
		if (!password){
			throw new ValidationError('Campo obrigatório: password');
		}

    const login = await this.loginUseCase.exec(username, password);

    return {
      statusCode: 200,
      body: login,
    };
  }
}
