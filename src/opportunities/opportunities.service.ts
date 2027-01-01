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

  
async findAll(
  page = 1,
  limit = 5,
  type?: string,
  location?: string,
  keyword?: string,
) {
  // Ensure page and limit are valid
  page = Math.max(1, Number(page) || 1);
  limit = Math.min(50, Math.max(1, Number(limit) || 5));

  // Build the MongoDB filter
  const filter: Record<string, any> = {};

  if (type) {
    filter.type = type;
  }

  if (location) {
    filter.location = {
      $regex: location,
      $options: 'i',
    };
  }

  if (keyword) {
    filter.$or = [
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
      { organization: { $regex: keyword, $options: 'i' } },
    ];
  }

  // Calculate how many records to skip
  const skip = (page - 1) * limit;

  // Retrieve opportunities and count matching records
  const [data, total] = await Promise.all([
    this.opportunityModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec(),

    this.opportunityModel.countDocuments(filter).exec(),
  ]);

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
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