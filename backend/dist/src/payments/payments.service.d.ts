import { PrismaService } from '../prisma.service';
import { CurrentUserCtx } from '../utils/rebac.util';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class PaymentsService {
    private prisma;
    private auditLogs;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService);
    createPaymentMethod(cardHolderName: string, cardLast4: string, brand: string, expiryMonth: number, expiryYear: number, userId: string, userCtx: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }>;
    findAll(user: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }[]>;
    updatePaymentMethod(id: string, cardHolderName: string | null, expiryMonth: number | null, expiryYear: number | null, userCtx: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }>;
    deletePaymentMethod(id: string, userCtx: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }>;
}
