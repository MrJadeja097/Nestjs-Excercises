import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { join, resolve } from 'path';
dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? +process.env.DB_PORT : 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  //   entities: [User],
//   entities: [join(process.cwd()), 'dist/**/*.entity.js'],
//   migrations: [join(process.cwd()), 'dist/migrations/*.js'],
  // migrations: ['src/migrations/*.ts'],
  //   migrations: ['src/migrations/*.ts'],
  entities: [join(process.cwd()),'dist/**/*.entity.js'],
  migrations: [join(process.cwd()),`dist/migrations/*{.ts,.js}`],
  synchronize: false,
  migrationsRun: false,
  logging: true,
});
