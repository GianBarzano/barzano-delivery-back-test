import { FindProductUseCase } from "../../application/use-case/FindProductUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class FindProductController implements Controller {
  constructor(
    private readonly findProductUseCase: FindProductUseCase
  ) {}

  async handle(
    request: HttpRequest<unknown, unknown, { productId?: string }>
  ): Promise<HttpResponse> {
    const productId = request.query?.productId;
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productId) {
      throw new Error("Campo obrigatório: productId");
    }

    const product = await this.findProductUseCase.exec(storeId, productId);

    return {
      statusCode: 200,
      body: product,
    };
  }
}
