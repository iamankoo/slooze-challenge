"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenusModule = void 0;
const common_1 = require("@nestjs/common");
const menus_service_1 = require("./menus.service");
const menus_resolver_1 = require("./menus.resolver");
const prisma_service_1 = require("../prisma.service");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
let MenusModule = class MenusModule {
};
exports.MenusModule = MenusModule;
exports.MenusModule = MenusModule = __decorate([
    (0, common_1.Module)({
        imports: [audit_logs_module_1.AuditLogsModule],
        providers: [menus_service_1.MenusService, menus_resolver_1.MenusResolver, prisma_service_1.PrismaService],
        exports: [menus_service_1.MenusService],
    })
], MenusModule);
//# sourceMappingURL=menus.module.js.map