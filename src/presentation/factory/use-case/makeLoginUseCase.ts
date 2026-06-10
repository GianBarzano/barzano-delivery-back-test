import { LoginUseCase } from "../../../application/use-case/LoginUseCase";
import { makeUserRepository } from "../repository/makeUserRepository";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makePasswordHash } from "../service/makePasswordHash";
import { makeTokenService } from "../service/makeTokenService";

export function makeLoginUseCase() {
  return new LoginUseCase(
    makeUserRepository(),
    makeStoreRepository(),
    makePasswordHash(),
    makeTokenService()
  );
}
