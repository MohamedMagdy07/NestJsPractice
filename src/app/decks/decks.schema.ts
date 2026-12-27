import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import {User} from "../auth/user.schema.js";

export type DeckDocument = HydratedDocument<Deck>;

@Schema({ timestamps: true })
export class Deck {
    @Prop({ required: true, trim: true })
    title: string;

    @Prop({ default: '' })
    description: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true })
    userId: mongoose.Types.ObjectId;
}

export const DeckSchema = SchemaFactory.createForClass(Deck);