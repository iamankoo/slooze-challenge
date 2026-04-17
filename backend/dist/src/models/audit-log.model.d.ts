import { User } from './user.model';
export declare class AuditLog {
    id: string;
    userId?: string;
    action: string;
    metadata?: any;
    createdAt: Date;
    user?: User;
}
