import { PrismaClient } from '@prisma/client';
export declare class TransactionManager {
    private readonly prisma;
    constructor(prisma: PrismaClient);
    execute<T>(work: (tx: Omit<PrismaClient, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>) => Promise<T>): Promise<T>;
}
