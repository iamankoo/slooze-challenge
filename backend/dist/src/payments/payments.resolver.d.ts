import { PaymentsService } from './payments.service';
import type { CurrentUserCtx } from '../utils/rebac.util';
export declare class PaymentsResolver {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createPaymentMethod(cardHolderName: string, cardLast4: string, brand: string, expiryMonth: number, expiryYear: number, userId: string, user: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }>;
    updatePaymentMethod(id: string, cardHolderName: string, expiryMonth: number, expiryYear: number, user: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }>;
    deletePaymentMethod(id: string, user: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }>;
    paymentMethods(user: CurrentUserCtx): Promise<{
        id: string;
        userId: string;
        cardHolderName: string;
        cardLast4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    }[]>;
}
