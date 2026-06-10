import { SignedUploadSignatureDto } from "../../application/dto/SignedUploadSignatureDto";
import { CreateProductPhotoUploadSignatureUseCase } from "../../application/use-case/CreateProductPhotoUploadSignatureUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type CreateProductPhotoUploadSignatureQuery = {
  productId?: string;
};

export class CreateProductPhotoUploadSignatureController
  implements Controller<unknown, SignedUploadSignatureDto>
{
  constructor(
    private readonly createProductPhotoUploadSignatureUseCase: CreateProductPhotoUploadSignatureUseCase
  ) {}

  async handle(
    request: HttpRequest<unknown, unknown, CreateProductPhotoUploadSignatureQuery>
  ): Promise<HttpResponse<SignedUploadSignatureDto>> {
    const storeId = request.user?.storeId;
    const productId = request.query?.productId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productId) {
      throw new Error("Campo obrigatório: productId");
    }

    const payload = await this.createProductPhotoUploadSignatureUseCase.exec(
      storeId,
      productId
    );

    return {
      statusCode: 200,
      body: payload,
    };
  }
}
