import { IsString, Length, MaxLength } from 'class-validator';

export class UpdateProfile {
  @IsString()
  @Length(3, 100)
  name: string;

  @IsString()
  @MaxLength(255)
  description: string;
}
