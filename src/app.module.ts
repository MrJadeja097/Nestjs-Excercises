import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CitiesModule } from './cities/cities.module';
import { City } from './cities/entities/city.entity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports : [ConfigModule],
      inject : [ConfigService],
      useFactory : (configService : ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        post: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password : configService.get('DB_PASSWORD'),
        database : configService.get('DB_DATABASE'),
        // entities : [join(process.cwd()), 'dist/**/*.entity.js'], // you can write City insted of the join method here as City is now an Entity
        entities : [City], // you can write City insted of the join method here as City is now an Entity
        synchronize : true
      })
    }),
    CitiesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}