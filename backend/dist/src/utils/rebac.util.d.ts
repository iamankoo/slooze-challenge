import { Role, Country } from '@prisma/client';
export interface CurrentUserCtx {
    id: string;
    email: string;
    role: Role;
    country: Country;
}
export declare const getCountryFilter: (user: CurrentUserCtx) => {
    country: import(".prisma/client").$Enums.Country;
};
export declare const getRebacFilter: (user: CurrentUserCtx) => {
    where: {
        country: import(".prisma/client").$Enums.Country;
    };
};
