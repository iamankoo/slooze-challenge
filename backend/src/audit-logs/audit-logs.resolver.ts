import { Resolver, Query } from '@nestjs/graphql';
import { AuditLogsService } from './audit-logs.service';
import { AuditLog } from '../models/audit-log.model';
import { Role } from '@prisma/client';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Resolver(() => AuditLog)
@UseGuards(JwtAuthGuard, RolesGuard)
export class AuditLogsResolver {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Query(() => [AuditLog])
  @Roles(Role.ADMIN)
  async auditLogs() {
    return this.auditLogsService.getLogs();
  }
}
