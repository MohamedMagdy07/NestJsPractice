import { Injectable } from '@nestjs/common';
import { LoginAuthDto} from './dto/login-auth.dto.js';
import { UpdateAuthDto } from './dto/update-auth.dto.js';
import {RegisterAuthDto} from "./dto/register-auth.dto.js";
import {CardsService} from "../cards/cards.service.js";

@Injectable()
export class AuthService {

  constructor(  private readonly cardsService:CardsService,  // just add cardsService to apply what I've learned
  ) {
  }

  login(loginAuthDto: LoginAuthDto) {
    // const user = await this.authRepository.(loginAuthDto);
    return{
      message:"User logged successfully",
      success:true,
      data:["User"]
    }
  }

  register(registerAuthDto: RegisterAuthDto) {
    // const user = await this.authRepository.(RegisterAuthDto);
    return{
      message:"User registered successfully",
      success:true,
      data:["User"]
    }
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
