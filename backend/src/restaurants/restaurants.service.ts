import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CurrentUserCtx, getRebacFilter } from '../utils/rebac.util';

@Injectable()
export class RestaurantsService {
  constructor(private prisma: PrismaService) {}

  async findAll(user: CurrentUserCtx) {
    return this.prisma.restaurant.findMany({
      ...getRebacFilter(user),
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string, user: CurrentUserCtx) {
    return this.prisma.restaurant.findFirst({
      where: {
        id,
        ...getRebacFilter(user).where,
      },
      include: {
        menuItems: {
          where: { isAvailable: true },
        },
      },
    });
  }
}
