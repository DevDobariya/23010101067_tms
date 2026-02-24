import { IsEmail, IsEnum, IsString } from "class-validator";
import { roles_name } from "../../../generated/prisma/enums.js";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDTO {

    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsEmail()
    email: string;

    @ApiProperty()
    @IsString()
    password: string;

    @ApiProperty()
    @IsEnum(roles_name)
    role: roles_name
}