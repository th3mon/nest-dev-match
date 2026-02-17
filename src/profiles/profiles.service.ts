import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: '111',
      name: 'Explorer',
      description: 'Profile focused on exploration and discovery.',
    },
    {
      id: '222',
      name: 'Builder',
      description:
        'Profile specialized in construction and resource management.',
    },
    {
      id: '333',
      name: 'Survivor',
      description: 'Profile optimized for harsh environments and survival.',
    },
  ];

  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    const profile = this.profiles.find((profile) => profile.id === id);

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  create({ name, description }: CreateProfileDto) {
    const profile = { name, description, id: randomUUID() };

    this.profiles.push(profile);

    return profile;
  }
}
