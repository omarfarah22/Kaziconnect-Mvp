import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  Query,
} from '@nestjs/common';

import { OpportunitiesService } from './opportunities.service.js';
import { Opportunity } from './opportunity.schema.js';
import { CreateOpportunityDto } from './dto/create-opportunity.dto.js';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../users/guards/jwt-auth.guard.js';
import { RolesGuard } from '../users/guards/roles.guard.js';
import { Roles } from '../users/decorators/roles.decorator.js';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto.js';

@Controller('opportunities')
export class OpportunitiesController {
  constructor(
    private readonly opportunitiesService: OpportunitiesService,
  ) {}
@Post()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('opportunity_provider')
create(@Body() data: CreateOpportunityDto, @Req() request: any) {
  return this.opportunitiesService.create(data, request.user.sub);
}
  

  @Get()
findAll(
  @Query('page') page: string,
  @Query('limit') limit: string,
  @Query('type') type?: string,
  @Query('location') location?: string,
  @Query('keyword') keyword?: string,
) {
  return this.opportunitiesService.findAll(
    Number(page) || 1,
    Number(limit) || 5,
    type,
    location,
    keyword,
  );
}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.opportunitiesService.findOne(id);
  }

  @Patch(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('opportunity_provider')
update(
  @Param('id') id: string,
  @Body() data: UpdateOpportunityDto,
  @Req() request: any,
) {
  return this.opportunitiesService.update(
    id,
    data,
    request.user.sub,
  );
}

@Delete(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('opportunity_provider')
delete(
  @Param('id') id: string,
  @Req() request: any,
) {
  return this.opportunitiesService.delete(
    id,
    request.user.sub,
  );
  }

}
