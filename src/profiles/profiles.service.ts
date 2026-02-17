import { Injectable } from '@nestjs/common';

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
    return this.profiles.find((profile) => profile.id === id);
  }
}
