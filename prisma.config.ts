import { defineConfig } from '@prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    url: process.env.DATABASE_URL || "mysql://facturo_user:MotDePasseSuperSecurise@51.178.50.63:3306/facturo",
  },
});
