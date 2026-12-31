import { Controller, Post, Body, Get, UseGuards, Req, } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  register(@Body() data: RegisterDto) {
    return this.usersService.register(data);
    
  }

  @Post('login')
  login(@Body() data: LoginDto) {
    return this.usersService.login(data);
  }
  @Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(@Req() request: any) {
  return {
    message: 'You are authenticated',
    user: request.user,
  };
}

}
