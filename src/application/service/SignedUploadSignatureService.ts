import { SignedUploadSignatureDto } from "../dto/SignedUploadSignatureDto";

export type CreateUploadSignatureInput = {
  publicId: string;
  assetFolder: string;
};

export interface SignedUploadSignatureService {
  createUploadSignature(
    input: CreateUploadSignatureInput
  ): SignedUploadSignatureDto;
}
