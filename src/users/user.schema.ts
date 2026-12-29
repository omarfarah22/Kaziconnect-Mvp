
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export enum UserRole {
  JOB_SEEKER = 'job_seeker',
  OPPORTUNITY_PROVIDER = 'opportunity_provider',
}

@Schema({ timestamps: true })
export class User {
  @Prop({
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50,
  })
  name: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({
    required: true,
    select: false,
  })
  password: string;

  @Prop({
    required: true,
    enum: UserRole,
    default: UserRole.JOB_SEEKER,
  })
  role: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);
