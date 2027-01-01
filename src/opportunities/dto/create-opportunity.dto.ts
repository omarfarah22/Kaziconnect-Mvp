import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsDateString,
  MinLength,
  IsEnum 
} from 'class-validator';
import { OpportunityType } from '../opportunity.schema.js';

export class CreateOpportunityDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsArray()
  @IsString({ each: true })
  requirements: string[];

  @IsDateString()
  deadline: string;

  @IsString()
@IsNotEmpty()
organization: string;

@IsEnum(OpportunityType)
type: OpportunityType;


}