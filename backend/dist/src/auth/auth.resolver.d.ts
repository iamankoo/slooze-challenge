import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthResolver {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            name: string;
            email: string;
            passwordHash: string;
            role: import(".prisma/client").$Enums.Role;
            country: import(".prisma/client").$Enums.Country;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
}
