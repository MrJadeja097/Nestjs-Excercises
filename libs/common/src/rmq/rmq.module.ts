import { DynamicModule, Module } from '@nestjs/common';
import { RmqService } from './rmq.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

interface RmqModuleOptions {
  name: string;
}

@Module({
  providers: [RmqService],
  exports: [RmqService],
})
export class RabbitMQModule {
  static register({ name }: RmqModuleOptions): DynamicModule {
    return {
      module: RabbitMQModule,
      imports: [
        ClientsModule.registerAsync([
          {
            name: name,
            useFactory: (configService: ConfigService) => ({
              transport: Transport.RMQ,
              options: {
                // urls: [configService.get<string>('RABBIT_MQ_URI')!],
                urls: ['amqp://rabbitmq:5672'],
                // queue: configService.get<string>(`RABBIT_MQ_${name}_QUEUE`),
                queue: 'POSTS',
              },
            }),
            inject: [ConfigService],
          },
        ]),
      ],
      exports: [ClientsModule]
    };
  }
}