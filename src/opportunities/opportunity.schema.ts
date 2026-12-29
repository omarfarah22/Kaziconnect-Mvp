import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OpportunityDocument = HydratedDocument<Opportunity>;

export enum OpportunityType {
  JOB = 'job',
  INTERNSHIP = 'internship',
  ATTACHMENT = 'attachment',
}

@Schema({ timestamps: true })
export class Opportunity {
  @Prop({
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 100,
  })
  title!: string;

  @Prop({
    required: true,
    trim: true,
    minlength: 20,
  })
  description!: string;

  @Prop({
    required: true,
    trim: true,
  })
  organization!: string;

  @Prop({
    required: true,
    trim: true,
  })
  location!: string;

  @Prop({
    required: true,
    enum: OpportunityType,
  })
  type!: OpportunityType;

  @Prop({
    type: [String],
    default: [],
  })
  requirements!: string[];

  @Prop({
    required: true,
  })
  deadline!: Date;

  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
  })
  provider!: Types.ObjectId;
}

export const OpportunitySchema =
  SchemaFactory.createForClass(Opportunity);