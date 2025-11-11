import { IsString, IsNumber, IsDateString, MinLength, IsPositive } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateProductDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsString()
  description: string;

  @Transform(({ value }) => typeof value === 'string' ? parseFloat(value) : value)
  @IsNumber()
  @IsPositive()
  price: number;

  @IsDateString()
  expirationDate: string;
}
