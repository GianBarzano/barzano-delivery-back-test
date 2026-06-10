import { PasswordHash } from "../../application/service/PasswordHash";

export class PasswordHashService implements PasswordHash {
	async exec(password: string): Promise<string> {
		return password.split('').reverse().join('');
	}
}