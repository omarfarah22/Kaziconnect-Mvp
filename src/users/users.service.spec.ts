
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './users.service.js';
import { User } from './user.schema.js';
import * as bcrypt from 'bcrypt';

describe('UsersService', () => {
  let service: UsersService;

  const mockUserModel = {
    findOne: vi.fn(),
    create: vi.fn(),
  };

  const mockJwtService = {
    signAsync: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getModelToken(User.name),
          useValue: mockUserModel,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should register a new user with a hashed password', async () => {
    mockUserModel.findOne.mockResolvedValue(null);

    mockUserModel.create.mockImplementation(async (data) => ({
      _id: 'user123',
      name: data.name,
      email: data.email,
      role: data.role,
    }));

    const result = await service.register({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'job_seeker',
    });

    expect(mockUserModel.create).toHaveBeenCalled();

    const savedData = mockUserModel.create.mock.calls[0][0];

    expect(savedData.password).not.toBe('password123');
    expect(await bcrypt.compare('password123', savedData.password)).toBe(true);

    expect(result.email).toBe('john@example.com');
  });

  it('should prevent registration with an existing email', async () => {
    mockUserModel.findOne.mockResolvedValue({
      email: 'john@example.com',
    });

    await expect(
      service.register({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      }),
    ).rejects.toThrow(ConflictException);

    expect(mockUserModel.create).not.toHaveBeenCalled();
  });

  it('should login successfully with correct credentials', async () => {
    const hashedPassword = await bcrypt.hash('password123', 10);

    const user = {
      _id: { toString: () => 'user123' },
      name: 'John Doe',
      email: 'john@example.com',
      password: hashedPassword,
      role: 'job_seeker',
    };

    mockUserModel.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue(user),
    });

    mockJwtService.signAsync.mockResolvedValue('fake-jwt-token');

    const result = await service.login({
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.access_token).toBe('fake-jwt-token');
    expect(result.user.email).toBe('john@example.com');
    expect(mockJwtService.signAsync).toHaveBeenCalled();
  });

  it('should reject login when the email does not exist', async () => {
    mockUserModel.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue(null),
    });

    await expect(
      service.login({
        email: 'unknown@example.com',
        password: 'password123',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should reject login with an incorrect password', async () => {
    const hashedPassword = await bcrypt.hash('correct-password', 10);

    const user = {
      _id: { toString: () => 'user123' },
      name: 'John Doe',
      email: 'john@example.com',
      password: hashedPassword,
      role: 'job_seeker',
    };

    mockUserModel.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue(user),
    });

    await expect(
      service.login({
        email: 'john@example.com',
        password: 'wrong-password',
      }),
    ).rejects.toThrow(UnauthorizedException);

    expect(mockJwtService.signAsync).not.toHaveBeenCalled();
  });
});
