import { User } from "../../domain/User";

export interface UserRepository {
	findByUsername(username: string): Promise<User | undefined>;
	create(user: User): Promise<User>;
}
