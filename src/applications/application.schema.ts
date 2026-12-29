import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ApplicationDocument = HydratedDocument<Application>;

export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  SHORTLISTED = 'shortlisted',
  REJECTED = 'rejected',
  ACCEPTED = 'accepted',
}

@Schema({ timestamps: true })
export class Application {
  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
  })
  applicant!: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: 'Opportunity',
    required: true,
  })
  opportunity!: Types.ObjectId;

  @Prop({
    required: true,
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING,
  })
  status!: ApplicationStatus;

  @Prop({
    trim: true,
    maxlength: 1000,
  })
  coverLetter?: string;
}

export const ApplicationSchema =
  SchemaFactory.createForClass(Application);