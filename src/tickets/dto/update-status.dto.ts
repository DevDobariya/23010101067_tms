import { IsEnum } from "class-validator";
import { tickets_status } from "../../../generated/prisma/enums.js";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateStatusDTO {

    @ApiProperty({ required: true })
    @IsEnum(tickets_status)
    status: tickets_status;
}