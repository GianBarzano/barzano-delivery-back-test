import { PasswordHash } from "../../../application/service/PasswordHash";
import { PasswordHashService } from "../../../infrastructure/service/PasswordHashService";

export function makePasswordHash(): PasswordHash {
  return new PasswordHashService();
}
