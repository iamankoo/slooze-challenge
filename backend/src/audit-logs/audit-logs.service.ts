import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuditLogsService {
  constructor(private prisma: PrismaService) {}

  async logAction(action: string, metadata?: any, userId?: string) {
    return this.prisma.auditLog.create({
      data: {
        action,
        metadata: metadata ? JSON.parse(JSON.stringify(metadata)) : null,
        userId,
      },
    });
  }

  async getLogs() {
    return this.prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      include: { user: true },
    });
  }
}
