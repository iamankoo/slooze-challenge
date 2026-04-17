import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from './roles.decorator';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }
    const ctx = GqlExecutionContext.create(context);
    const user = ctx.getContext().req.user;
    
    if (!user) {
        throw new ForbiddenException('You must be logged in');
    }

    // Admin has full access
    if (user.role === Role.ADMIN) return true;

    const hasRole = requiredRoles.includes(user.role);
    if (!hasRole) {
        throw new ForbiddenException('You do not have the required role to access this resource');
    }
    
    return true;
  }
}
