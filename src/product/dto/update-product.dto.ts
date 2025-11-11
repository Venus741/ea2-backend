import { IsOptional, IsString, IsNumber, IsDateString, MinLength, IsPositive } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @Transform(({ value }) => typeof value === 'string' ? parseFloat(value) : value)
  @IsNumber()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsDateString()
  expirationDate?: string;
}
