import { Injectable } from '@nestjs/common';
import { CreateProfileDto, UpdateProfile } from './dto';
import { randomUUID } from 'crypto';
import { ProfileNotFoundException } from './profile-not-found.exception';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Explorer',
      description: 'Profile focused on exploration and discovery.',
    },
    {
      id: randomUUID(),
      name: 'Builder',
      description:
        'Profile specialized in construction and resource management.',
    },
    {
      id: randomUUID(),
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
      throw new ProfileNotFoundException(id);
    }

    return profile;
  }

  create({ name, description }: CreateProfileDto) {
    const profile = { name, description, id: randomUUID() };

    this.profiles.push(profile);

    return profile;
  }

  update(id: string, { name, description }: UpdateProfile) {
    const profileToUpdate = this.profiles.find((profile) => profile.id === id);

    if (!profileToUpdate) {
      throw new ProfileNotFoundException(id);
    }

    profileToUpdate.name = name;
    profileToUpdate.description = description;

    return { id, name, description };
  }

  remove(id: string) {
    const profileId = this.profiles.findIndex((profile) => profile.id === id);

    if (profileId < 0) {
      throw new ProfileNotFoundException(id);
    }

    this.profiles.splice(profileId, 1);
  }
}
