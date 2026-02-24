import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CommentDTO } from './dto/comment.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('comments')
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) { }

    @Get('/tickets/:id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth('access-token')
    getCommentsByTicket(@Param('id') id: number) {
        return this.commentsService.getCommentsByTicket(id);
    }

    @Post('/tickets/:id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth('access-token')
    createComment(@Param('id') id: number, @Body() commentDTO: CommentDTO, @Req() req) {
        return this.commentsService.createComment(id, commentDTO, req.user);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth('access-token')
    async editComment(@Param('id') id: number, @Body() commentDTO: CommentDTO, @Req() req) {
        return this.commentsService.editComment(id, commentDTO, req.user);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth('access-token')
    async deleteComment(@Param('id') id: number, @Req() req) {
        return this.commentsService.deleteComment(id, req.user);
    }
}
