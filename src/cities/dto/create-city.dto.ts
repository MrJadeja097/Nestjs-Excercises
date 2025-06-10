import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";

export class CreateCityDto {

    @IsString()
    @IsNotEmpty()
    @Length(3,10)
    @ApiProperty()
    name: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    description: string;

    @IsBoolean()
    @ApiProperty()
    active:boolean
}
