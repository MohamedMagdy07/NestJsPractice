import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import {Deck} from "../decks/decks.schema.js";

export type CardDocument = HydratedDocument<Card>;

@Schema({ timestamps: true })
export class Card {
    @Prop({ required: true, trim: true })
    front: string;

    @Prop({ required: true, trim: true })
    back: string;

    @Prop({ default: false })
    mastered: boolean;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Deck.name, required: true })
    deckId: mongoose.Types.ObjectId;
}

export const CardSchema = SchemaFactory.createForClass(Card);