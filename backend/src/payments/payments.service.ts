import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CurrentUserCtx, getCountryFilter } from '../utils/rebac.util';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { Country } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(
    private prisma: PrismaService,
    private auditLogs: AuditLogsService
  ) {}

  async createPaymentMethod(
    cardHolderName: string,
    cardLast4: string,
    brand: string,
    expiryMonth: number,
    expiryYear: number,
    userId: string,
    userCtx: CurrentUserCtx
  ) {
    const payment = await this.prisma.paymentMethod.create({
      data: {
        userId,
        cardHolderName,
        cardLast4,
        brand,
        expiryMonth,
        expiryYear,
      },
    });

    await this.auditLogs.logAction('CREATE_PAYMENT_METHOD', { paymentId: payment.id }, userCtx.id);
    return payment;
  }

  async findAll(user: CurrentUserCtx) {
    // Admin only ReBAC (implied by RolesGuard above)
    return this.prisma.paymentMethod.findMany({
      where: {
        user: getCountryFilter(user)
      }
    });
  }

  async updatePaymentMethod(
    id: string,
    cardHolderName: string | null,
    expiryMonth: number | null,
    expiryYear: number | null,
    userCtx: CurrentUserCtx
  ) {
    const existing = await this.prisma.paymentMethod.findFirst({
        where: { id, user: getCountryFilter(userCtx) }
    });

    if (!existing) {
        throw new NotFoundException('Payment method not found or unauthorized');
    }

    const updated = await this.prisma.paymentMethod.update({
        where: { id },
        data: {
          ...(cardHolderName && { cardHolderName }),
          ...(expiryMonth && { expiryMonth }),
          ...(expiryYear && { expiryYear }),
        }
    });

    await this.auditLogs.logAction('UPDATE_PAYMENT_METHOD', { paymentId: id }, userCtx.id);
    return updated;
  }

  async deletePaymentMethod(id: string, userCtx: CurrentUserCtx) {
    const existing = await this.prisma.paymentMethod.findFirst({
        where: { 
          id, 
          user: getCountryFilter(userCtx) 
        }
    });

    if (!existing) {
        throw new NotFoundException('Payment method not found or unauthorized');
    }

    const removed = await this.prisma.paymentMethod.delete({
        where: { id },
    });

    await this.auditLogs.logAction('DELETE_PAYMENT_METHOD', { paymentId: id }, userCtx.id);
    return removed;
  }
}
