import { SignedUploadSignatureDto } from "../../application/dto/SignedUploadSignatureDto";
import { CreateStorePhotoUploadSignatureUseCase } from "../../application/use-case/CreateStorePhotoUploadSignatureUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class CreateStorePhotoUploadSignatureController
  implements Controller<unknown, SignedUploadSignatureDto>
{
  constructor(
    private readonly createStorePhotoUploadSignatureUseCase: CreateStorePhotoUploadSignatureUseCase
  ) {}

  async handle(
    request: HttpRequest
  ): Promise<HttpResponse<SignedUploadSignatureDto>> {
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    const payload = await this.createStorePhotoUploadSignatureUseCase.exec(storeId);

    return {
      statusCode: 200,
      body: payload,
    };
  }
}
