"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRebacFilter = exports.getCountryFilter = void 0;
const getCountryFilter = (user) => {
    return { country: user.country };
};
exports.getCountryFilter = getCountryFilter;
const getRebacFilter = (user) => {
    return {
        where: (0, exports.getCountryFilter)(user)
    };
};
exports.getRebacFilter = getRebacFilter;
//# sourceMappingURL=rebac.util.js.map