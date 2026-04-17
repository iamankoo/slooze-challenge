import { PrismaService } from '../prisma.service';
export declare class AuditLogsService {
    private prisma;
    constructor(prisma: PrismaService);
    logAction(action: string, metadata?: any, userId?: string): Promise<{
        id: string;
        createdAt: Date;
        action: string;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        userId: string | null;
    }>;
    getLogs(): Promise<({
        user: {
            id: string;
            name: string;
            email: string;
            passwordHash: string;
            role: import(".prisma/client").$Enums.Role;
            country: import(".prisma/client").$Enums.Country;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        action: string;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        userId: string | null;
    })[]>;
}
