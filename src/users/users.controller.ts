import { Body, Controller, Get, Headers, Post, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDTO } from './dto/create-user.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { roles_name } from '../../generated/prisma/enums.js';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(roles_name.MANAGER)
    @ApiBearerAuth('access-token')
    async getAllUsers(@Req() req) {
        return this.usersService.getAllUsers()
    }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(roles_name.MANAGER)
    @ApiBearerAuth('access-token')
    async createUser(@Body() createUserDTO: CreateUserDTO) {
        return this.usersService.createUser(createUserDTO);
    }
}
