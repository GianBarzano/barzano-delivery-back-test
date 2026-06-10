export type SignedUploadSignatureDto = {
  apiKey: string;
  uploadUrl: string;
  timestamp: string;
  signature: string;
  publicId: string;
  assetFolder: string;
  resourceType: "image";
  overwrite: "true";
};
