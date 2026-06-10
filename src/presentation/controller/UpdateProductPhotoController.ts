import { UpdateProductPhotoUseCase } from "../../application/use-case/UpdateProductPhotoUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type UpdateProductPhotoBody = {
  photoUrl: string;
};

export class UpdateProductPhotoController
  implements Controller<UpdateProductPhotoBody>
{
  constructor(
    private readonly updateProductPhotoUseCase: UpdateProductPhotoUseCase
  ) {}

  async handle(
    request: HttpRequest<UpdateProductPhotoBody, unknown, { productId?: string }>
  ): Promise<HttpResponse> {
    const storeId = request.user?.storeId;
    const productId = request.query?.productId;
    const photoUrl = request.body?.photoUrl;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productId) {
      throw new Error("Campo obrigatório: productId");
    }

    if (!photoUrl) {
      throw new Error("Campo obrigatório: photoUrl");
    }

    const product = await this.updateProductPhotoUseCase.exec(
      storeId,
      productId,
      photoUrl
    );

    return {
      statusCode: 200,
      body: product,
    };
  }
}
