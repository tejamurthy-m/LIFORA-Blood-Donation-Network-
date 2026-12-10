import { PrismaClient } from '@prisma/client';
import { logger } from './logger.js';
import { config } from './environment.js';

const prismaClientSingleton = () => {
  return new PrismaClient({
    datasourceUrl: process.env.DATABASE_URL || process.env.DIRECT_URL,
    log: config.env === 'development' ? ['error', 'warn'] : ['error'],
  });
};

const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

// Reuse the Prisma connection pool across warm serverless invocations in all environments
globalForPrisma.prisma = prisma;

export const connectDatabase = async () => {
  try {
    await prisma.$connect();
    logger.info('Connected successfully to Supabase PostgreSQL database via Prisma.');
  } catch (error) {
    logger.error(`Database connection failed: ${error.message}`);
    throw error;
  }
};
