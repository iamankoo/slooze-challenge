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
exports.MenusService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const rebac_util_1 = require("../utils/rebac.util");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let MenusService = class MenusService {
    prisma;
    auditLogs;
    constructor(prisma, auditLogs) {
        this.prisma = prisma;
        this.auditLogs = auditLogs;
    }
    async createMenuItem(restaurantId, name, description, price, imageUrl, user) {
        const restaurant = await this.prisma.restaurant.findFirst({
            where: {
                id: restaurantId,
                ...(0, rebac_util_1.getCountryFilter)(user),
            },
        });
        if (!restaurant) {
            throw new common_1.NotFoundException('Restaurant not found or unauthorized');
        }
        const item = await this.prisma.menuItem.create({
            data: {
                restaurantId,
                name,
                description,
                price,
                imageUrl,
                isAvailable: true,
            },
        });
        await this.auditLogs.logAction('CREATE_MENU_ITEM', { itemId: item.id }, user.id);
        return item;
    }
};
exports.MenusService = MenusService;
exports.MenusService = MenusService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], MenusService);
//# sourceMappingURL=menus.service.js.map