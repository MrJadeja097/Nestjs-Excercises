import { Module } from '@nestjs/common';
import { RailLinesService } from './rail-lines.service';
import { RailLinesController } from './rail-lines.controller';

@Module({
  controllers: [RailLinesController],
  providers: [RailLinesService],
})
export class RailLinesModule {}
