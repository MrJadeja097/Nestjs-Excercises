import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RailLinesService } from './rail-lines.service';
import { CreateRailLineDto } from './dto/Rail-Lines Request Dto/create-rail-line.dto';
import { UpdateRailLineDto } from './dto/Rail-Lines Request Dto/update-rail-line.dto';

@Controller('rail-lines')
export class RailLinesController {
  constructor(private readonly railLinesService: RailLinesService) {}

  @Post()
  create(@Body() createRailLineDto: CreateRailLineDto) {
    return this.railLinesService.create(createRailLineDto);
  }

  @Get()
  findAll() {
    return this.railLinesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.railLinesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRailLineDto: UpdateRailLineDto) {
    return this.railLinesService.update(+id, updateRailLineDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.railLinesService.remove(+id);
  }
}
