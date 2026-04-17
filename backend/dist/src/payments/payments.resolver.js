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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const payments_service_1 = require("./payments.service");
const payment_method_model_1 = require("../models/payment-method.model");
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_guard_1 = require("../auth/roles.guard");
const roles_decorator_1 = require("../auth/roles.decorator");
const client_1 = require("@prisma/client");
const current_user_decorator_1 = require("../auth/current-user.decorator");
let PaymentsResolver = class PaymentsResolver {
    paymentsService;
    constructor(paymentsService) {
        this.paymentsService = paymentsService;
    }
    async createPaymentMethod(cardHolderName, cardLast4, brand, expiryMonth, expiryYear, userId, user) {
        return this.paymentsService.createPaymentMethod(cardHolderName, cardLast4, brand, expiryMonth, expiryYear, userId, user);
    }
    async updatePaymentMethod(id, cardHolderName, expiryMonth, expiryYear, user) {
        return this.paymentsService.updatePaymentMethod(id, cardHolderName, expiryMonth, expiryYear, user);
    }
    async deletePaymentMethod(id, user) {
        return this.paymentsService.deletePaymentMethod(id, user);
    }
    async paymentMethods(user) {
        return this.paymentsService.findAll(user);
    }
};
exports.PaymentsResolver = PaymentsResolver;
__decorate([
    (0, graphql_1.Mutation)(() => payment_method_model_1.PaymentMethod),
    __param(0, (0, graphql_1.Args)('cardHolderName')),
    __param(1, (0, graphql_1.Args)('cardLast4')),
    __param(2, (0, graphql_1.Args)('brand')),
    __param(3, (0, graphql_1.Args)('expiryMonth', { type: () => graphql_1.Int })),
    __param(4, (0, graphql_1.Args)('expiryYear', { type: () => graphql_1.Int })),
    __param(5, (0, graphql_1.Args)('userId')),
    __param(6, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Number, Number, String, Object]),
    __metadata("design:returntype", Promise)
], PaymentsResolver.prototype, "createPaymentMethod", null);
__decorate([
    (0, graphql_1.Mutation)(() => payment_method_model_1.PaymentMethod),
    __param(0, (0, graphql_1.Args)('id')),
    __param(1, (0, graphql_1.Args)('cardHolderName', { nullable: true })),
    __param(2, (0, graphql_1.Args)('expiryMonth', { type: () => graphql_1.Int, nullable: true })),
    __param(3, (0, graphql_1.Args)('expiryYear', { type: () => graphql_1.Int, nullable: true })),
    __param(4, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, Number, Object]),
    __metadata("design:returntype", Promise)
], PaymentsResolver.prototype, "updatePaymentMethod", null);
__decorate([
    (0, graphql_1.Mutation)(() => payment_method_model_1.PaymentMethod),
    __param(0, (0, graphql_1.Args)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PaymentsResolver.prototype, "deletePaymentMethod", null);
__decorate([
    (0, graphql_1.Query)(() => [payment_method_model_1.PaymentMethod]),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentsResolver.prototype, "paymentMethods", null);
exports.PaymentsResolver = PaymentsResolver = __decorate([
    (0, graphql_1.Resolver)(() => payment_method_model_1.PaymentMethod),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __metadata("design:paramtypes", [payments_service_1.PaymentsService])
], PaymentsResolver);
//# sourceMappingURL=payments.resolver.js.map