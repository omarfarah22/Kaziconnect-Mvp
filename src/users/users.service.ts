import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema.js';
import { ConflictException,UnauthorizedException, } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
  @InjectModel(User.name)
  private readonly userModel: Model<User>,
  private readonly jwtService: JwtService,
) {}

    async register(data: {
    name: string;
    email: string;
    password: string;
    role?: User['role'];
  }) {
    const existingUser = await this.userModel.findOne({
      email: data.email,
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.userModel.create({
      ...data,
      password: hashedPassword,
    });

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    
}
    async login(data: { email: string; password: string }) {
  const user = await this.userModel
    .findOne({ email: data.email })
    .select('+password');

  if (!user) {
    throw new UnauthorizedException('Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(
    data.password,
    user.password,
  );

  if (!passwordMatches) {
    throw new UnauthorizedException('Invalid email or password');
  }

 const payload = {
  sub: user._id.toString(),
  email: user.email,
  role: user.role,
};

return {
  message: 'Login successful',
  access_token: await this.jwtService.signAsync(payload),
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
};
}

  }

