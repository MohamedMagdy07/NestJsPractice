import { Module } from '@nestjs/common';
import { DecksService } from './decks.service.js';
import { DecksController } from './decks.controller.js';
import {MongooseModule} from "@nestjs/mongoose";
import {DeckSchema} from "./decks.schema.js";

@Module({
  imports:[MongooseModule.forFeature([{name:'Deck',schema:DeckSchema}])],
  controllers: [DecksController],
  providers: [DecksService],
})
export class DecksModule {}
