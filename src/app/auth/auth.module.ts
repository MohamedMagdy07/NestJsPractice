import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import {CardsService} from "../cards/cards.service.js";
import {MongooseModule} from "@nestjs/mongoose";
import {User, UserSchema} from "./user.schema.js";

@Module({
  imports:[MongooseModule.forFeature([{name:User.name,schema:UserSchema}])],
  controllers: [AuthController],
  providers: [AuthService,CardsService],// just add cardsService to apply what I've learned
})
export class AuthModule {}
