"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Seeding database...');
    await prisma.auditLog.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.paymentMethod.deleteMany();
    await prisma.menuItem.deleteMany();
    await prisma.restaurant.deleteMany();
    await prisma.user.deleteMany();
    const salt = await bcrypt.genSalt();
    const usersData = [
        { email: 'admin.india@slooze.com', password: 'Admin@123', role: client_1.Role.ADMIN, country: client_1.Country.INDIA, name: 'Admin India' },
        { email: 'admin.usa@slooze.com', password: 'Admin@123', role: client_1.Role.ADMIN, country: client_1.Country.USA, name: 'Admin USA' },
        { email: 'manager.india@slooze.com', password: 'Manager@123', role: client_1.Role.MANAGER, country: client_1.Country.INDIA, name: 'Manager India' },
        { email: 'manager.usa@slooze.com', password: 'Manager@123', role: client_1.Role.MANAGER, country: client_1.Country.USA, name: 'Manager USA' },
        { email: 'member.india@slooze.com', password: 'Member@123', role: client_1.Role.MEMBER, country: client_1.Country.INDIA, name: 'Member India' },
        { email: 'member.usa@slooze.com', password: 'Member@123', role: client_1.Role.MEMBER, country: client_1.Country.USA, name: 'Member USA' },
    ];
    for (const u of usersData) {
        const passwordHash = await bcrypt.hash(u.password, salt);
        await prisma.user.create({
            data: {
                email: u.email,
                name: u.name,
                role: u.role,
                country: u.country,
                passwordHash,
            },
        });
    }
    const restaurantsData = [
        { name: 'Delhi Dharbar', description: 'Authentic Indian Curry', imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe', country: client_1.Country.INDIA },
        { name: 'Mumbai Express', description: 'Street food delicacies', imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d', country: client_1.Country.INDIA },
        { name: 'Bangalore Bites', description: 'South Indian Specials', imageUrl: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4', country: client_1.Country.INDIA },
        { name: 'Punjab Grill', description: 'Tandoori excellence', imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641', country: client_1.Country.INDIA },
        { name: 'New York Slice', description: 'Best pizza in NY', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591', country: client_1.Country.USA },
        { name: 'Texas BBQ', description: 'Smoked briskets and ribs', imageUrl: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd', country: client_1.Country.USA },
        { name: 'LA Vegan', description: 'Healthy and organic', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd', country: client_1.Country.USA },
        { name: 'Chicago Dish', description: 'Deep dish pizza', imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3', country: client_1.Country.USA },
    ];
    for (const r of restaurantsData) {
        const restaurant = await prisma.restaurant.create({
            data: r
        });
        const isIndia = r.country === client_1.Country.INDIA;
        const currencyFactor = isIndia ? 80 : 1;
        for (let i = 1; i <= 5; i++) {
            await prisma.menuItem.create({
                data: {
                    restaurantId: restaurant.id,
                    name: `Item ${i} (${r.name})`,
                    description: `Delicious ${isIndia ? 'Indian' : 'American'} dish ${i}`,
                    imageUrl: `https://images.unsplash.com/photo-${1500000000000 + (i * 100000)}`,
                    price: parseFloat((Math.random() * 20 * currencyFactor + 5 * currencyFactor).toFixed(2)),
                    isAvailable: true,
                }
            });
        }
    }
    console.log('Seeding complete.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map