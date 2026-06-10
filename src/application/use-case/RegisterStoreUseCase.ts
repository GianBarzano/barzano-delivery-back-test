import { LoginResponseDto } from "../dto/LoginResponseDto";
import { Store, StorePlan } from "../../domain/Store";
import { User } from "../../domain/User";
import { ValidationError } from "../error/ValidationError";
import { StoreRepository } from "../repository/StoreRepository";
import { UserRepository } from "../repository/UserRepository";
import { PasswordHash } from "../service/PasswordHash";
import { TokenService } from "../service/TokenService";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export type RegisterStoreInput = {
  email: string;
  storeName: string;
  password: string;
  plan: StorePlan;
};

export type RegisterStoreResponse = LoginResponseDto & {
  storeId: string;
  slug: string;
  email: string;
  plan: StorePlan;
};

export class RegisterStoreUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly storeRepository: StoreRepository,
    private readonly passwordHash: PasswordHash,
    private readonly tokenService: TokenService,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(input: RegisterStoreInput): Promise<RegisterStoreResponse> {
    const email = input.email.trim().toLowerCase();
    const storeName = input.storeName.trim();
    const baseSlug = this.createSlug(storeName);
    let slug = baseSlug;
    let suffix = 2;

    while (await this.storeRepository.findBySlug(slug)) {
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    const existingUser = await this.userRepository.findByUsername(email);

    if (existingUser) {
      throw new ValidationError("Usuário já existe");
    }

    const store = new Store();
    store.slug = slug;
    store.name = storeName;
    store.plan = input.plan;

    const createdStore = await this.storeRepository.create(store);
    const hashedPassword = await this.passwordHash.exec(input.password);

    const user = new User();
    user.name = storeName;
    user.username = email;
    user.email = email;
    user.password = hashedPassword;
    user.storeId = createdStore.id;

    const createdUser = await this.userRepository.create(user);
    await this.publishStorePublicJsonUseCase.exec(createdStore.id);
    const token = await this.tokenService.generate(createdUser);

	return {
			name: createdStore.name,
			token,
      storeId: createdStore.id,
      slug: createdStore.slug,
      email,
      plan: createdStore.plan,
      store: {
        id: createdStore.id,
        slug: createdStore.slug,
        name: createdStore.name,
        photoUrl: createdStore.photoUrl,
      },
		};
  }

  private createSlug(value: string): string {
    return value
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .replace(/-{2,}/g, "-");
  }
}
