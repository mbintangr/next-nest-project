/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateNoteDto {
  @ApiProperty({ example: 'Note Title' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: 'Note Content' })
  @IsString()
  @IsOptional()
  content?: string;
}
