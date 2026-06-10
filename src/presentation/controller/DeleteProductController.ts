import { DeleteProductUseCase } from "../../application/use-case/DeleteProductUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class DeleteProductController implements Controller {
  constructor(
    private readonly deleteProductUseCase: DeleteProductUseCase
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

    const product = await this.deleteProductUseCase.exec(storeId, productId);

    return {
      statusCode: 200,
      body: product,
    };
  }
}
