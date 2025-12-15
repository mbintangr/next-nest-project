/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/require-await */
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NoteService {
  constructor(private prisma: PrismaService) {}

  async create(createNoteDto: CreateNoteDto, userId: number) {
    return this.prisma.client.note.create({
      data: {
        ...createNoteDto,
        userId,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.client.note.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number, userId: number) {
    const note = await this.prisma.client.note.findUnique({
      where: {
        id,
      },
    });

    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }

    if (note.userId !== userId) {
      throw new ForbiddenException(
        'You do not have permission to access this note',
      );
    }

    return note;
  }

  async update(id: number, updateNoteDto: UpdateNoteDto, userId: number) {
    await this.findOne(id, userId); // Check ownership and existence

    return this.prisma.client.note.update({
      where: {
        id,
      },
      data: updateNoteDto,
    });
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId); // Check ownership and existence

    return this.prisma.client.note.delete({
      where: {
        id,
      },
    });
  }
}
