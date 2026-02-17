import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';

@Controller('profiles')
export class ProfilesController {
  // GET /profiles
  @Get()
  findAll(@Query('location') location: string) {
    return [
      {
        location,
      },
    ];
  }

  // GET /profiles/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return {
      id,
    };
  }

  // POST /profiles
  @Post()
  create(@Body() { name, description }: CreateProfileDto) {
    return {
      name,
      description,
    };
  }

  // PUT /profiles/:id
  // DELETE /profiles/:id
}
