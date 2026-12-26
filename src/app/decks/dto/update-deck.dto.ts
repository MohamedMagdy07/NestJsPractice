import { PartialType } from '@nestjs/mapped-types';
import { CreateDeckDto } from './create-deck.dto.js';

export class UpdateDeckDto extends PartialType(CreateDeckDto) {}
