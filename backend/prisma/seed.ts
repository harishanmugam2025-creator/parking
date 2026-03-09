// prisma/seed.ts
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { createClient } from '@libsql/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSql({
  url: 'file:./prisma/dev.db',
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = 'Password123!';
  const hash = await bcrypt.hash(password, 10);

  // Driver
  await prisma.user.upsert({
    where: { email: 'driver@example.com' },
    update: {},
    create: {
      name: 'Demo Driver',
      email: 'driver@example.com',
      phone: '1111111111',
      passwordHash: hash,
      role: 'DRIVER',
      accountStatus: 'ACTIVE',
    },
  });

  // Owner
  await prisma.user.upsert({
    where: { email: 'owner@example.com' },
    update: {},
    create: {
      name: 'Demo Owner',
      email: 'owner@example.com',
      phone: '2222222222',
      passwordHash: hash,
      role: 'OWNER',
      accountStatus: 'ACTIVE',
    },
  });

  // Admin
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Demo Admin',
      email: 'admin@example.com',
      phone: '3333333333',
      passwordHash: hash,
      role: 'ADMIN',
      accountStatus: 'ACTIVE',
    },
  });

  console.log('✅ Seed data created (driver@example.com / owner@example.com / admin@example.com)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
