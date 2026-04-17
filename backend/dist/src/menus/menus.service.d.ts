import { PrismaService } from '../prisma.service';
import { CurrentUserCtx } from '../utils/rebac.util';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class MenusService {
    private prisma;
    private auditLogs;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService);
    createMenuItem(restaurantId: string, name: string, description: string, price: number, imageUrl: string, user: CurrentUserCtx): Promise<{
        id: string;
        name: string;
        description: string;
        imageUrl: string;
        price: number;
        isAvailable: boolean;
        restaurantId: string;
    }>;
}
