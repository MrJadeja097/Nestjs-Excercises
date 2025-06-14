import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RmqContext, RmqOptions, Transport } from '@nestjs/microservices';

@Injectable()
export class RmqService {
  constructor(private readonly configService: ConfigService) {}
  getOptoins(queue: string, noAck = false): RmqOptions {
    return {
      transport: Transport.RMQ,
      options: {
        // urls: [this.configService.get<string>('RABBIT_MQ_URL')],
        urls: [{
          hostname: this.configService.get<string>('RABBIT_HOSTNAME'),
          protocol: this.configService.get<string>('RABBIT_PROTOCOL'),
          port: +this.configService.get<string>('RABBIT_PORT')!,
        }],
        queue: 'POSTS',
        noAck,
        // persistent: true,
      },
    };
  }

  ack(context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();
    channel.ack(originalMessage);
  }
}
