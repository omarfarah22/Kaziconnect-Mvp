
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException, ForbiddenException } from '@nestjs/common';
import { OpportunitiesService } from './opportunities.service.js';
import { Opportunity } from './opportunity.schema.js';

describe('OpportunitiesService', () => {
  let service: OpportunitiesService;

  const mockOpportunity = {
    save: vi.fn(),
    deleteOne: vi.fn(),
    provider: {
      toString: () => 'provider123',
    },
  };

  class MockOpportunityModel {
    constructor(public data: any) {}

    save = vi.fn().mockResolvedValue({
      title: 'Biology Internship',
      provider: 'provider123',
    });

    static find = vi.fn();
    static countDocuments = vi.fn();
    static findById = vi.fn();
  }

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OpportunitiesService,
        {
          provide: getModelToken(Opportunity.name),
          useValue: MockOpportunityModel,
        },
      ],
    }).compile();

    service = module.get<OpportunitiesService>(OpportunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an opportunity', async () => {
    const data = {
      title: 'Biology Internship',
    } as any;

    const result = await service.create(data, 'provider123');

    expect(result.title).toBe('Biology Internship');
    expect(result.provider).toBe('provider123');
  });

  it('should find one opportunity', async () => {
    const opportunity = { title: 'Teaching Internship' };

    MockOpportunityModel.findById.mockReturnValue({
      exec: vi.fn().mockResolvedValue(opportunity),
    });

    const result = await service.findOne('opp123');

    expect(result).toEqual(opportunity);
  });

  it('should throw NotFoundException when opportunity is missing', async () => {
    MockOpportunityModel.findById.mockReturnValue({
      exec: vi.fn().mockResolvedValue(null),
    });

    await expect(service.findOne('wrong-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should update an opportunity owned by the provider', async () => {
    const opportunity = {
      provider: { toString: () => 'provider123' },
      save: vi.fn().mockResolvedValue({ title: 'Updated Internship' }),
    };

    MockOpportunityModel.findById.mockReturnValue({
      exec: vi.fn().mockResolvedValue(opportunity),
    });

    const result = await service.update(
      'opp123',
      { title: 'Updated Internship' } as any,
      'provider123',
    );

    expect(result.title).toBe('Updated Internship');
    expect(opportunity.save).toHaveBeenCalled();
  });

  it('should prevent another provider from updating an opportunity', async () => {
    MockOpportunityModel.findById.mockReturnValue({
      exec: vi.fn().mockResolvedValue(mockOpportunity),
    });

    await expect(
      service.update('opp123', { title: 'Changed' } as any, 'provider456'),
    ).rejects.toThrow(ForbiddenException);
  });

  it('should delete an opportunity owned by the provider', async () => {
    const opportunity = {
      provider: { toString: () => 'provider123' },
      deleteOne: vi.fn().mockResolvedValue(undefined),
    };

    MockOpportunityModel.findById.mockReturnValue({
      exec: vi.fn().mockResolvedValue(opportunity),
    });

    const result = await service.delete('opp123', 'provider123');

    expect(opportunity.deleteOne).toHaveBeenCalled();
    expect(result.message).toBe('Opportunity deleted successfully');
  });
});
