import { UsersService } from './users.service';
export declare class UsersResolver {
    private readonly usersService;
    constructor(usersService: UsersService);
    me(user: any): Promise<{
        id: string;
        name: string;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    users(admin: any): Promise<{
        id: string;
        name: string;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
}
