import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Opportunity } from './opportunity.schema.js';
import { CreateOpportunityDto } from './dto/create-opportunity.dto.js';

@Injectable()
export class OpportunitiesService {
  constructor(
    @InjectModel(Opportunity.name)
    private readonly opportunityModel: Model<Opportunity>,
  ) {}

  async create(data: CreateOpportunityDto) {
    const opportunity = new this.opportunityModel(data);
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

  async update(id: string, data: Partial<Opportunity>) {
    const opportunity = await this.opportunityModel
      .findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!opportunity) {
      throw new NotFoundException('Opportunity not found');
    }

    return opportunity;
  }

  async delete(id: string) {
    const opportunity = await this.opportunityModel
      .findByIdAndDelete(id)
      .exec();

    if (!opportunity) {
      throw new NotFoundException('Opportunity not found');
    }

    return {
      message: 'Opportunity deleted successfully',
    };
  }
}