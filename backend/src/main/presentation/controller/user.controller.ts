import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from '../../application/service/user.service';
import { RegisterDto } from '../dto/register.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.userService.createUser(dto);
  }
}