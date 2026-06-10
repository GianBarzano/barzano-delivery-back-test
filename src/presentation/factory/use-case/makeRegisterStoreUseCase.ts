import { RegisterStoreUseCase } from "../../../application/use-case/RegisterStoreUseCase";
import { makePasswordHash } from "../service/makePasswordHash";
import { makeTokenService } from "../service/makeTokenService";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makeUserRepository } from "../repository/makeUserRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeRegisterStoreUseCase() {
  return new RegisterStoreUseCase(
    makeUserRepository(),
    makeStoreRepository(),
    makePasswordHash(),
    makeTokenService(),
    makePublishStorePublicJsonUseCase()
  );
}
