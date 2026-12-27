import { Module } from '@nestjs/common';
import { CardsService } from './cards.service.js';
import { CardsController } from './cards.controller.js';
import {MongooseModule} from "@nestjs/mongoose";
import {CardSchema} from "./cards.schema.js";

@Module({
  imports:[MongooseModule.forFeature([{name:'Card',schema:CardSchema}])],
  controllers: [CardsController],
  providers: [CardsService],
})
export class CardsModule {}
