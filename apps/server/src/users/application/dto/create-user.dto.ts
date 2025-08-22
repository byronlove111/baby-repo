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
  ValidateIf,
} from "class-validator";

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
  @ValidateIf((o) => o.phone && o.phone.length > 0)
  @IsString()
  @Matches(/^(\+33|0)[1-9](\d{8})$/, {
    message: "Le numéro de téléphone doit être au format français valide",
  })
  phone?: string;

  // Adresse
  @IsOptional()
  @ValidateIf((o) => o.address && o.address.length > 0)
  @IsString()
  @Length(5, 200, {
    message: "L'adresse doit contenir entre 5 et 200 caractères",
  })
  address?: string;

  @IsOptional()
  @ValidateIf((o) => o.city && o.city.length > 0)
  @IsString()
  @Length(2, 100, {
    message: "La ville doit contenir entre 2 et 100 caractères",
  })
  city?: string;

  @IsOptional()
  @ValidateIf((o) => o.postalCode && o.postalCode.length > 0)
  @IsString()
  @Matches(/^\d{5}$/, {
    message: "Le code postal doit contenir 5 chiffres",
  })
  postalCode?: string;

  @IsOptional()
  @ValidateIf((o) => o.country && o.country.length > 0)
  @IsString()
  @Length(2, 100, {
    message: "Le pays doit contenir entre 2 et 100 caractères",
  })
  country?: string;

  // Informations professionnelles
  @IsOptional()
  @ValidateIf((o) => o.profession && o.profession.length > 0)
  @IsString()
  @Length(2, 100, {
    message: "La profession doit contenir entre 2 et 100 caractères",
  })
  profession?: string;

  @IsOptional()
  @ValidateIf((o) => o.company && o.company.length > 0)
  @IsString()
  @Length(2, 100, {
    message: "L'entreprise doit contenir entre 2 et 100 caractères",
  })
  company?: string;

  // Informations personnelles
  @IsOptional()
  @ValidateIf((o) => o.bio && o.bio.length > 0)
  @IsString()
  @Length(10, 500, {
    message: "La biographie doit contenir entre 10 et 500 caractères",
  })
  bio?: string;

  @IsOptional()
  @ValidateIf((o) => o.avatar && o.avatar.length > 0)
  @IsUrl()
  avatar?: string;

  @IsOptional()
  @ValidateIf((o) => o.website && o.website.length > 0)
  @IsUrl()
  website?: string;

  // Préférences
  @IsOptional()
  @IsIn(["fr", "en", "es", "de", "it"])
  language?: string;

  @IsOptional()
  @IsString()
  timezone?: string;

  @IsOptional()
  @IsBoolean()
  newsletter?: boolean;
}

