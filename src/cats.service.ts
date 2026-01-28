import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
  findAll() {
    return 'This action returns all cats';
  }

  create() {
    return `hii`;
  }
  findone(id: string) {
    return `This action returns cat with id ${id}`;
  }
}
