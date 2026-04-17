import { Module } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';
import { AuditLogsResolver } from './audit-logs.resolver';
import { PrismaService } from '../prisma.service';

@Module({
  providers: [AuditLogsService, AuditLogsResolver, PrismaService],
  exports: [AuditLogsService],
})
export class AuditLogsModule {}
