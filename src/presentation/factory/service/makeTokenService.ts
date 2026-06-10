import { TokenService } from "../../../application/service/TokenService";
import { TokenServiceJwt } from "../../../infrastructure/service/TokenServiceJwt";

export function makeTokenService(): TokenService {
  return new TokenServiceJwt();
}
