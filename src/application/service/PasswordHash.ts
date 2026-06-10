export interface PasswordHash {
	exec(password: string): Promise<string>;
}