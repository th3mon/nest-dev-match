import { NotFoundException } from '@nestjs/common';

export class ProfileNotFoundException extends NotFoundException {
  constructor(id: string) {
    super(`Profile with ID ${id} not found`);
  }
}
