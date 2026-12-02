import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule, createApplication } from './app.module';
import { applyMigrations, createPersonalTimePool, migrationsDirectory } from './db/connection';
import { unavailableMail } from './mail/unavailable';

async function bootstrap(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl === undefined || databaseUrl === '') {
    const app = await NestFactory.create(AppModule);
    app.enableShutdownHooks();
    const port = Number(process.env.PORT ?? 4000);
    await app.listen(port);
    return;
  }

  const pool = createPersonalTimePool(databaseUrl);
  const client = await pool.connect();
  try {
    await applyMigrations(client, migrationsDirectory());
  } finally {
    client.release();
  }

  const app = await NestFactory.create(
    createApplication({
      pool,
      mail: unavailableMail,
      secureCookie: process.env.SESSION_COOKIE_SECURE === 'true',
    }),
  );
  app.enableShutdownHooks();
  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
}

void bootstrap();
