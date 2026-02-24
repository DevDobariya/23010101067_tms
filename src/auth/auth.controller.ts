import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { LoginDTO } from './dto/login.dto.js';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from './guards/jwt.guard.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @ApiBody({ type: LoginDTO })
    @UseGuards(AuthGuard('local'))
    @Post('login')
    login(@Req() req) {
        return this.authService.login(req.user);
    }

    @ApiBearerAuth('access-token')
    @UseGuards(JwtAuthGuard)
    @Get('me')
    getMe(@Req() req) {
        return req.user;
    }
}
