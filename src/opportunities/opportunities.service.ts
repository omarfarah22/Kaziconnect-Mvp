import { Injectable, NotFoundException, ForbiddenException, } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Opportunity } from './opportunity.schema.js';
import { CreateOpportunityDto } from './dto/create-opportunity.dto.js';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto.js';

@Injectable()
export class OpportunitiesService {
  constructor(
    @InjectModel(Opportunity.name)
    private readonly opportunityModel: Model<Opportunity>,
  ) {}

  async create(data: CreateOpportunityDto, providerId: string) {
  const opportunity = new this.opportunityModel({
    ...data,
    provider: providerId,
  });

  return opportunity.save();
}

  async findAll() {
    return this.opportunityModel.find().exec();
  }

  async findOne(id: string) {
    const opportunity = await this.opportunityModel.findById(id).exec();

    if (!opportunity) {
      throw new NotFoundException('Opportunity not found');
    }

    return opportunity;
  }

  async update(
  id: string,
  data: UpdateOpportunityDto,
  providerId: string,
) {
  const opportunity = await this.opportunityModel
    .findById(id)
    .exec();

  if (!opportunity) {
    throw new NotFoundException('Opportunity not found');
  }

  if (opportunity.provider.toString() !== providerId) {
    throw new ForbiddenException(
      'You can only update your own opportunities',
    );
  }

  Object.assign(opportunity, data);



  return opportunity.save();
}

async delete(id: string, providerId: string) {
  const opportunity = await this.opportunityModel
    .findById(id)
    .exec();

  if (!opportunity) {
    throw new NotFoundException('Opportunity not found');
  }

  if (opportunity.provider.toString() !== providerId) {
    throw new ForbiddenException(
      'You can only delete your own opportunities',
    );
  }

  await opportunity.deleteOne();

  return {
    message: 'Opportunity deleted successfully',
   };
 }
}