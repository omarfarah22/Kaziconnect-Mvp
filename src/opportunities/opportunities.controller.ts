import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { OpportunitiesService } from './opportunities.service.js';
import { Opportunity } from './opportunity.schema.js';
import { CreateOpportunityDto } from './dto/create-opportunity.dto.js';

@Controller('opportunities')
export class OpportunitiesController {
  constructor(
    private readonly opportunitiesService: OpportunitiesService,
  ) {}
@Post()
create(@Body() data: CreateOpportunityDto) {
  return this.opportunitiesService.create(data);
}
  

  @Get()
  findAll() {
    return this.opportunitiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.opportunitiesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<Opportunity>,
  ) {
    return this.opportunitiesService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.opportunitiesService.delete(id);
  }
}
