import { Role, Country } from '@prisma/client';
export declare class User {
    id: string;
    name: string;
    email: string;
    role: Role;
    country: Country;
    createdAt: Date;
    updatedAt: Date;
}
export declare class AuthResponse {
    accessToken: string;
    user: User;
}
