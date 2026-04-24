import { PrismaClient } from '@prisma/client';

let client: PrismaClient | null = null;

/**
 * Lazy singleton for the Prisma client. Using Prisma is optional in the kata,
 * so we only instantiate it the first time something asks for it.
 */
export function getPrismaClient(): PrismaClient {
  if (!client) {
    client = new PrismaClient();
  }
  return client;
}
