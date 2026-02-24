import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module.js';
import { TicketsModule } from './tickets/tickets.module.js';
import { CommentsModule } from './comments/comments.module.js';

@Module({
    imports: [AuthModule, ConfigModule.forRoot({ isGlobal: true }), UsersModule, TicketsModule, CommentsModule],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
