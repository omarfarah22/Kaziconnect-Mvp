
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { ApplicationsService } from './applications.service.js';
import { Application } from './application.schema.js';

describe('ApplicationsService', () => {
  let service: ApplicationsService;

  const mockApplicationModel = {
    findOne: vi.fn(),
    create: vi.fn(),
    find: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ApplicationsService,
        {
          provide: getModelToken(Application.name),
          useValue: mockApplicationModel,
        },
      ],
    }).compile();

    service = module.get<ApplicationsService>(ApplicationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should submit a new application', async () => {
    mockApplicationModel.findOne.mockResolvedValue(null);

    const savedApplication = {
      applicant: '507f1f77bcf86cd799439011',
      opportunity: '507f1f77bcf86cd799439012',
      coverLetter: 'I am interested in this opportunity.',
    };

    mockApplicationModel.create.mockResolvedValue(savedApplication);

    const result = await service.create(
      '507f1f77bcf86cd799439011',
      '507f1f77bcf86cd799439012',
      'I am interested in this opportunity.',
    );

    expect(mockApplicationModel.create).toHaveBeenCalled();
    expect(result).toEqual(savedApplication);
  });

  it('should prevent duplicate applications', async () => {
    mockApplicationModel.findOne.mockResolvedValue({
      _id: 'application123',
    });

    await expect(
      service.create(
        '507f1f77bcf86cd799439011',
        '507f1f77bcf86cd799439012',
      ),
    ).rejects.toThrow(ConflictException);

    expect(mockApplicationModel.create).not.toHaveBeenCalled();
  });

  it('should retrieve a users applications', async () => {
    const applications = [
      { coverLetter: 'First application' },
      { coverLetter: 'Second application' },
    ];

    const sort = vi.fn().mockResolvedValue(applications);
    const populate = vi.fn().mockReturnValue({ sort });

    mockApplicationModel.find.mockReturnValue({ populate });

    const result = await service.findMyApplications(
      '507f1f77bcf86cd799439011',
    );

    expect(mockApplicationModel.find).toHaveBeenCalled();
    expect(populate).toHaveBeenCalledWith('opportunity');
    expect(result).toEqual(applications);
  });

  it('should reject an invalid applicant ID', async () => {
    await expect(
      service.findMyApplications('invalid-id'),
    ).rejects.toThrow(NotFoundException);
  });

  it('should find an application belonging to the applicant', async () => {
    const application = {
      _id: 'application123',
      applicant: '507f1f77bcf86cd799439011',
    };

    mockApplicationModel.findOne.mockResolvedValue(application);

    const result = await service.findOne(
      'application123',
      '507f1f77bcf86cd799439011',
    );

    expect(result).toEqual(application);
  });

  it('should throw NotFoundException when application does not exist', async () => {
    mockApplicationModel.findOne.mockResolvedValue(null);

    await expect(
      service.findOne(
        'application123',
        '507f1f77bcf86cd799439011',
      ),
    ).rejects.toThrow(NotFoundException);
  });
});
