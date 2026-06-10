
import { CreateProductGroupUseCase } from "../../application/use-case/CreateProductGroupUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class CreateProductGroupController implements Controller<{name: string}> {
  constructor(
    private readonly createProductGroupUseCase: CreateProductGroupUseCase,
  ) {}

  async handle(
    request: HttpRequest<{name: string}>,
  ): Promise<HttpResponse> {
		const { name } = request.body ?? {};
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

		if (!name){
			throw new Error('Campo obrigatório: name');
		}

    const productGroup = await this.createProductGroupUseCase.exec(storeId, name);

    return {
      statusCode: 200,
      body: productGroup,
    };
  }
}
