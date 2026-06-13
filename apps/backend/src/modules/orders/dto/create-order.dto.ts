import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDateString, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";
import { AddressDto } from "./address.dto";

export class CreateOrderDto {
  @ApiProperty({ type: AddressDto })
  @ValidateNested()
  @Type(() => AddressDto)
  pickupAddress!: AddressDto;

  @ApiProperty({ type: AddressDto })
  @ValidateNested()
  @Type(() => AddressDto)
  dropoffAddress!: AddressDto;

  @ApiProperty({ example: "Small parcel" })
  @IsString()
  cargoDescription!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  cargoWeightKg?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  declaredValue?: number;

  @ApiProperty({ example: 450 })
  @IsNumber()
  deliveryPrice!: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  scheduledFrom?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  scheduledTo?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  comment?: string;
}
