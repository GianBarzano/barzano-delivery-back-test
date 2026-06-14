import { TokenUserDto } from "../../application/dto/TokenUserDto";
import { TokenService } from "../../application/service/TokenService";
import { User } from "../../domain/User";

export class TokenServiceJwt implements TokenService {
  async generate(user: User): Promise<string> {
    return `jwt:${user.id}:${user.storeId}`;
  }
  async getUser(
    token: string
  ): Promise<TokenUserDto | undefined> {
		const [type, tokenValue] = token.trim().split(" ");

		if (type !== "Bearer") {
      return;
    }

		if (!tokenValue) {
      return;
    }

    const [key, userId, storeId] = tokenValue.split(":");

    if (key !== "jwt") {
      return;
    }

		if ((userId?.trim() ?? '') === ''){
			return;
		}

		if ((storeId?.trim() ?? '') === ''){
			return;
		}

    return { id: userId, storeId };
  }
}
