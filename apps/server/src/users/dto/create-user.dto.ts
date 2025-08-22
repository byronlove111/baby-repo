import {
  IsEmail,
  IsString,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsUrl,
  Length,
  Matches,
  IsIn,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @Length(2, 50)
  firstName: string;

  @IsString()
  @Length(2, 50)
  lastName: string;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @IsOptional()
  @IsString()
  @Matches(/^(\+33|0)[1-9](\d{8})$/, {
    message: 'Le numéro de téléphone doit être au format français valide',
  })
  phone?: string;

  // Adresse
  @IsOptional()
  @IsString()
  @Length(5, 200)
  address?: string;

  @IsOptional()
  @IsString()
  @Length(2, 100)
  city?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{5}$/, {
    message: 'Le code postal doit contenir 5 chiffres',
  })
  postalCode?: string;

  @IsOptional()
  @IsString()
  @Length(2, 100)
  country?: string;

  // Informations professionnelles
  @IsOptional()
  @IsString()
  @Length(2, 100)
  profession?: string;

  @IsOptional()
  @IsString()
  @Length(2, 100)
  company?: string;

  // Informations personnelles
  @IsOptional()
  @IsString()
  @Length(10, 500)
  bio?: string;

  @IsOptional()
  @IsUrl()
  avatar?: string;

  @IsOptional()
  @IsUrl()
  website?: string;

  // Préférences
  @IsOptional()
  @IsIn(['fr', 'en', 'es', 'de', 'it'])
  language?: string;

  @IsOptional()
  @IsString()
  timezone?: string;

  @IsOptional()
  @IsBoolean()
  newsletter?: boolean;
}