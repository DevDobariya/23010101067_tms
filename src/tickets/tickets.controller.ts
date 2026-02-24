import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { roles_name } from '../../generated/prisma/enums.js';
import { CreateTicketDTO } from './dto/create-ticket.dto.js';
import { AssignDTO } from './dto/assign.dto.js';
import { UpdateStatusDTO } from './dto/update-status.dto.js';

@Controller('tickets')
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }
    @Get()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth('access-token')
    async getAllTickets(@Req() req) {
        return this.ticketsService.getAllTickets(req.user);
    }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(roles_name.MANAGER, roles_name.USER)
    @ApiBearerAuth('access-token')
    async createTicket(@Body() createTicketDTO: CreateTicketDTO, @Req() req) {
        return this.ticketsService.createTicket(createTicketDTO, req.user);
    }

    @Patch(':id/assign')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(roles_name.MANAGER, roles_name.SUPPORT)
    @ApiBearerAuth('access-token')
    async assignTicket(@Param('id') id: number, @Body() assignDTO: AssignDTO, @Req() req) {
        return this.ticketsService.assignTicket(id, assignDTO, req.user);
    }

    @Patch(':id/status')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(roles_name.MANAGER, roles_name.SUPPORT)
    @ApiBearerAuth('access-token')
    async updateStatus(@Param('id') id: number, @Body() updateStatusDTO: UpdateStatusDTO, @Req() req) {
        return this.ticketsService.updateStatus(id, updateStatusDTO, req.user);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(roles_name.MANAGER)
    @ApiBearerAuth('access-token')
    async deleteTicket(@Param('id') id: number) {
        return this.ticketsService.deleteTicket(id);
    }
}
