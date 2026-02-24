import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt } from "class-validator";

export class AssignDTO {

    @ApiProperty()
    @IsInt()
    @Type(() => Number)
    userId: number
}