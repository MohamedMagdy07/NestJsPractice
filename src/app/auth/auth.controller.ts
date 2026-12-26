import {Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import {LoginAuthDto} from "./dto/login-auth.dto.js";
import {RegisterAuthDto} from "./dto/register-auth.dto.js";


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() loginAuthDto: LoginAuthDto){
    if(!loginAuthDto.email) throw new HttpException('Email must be registered',HttpStatus.NOT_FOUND)
    return this.authService.login(loginAuthDto)
  }

  @Post('register')
  register(@Body() registerAuthDto: RegisterAuthDto){
    return this.authService.register(registerAuthDto)
  }
}
