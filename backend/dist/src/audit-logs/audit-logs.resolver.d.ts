import { AuditLogsService } from './audit-logs.service';
export declare class AuditLogsResolver {
    private readonly auditLogsService;
    constructor(auditLogsService: AuditLogsService);
    auditLogs(): Promise<({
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
