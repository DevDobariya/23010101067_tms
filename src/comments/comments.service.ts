import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CommentDTO } from './dto/comment.dto.js';
import { CurrentUser } from '../auth/types/CurrentUser.js';
import { roles_name } from '../../generated/prisma/enums.js';

@Injectable()
export class CommentsService {
    constructor(private readonly prisma: PrismaService) { }

    async getCommentsByTicket(id: number) {
        const comments = await this.prisma.ticket_comments.findMany({
            where: { ticket_id: id },
            include: {
                users: {
                    select: {
                        name: true,
                        email: true,
                        roles: true,
                        created_at: true
                    }
                }
            }
        })
        return comments;
    }

    async createComment(id: number, commentDTO: CommentDTO, currentUser: CurrentUser) {
        const ticket = await this.prisma.tickets.findFirst({
            where: { id }
        });

        if (!ticket) throw new NotFoundException();

        const newComment = await this.prisma.ticket_comments.create({
            data: {
                ...commentDTO,
                user_id: currentUser.sub,
                ticket_id: id
            },
            include: {
                users: {
                    select: {
                        name: true,
                        email: true,
                        roles: true,
                        created_at: true
                    }
                }
            }
        })
        return newComment;
    }

    async editComment(id: number, commentDTO: CommentDTO, currentUser: CurrentUser) {
        const comment = await this.prisma.ticket_comments.findFirst({
            where: { id }
        })

        if (!comment) throw new NotFoundException();

        if (comment.user_id !== currentUser.sub || currentUser.role !== roles_name.MANAGER)
            throw new ForbiddenException();

        const updatedComment = await this.prisma.ticket_comments.update({
            where: { id },
            data: commentDTO,
            include: {
                users: {
                    select: {
                        name: true,
                        email: true,
                        roles: true,
                        created_at: true
                    }
                }
            }
        })
        return updatedComment;
    }

    async deleteComment(id: number, currentUser: CurrentUser) {
        const comment = await this.prisma.ticket_comments.findFirst({
            where: { id }
        })

        if (!comment) throw new NotFoundException();

        if (comment.user_id !== currentUser.sub || currentUser.role !== roles_name.MANAGER)
            throw new ForbiddenException();

        await this.prisma.ticket_comments.delete({
            where: { id }
        })
        return;
    }
}
