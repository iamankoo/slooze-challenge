"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const audit_logs_service_1 = require("./audit-logs.service");
const audit_log_model_1 = require("../models/audit-log.model");
const client_1 = require("@prisma/client");
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_guard_1 = require("../auth/roles.guard");
const roles_decorator_1 = require("../auth/roles.decorator");
let AuditLogsResolver = class AuditLogsResolver {
    auditLogsService;
    constructor(auditLogsService) {
        this.auditLogsService = auditLogsService;
    }
    async auditLogs() {
        return this.auditLogsService.getLogs();
    }
};
exports.AuditLogsResolver = AuditLogsResolver;
__decorate([
    (0, graphql_1.Query)(() => [audit_log_model_1.AuditLog]),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuditLogsResolver.prototype, "auditLogs", null);
exports.AuditLogsResolver = AuditLogsResolver = __decorate([
    (0, graphql_1.Resolver)(() => audit_log_model_1.AuditLog),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [audit_logs_service_1.AuditLogsService])
], AuditLogsResolver);
//# sourceMappingURL=audit-logs.resolver.js.map