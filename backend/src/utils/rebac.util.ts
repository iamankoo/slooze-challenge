import { Role, Country } from '@prisma/client';

export interface CurrentUserCtx {
  id: string;
  email: string;
  role: Role;
  country: Country;
}

export const getCountryFilter = (user: CurrentUserCtx) => {
  // If we only want admins to bypass country filters, uncomment next line:
  // if (user.role === Role.ADMIN) return {}; 
  // But requirements say "USA admin cannot manage India payment methods", 
  // so ReBAC must apply even to Admin.
  return { country: user.country };
};

export const getRebacFilter = (user: CurrentUserCtx) => {
  return {
    where: getCountryFilter(user)
  };
}
