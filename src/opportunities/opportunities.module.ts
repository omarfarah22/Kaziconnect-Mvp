import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { OpportunitiesService } from './opportunities.service.js';
import { OpportunitiesController } from './opportunities.controller.js';
import {
  Opportunity,
  OpportunitySchema,
} from './opportunity.schema.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Opportunity.name,
        schema: OpportunitySchema,
      },
       ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' },
       }),
    
    ],
  controllers: [OpportunitiesController],
  providers: [OpportunitiesService],
  exports: [OpportunitiesService],
})
export class OpportunitiesModule {}
