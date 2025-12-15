import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { NotesController } from './notes.controller';
import { NoteService } from './notes.service';

@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [NotesController],
  providers: [NoteService],
  exports: [NoteService],
})
export class NotesModule {}
