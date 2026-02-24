import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString } from "class-validator";
import { tickets_priority } from "../../../generated/prisma/enums.js";

export class CreateTicketDTO {

    @ApiProperty()
    @IsString()
    title: string;

    @ApiProperty()
    @IsString()
    description: string;

    @ApiProperty()
    @IsEnum(tickets_priority)
    priority: tickets_priority;
}