import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ActiveRoutesService } from './routes.service';
import { CreateRouteDto } from './dto/Routes Request Dtos/create-route.dto';
import { UpdateRouteDto } from './dto/Routes Request Dtos/update-route.dto';

@Controller('routes')
export class ActiveRoutesController {
  constructor(private readonly activeRoutesService: ActiveRoutesService) {}

  @Post()
  create(@Body() createRouteDto: CreateRouteDto) {
    return this.activeRoutesService.create(createRouteDto);
  }

  @Get()
  findAll() {
    return this.activeRoutesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.activeRoutesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRouteDto: UpdateRouteDto) {
    return this.activeRoutesService.update(+id, updateRouteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.activeRoutesService.remove(+id);
  }
}
