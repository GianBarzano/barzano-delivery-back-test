import { UpdateProductUseCase } from "../../application/use-case/UpdateProductUseCase";
import { ProductOptionGroup } from "../../domain/Product";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type UpdateProductBody = {
  name?: string;
  price?: number;
  productGroupId?: string;
  photoUrl?: string;
  description?: string;
  available?: boolean;
  optionGroups?: ProductOptionGroup[];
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
    const body = request.body ?? {};

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productId) {
      throw new Error("Campo obrigatório: productId");
    }

    if (
      body.name === undefined &&
      typeof body.price !== "number" &&
      body.productGroupId === undefined &&
      body.photoUrl === undefined &&
      body.description === undefined &&
      body.available === undefined &&
      body.optionGroups === undefined
    ) {
      throw new Error("Informe ao menos um campo para atualizar");
    }

    const product = await this.updateProductUseCase.exec(
      storeId,
      productId,
      body
    );

    return {
      statusCode: 200,
      body: product,
    };
  }
}
