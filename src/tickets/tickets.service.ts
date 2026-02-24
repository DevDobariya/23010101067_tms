import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CurrentUser } from '../auth/types/CurrentUser.js';
import { CreateTicketDTO } from './dto/create-ticket.dto.js';
import { roles_name, tickets_status } from '../../generated/prisma/enums.js';
import { AssignDTO } from './dto/assign.dto.js';
import { UpdateStatusDTO } from './dto/update-status.dto.js';

@Injectable()
export class TicketsService {
    constructor(private readonly prisma: PrismaService) { }

    async getAllTickets(currentUser: CurrentUser) {
        const { role } = currentUser;
        let filter = {};
        if (role === roles_name.USER) {
            filter = {
                created_by: currentUser.sub
            }
        }
        else if (role === roles_name.SUPPORT) {
            filter = {
                assigned_to: currentUser.sub
            }
        }
        const tickets = await this.prisma.tickets.findMany({
            where: filter,
            include: {
                users_tickets_assigned_toTousers: true,
                users_tickets_created_byTousers: true
            }
        })
        const result = tickets.map(t => (this.mapTicketResponse(t)));
        return result;
    }

    async createTicket(createTicketDTO: CreateTicketDTO, currentUser: CurrentUser) {
        const { sub: created_by } = currentUser;
        const newTicket = await this.prisma.tickets.create({
            data: { ...createTicketDTO, created_by },
            include: {
                users_tickets_assigned_toTousers: true,
                users_tickets_created_byTousers: true
            }
        })
        return this.mapTicketResponse(newTicket);
    }

    async assignTicket(id: number, assignDTO: AssignDTO, currentUser: CurrentUser) {

        const { userId: assigned_to } = assignDTO;

        const ticket = await this.prisma.tickets.findFirst({
            where: { id, status: tickets_status.OPEN }
        });

        const assignedUser = await this.prisma.users.findFirst({
            where: {
                id: assigned_to,
                roles: { name: roles_name.SUPPORT }
            }
        })

        if (!ticket) throw new NotFoundException();

        if (!assignedUser) throw new BadRequestException('A Ticket can only be assigned to a user from support team.');

        const updatedTicket = await this.prisma.tickets.update({
            where: { id },
            data: { status: tickets_status.IN_PROGRESS, assigned_to },
            include: {
                users_tickets_assigned_toTousers: true,
                users_tickets_created_byTousers: true
            }
        })
        await this.prisma.ticket_status_logs.create({
            data: {
                ticket_id: id,
                old_status: tickets_status.OPEN,
                new_status: tickets_status.IN_PROGRESS,
                changed_by: currentUser.sub
            }
        })
        return this.mapTicketResponse(updatedTicket);
    }

    async updateStatus(id: number, updateStatusDTO: UpdateStatusDTO, currentUser: CurrentUser) {
        const ticket = await this.prisma.tickets.findFirstOrThrow({
            where: { id }
        })

        if (!ticket) throw new NotFoundException();

        const updatedTicket = await this.prisma.tickets.update({
            where: { id },
            data: { status: updateStatusDTO.status },
            include: {
                users_tickets_assigned_toTousers: true,
                users_tickets_created_byTousers: true
            }
        })

        const old_status = ticket.status;
        const new_status = updatedTicket.status;

        await this.prisma.ticket_status_logs.create({
            data: {
                ticket_id: id,
                old_status,
                new_status,
                changed_by: currentUser.sub
            }
        })
        return this.mapTicketResponse(updatedTicket);
    }

    async deleteTicket(id: number) {
        const deleted = await this.prisma.tickets.deleteMany({
            where: { id }
        })

        if (deleted.count === 0) throw new NotFoundException()

        return;
    }

    private mapTicketResponse(ticket: any) {
        const mappedTicket = {
            ...ticket,
            created_by: ticket.users_tickets_created_byTousers,
            assigned_to: ticket.users_tickets_assigned_toTousers
        };
        delete mappedTicket.users_tickets_created_byTousers;
        delete mappedTicket.users_tickets_assigned_toTousers;
        return mappedTicket;
    }
}
