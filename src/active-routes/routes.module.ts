import { Module } from '@nestjs/common';
import { ActiveRoutesService } from './routes.service';
import { ActiveRoutesController } from './routes.controller';

@Module({
  controllers: [ActiveRoutesController],
  providers: [ActiveRoutesService],
})
export class ActiveRoutesModule {}
