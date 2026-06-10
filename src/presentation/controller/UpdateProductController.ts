import { UpdateProductUseCase } from "../../application/use-case/UpdateProductUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type UpdateProductBody = {
  name?: string;
  price?: number;
  productGroupId?: string;
  photoUrl?: string;
};

export class UpdateProductController implements Controller {
  constructor(
    private readonly updateProductUseCase: UpdateProductUseCase
  ) {}

  async handle(
    request: HttpRequest<UpdateProductBody, unknown, { productId?: string }>
  ): Promise<HttpResponse> {
    const productId = request.query?.productId;
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productId) {
      throw new Error("Campo obrigatório: productId");
    }

    if (
      !request.body?.name &&
      typeof request.body?.price !== "number" &&
      !request.body?.productGroupId &&
      !request.body?.photoUrl
    ) {
      throw new Error("Informe ao menos um campo para atualizar");
    }

    const product = await this.updateProductUseCase.exec(
      storeId,
      productId,
      request.body ?? {}
    );

    return {
      statusCode: 200,
      body: product,
    };
  }
}
