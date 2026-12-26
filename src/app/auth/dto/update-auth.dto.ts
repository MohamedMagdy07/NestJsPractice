import { PartialType } from '@nestjs/mapped-types';
import { LoginAuthDto } from './login-auth.dto.js';

export class UpdateAuthDto extends PartialType(LoginAuthDto) {}
