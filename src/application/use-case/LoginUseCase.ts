import { LoginResponseDto } from "../dto/LoginResponseDto";
import { ValidationError } from "../error/ValidationError";
import { UserRepository } from "../repository/UserRepository";
import { StoreRepository } from "../repository/StoreRepository";
import { PasswordHash } from "../service/PasswordHash";
import { TokenService } from "../service/TokenService";

export class LoginUseCase {

	constructor(
    private readonly userRepository: UserRepository,
    private readonly storeRepository: StoreRepository,
		private readonly passwordHash: PasswordHash,
		private readonly tokenService: TokenService
  ) {}

	async exec(username: string, password: string): Promise<LoginResponseDto> {
    const user = await this.userRepository.findByUsername(username);

		if (!user) {
			throw new ValidationError('Usuário e/ou senha inválidos!');
		}

		const passwordHash = await this.passwordHash.exec(user.password);
		if (password !== passwordHash) {
			throw new ValidationError('Usuário e/ou senha inválidos!');
		}

		const token = await this.tokenService.generate(user);
    const store = await this.storeRepository.findById(user.storeId);

		return {
			name: user.name,
			token,
      store: {
        id: store?.id ?? user.storeId,
        slug: store?.slug ?? "",
        name: store?.name ?? user.name,
        photoUrl: store?.photoUrl,
      },
		};
  }
}
