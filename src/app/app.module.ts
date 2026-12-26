import {Module} from '@nestjs/common';
import {AppController} from './app.controller.js';
import {AppService} from './app.service.js';
import {AuthModule} from './auth/auth.module.js';
import {DecksModule} from './decks/decks.module.js';
import {CardsModule} from './cards/cards.module.js';
import {MongooseModule} from "@nestjs/mongoose";

@Module({
    imports: [
        MongooseModule.forRoot('mongodb://127.0.0.1:27017/flashcard-db'),
        AuthModule,
        DecksModule,
        CardsModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
