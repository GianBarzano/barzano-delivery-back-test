import { User } from "../../domain/User";
import { TokenUserDto } from "../dto/TokenUserDto";

export interface TokenService {
	generate(user: User): Promise<string>;
	getUser(token: string): Promise<TokenUserDto | undefined>;
}