import { User } from "../../domain/User";

export type TokenUserDto = Pick<User, 'id' | 'storeId'>;