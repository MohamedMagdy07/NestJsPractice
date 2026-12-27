import {Inject, Module} from '@nestjs/common';
import {AppController} from './app.controller.js';
import {AppService} from './app.service.js';
import {AuthModule} from './app/auth/auth.module.js';
import {DecksModule} from './app/decks/decks.module.js';
import {CardsModule} from './app/cards/cards.module.js';
import {MongooseModule} from "@nestjs/mongoose";
import {ConfigModule, ConfigService} from "@nestjs/config";
import configuration from "./Common/config/configuration.js";

@Module({
    imports: [
        ConfigModule.forRoot({
            load:[configuration],
            isGlobal:true,
        }),
        MongooseModule.forRootAsync({
            //imports: [ConfigModule], // for those who has isGlobal:false
            inject: [ConfigService],
            useFactory:(configService:ConfigService)=>{
                return {
                    uri:configService.get('db').url
                }
            }
        }),
        AuthModule,
        DecksModule,
        CardsModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
