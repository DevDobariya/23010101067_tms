import { Controller, Get } from '@nestjs/common';
import { CommentsService } from './comments.service.js';

@Controller('comments')
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) { }

    @Get('/tickets/:id')
    getComments() {
        return 'Test';
    }
}
