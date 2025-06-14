import { NestFactory } from '@nestjs/core';
import { PostsModule } from './posts.module';
import { RmqService } from '@app/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(PostsModule);
      const config = new DocumentBuilder()
      .setTitle('Posts')
      .setDescription('Docker and RabitMQ')
      .setVersion('1.0')
      .build();
  
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);
  
    app.useGlobalPipes(new ValidationPipe({transform : true}))

  const rmqServices = app.get<RmqService>(RmqService);
  app.connectMicroservice(rmqServices.getOptoins('POSTS'))
  await app.startAllMicroservices();
  await app.listen(process.env.PORT ? process.env.PORT : 3001 )
}
bootstrap();
